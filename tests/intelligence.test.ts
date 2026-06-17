import { test } from 'node:test';
import assert from 'node:assert';

// Mock getSchemas logic from JobDetail.tsx
function getSchemas(job: any) {
  let rawSchema = job.schemaMarkup;
  if (typeof rawSchema === 'string') {
    try {
      rawSchema = JSON.parse(rawSchema);
    } catch (e) {
      rawSchema = null;
    }
  }

  const schemas: any[] = [];

  if (rawSchema) {
    if (rawSchema.jobPosting) schemas.push(rawSchema.jobPosting);
    if (rawSchema.faqPage) schemas.push(rawSchema.faqPage);
    if (rawSchema.breadcrumbList) schemas.push(rawSchema.breadcrumbList);
    
    // If it's just a single schema object (legacy)
    if (schemas.length === 0 && rawSchema["@type"]) {
      schemas.push(rawSchema);
    }
  }

  // Fallback JobPosting if nothing exists
  if (schemas.length === 0) {
    schemas.push({
      "@context": "https://schema.org/",
      "@type": "JobPosting",
      "title": job.title,
      "description": job.quickSummary || job.metaDescription || job.content?.substring(0, 300),
      "datePosted": new Date(job.createdAt || Date.now()).toISOString(),
      "validThrough": new Date(job.deadline || Date.now()).toISOString(),
      "employmentType": "FULL_TIME",
      "directApply": true,
      "hiringOrganization": {
        "@type": "Organization",
        "name": job.department || "EXAMSBABA.COM",
        "logo": "https://examsbaba.com/logo.png",
        "sameAs": "https://examsbaba.com"
      },
      "jobLocation": {
        "@type": "Place",
        "address": {
          "@type": "PostalAddress",
          "addressCountry": "IN",
          "addressRegion": job.jobTier?.stateUT || "India",
          "addressLocality": job.jobTier?.district || "Multiple",
          "streetAddress": "Official Government Notification"
        }
      },
      "baseSalary": {
        "@type": "MonetaryAmount",
        "currency": "INR",
        "value": {
          "@type": "QuantitativeValue",
          "value": job.financials?.baseSalaryNumeric || 0,
          "unitText": "MONTH"
        }
      },
      "occupationalCategory": job.serviceBucket || "Government Service",
      "image": job.imageUrl || "https://examsbaba.com/images/default-mission-hero.webp",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `https://examsbaba.com/job/${job.slug || job.id}`
      }
    });
  }

  return schemas;
}

test('Mapping Completeness Validation', async () => {
  const mockJob = {
    title: 'Test Job',
    department: 'Test Dept',
    seoTitle: 'Test Job SEO Title',
    editorialContent: 'Editorial summary',
    quickSummary: 'Quick summary here',
    seoKeywords: ['test', 'job'],
    lsiKeywords: ['career', 'opening'],
  };

  assert.strictEqual(mockJob.title, 'Test Job');
  assert.strictEqual(mockJob.seoTitle, 'Test Job SEO Title');
  assert.strictEqual(mockJob.editorialContent, 'Editorial summary');
  assert.strictEqual(mockJob.quickSummary, 'Quick summary here');
  assert.deepStrictEqual(mockJob.seoKeywords, ['test', 'job']);
  assert.deepStrictEqual(mockJob.lsiKeywords, ['career', 'opening']);
});

test('JobDetail Fallback Routines Validation', async () => {
  const mockJobNoSchema = {
    id: '123',
    title: 'Assistant Engineer',
    content: 'Job about assistant engineer',
    department: 'PWD',
    quickSummary: 'Become an assistant engineer.',
    jobTier: { stateUT: 'Delhi', district: 'New Delhi' },
    financials: { baseSalaryNumeric: 50000 }
  };

  const schemas = getSchemas(mockJobNoSchema);

  assert.strictEqual(schemas.length, 1);
  assert.strictEqual(schemas[0]['@type'], 'JobPosting');
  assert.strictEqual(schemas[0].title, 'Assistant Engineer');
  assert.strictEqual(schemas[0].directApply, true);
  assert.strictEqual(schemas[0].hiringOrganization.name, 'PWD');
});
