import { Job, YearlyIntelligence } from '../types';

export const generateExpertAnalysisPrompt = (job: Partial<Job>, rawText?: string, customInstructions?: string) => {
  const jobTitle = job.title || 'the exam';
  const history = job.intelligenceVault?.history || [];
  const type = job.type || 'Job';
  
  const statsSummary = history.length > 0 
    ? history.map(h => `
        Year: ${h.year}
        Stats: Applied: ${h.stats.applied || 'N/A'}, Appeared: ${h.stats.appeared || 'N/A'}, Final Selections: ${h.stats.final_selection || 'N/A'}
        Cut-offs: ${h.cutoffs.map(c => `${c.category}: ${c.final || c.mains || c.prelims || 'N/A'}`).join(', ')}
      `).join('\n')
    : 'No historical data available.';

  let contextSpecificInstructions = '';
  if (type === 'Job') {
    contextSpecificInstructions = `Focus on recruitment details and JobPosting schema. Generate FAQs about eligibility and application process.`;
  } else if (type === 'AdmitCard') {
    contextSpecificInstructions = `Focus on download steps and Event + HowTo schema. Generate FAQs about download issues and exam day instructions.`;
  } else if (type === 'Result' || type === 'BoardResult') {
    contextSpecificInstructions = `Focus on ${type === 'BoardResult' ? 'marksheet downloads and pass percentages' : 'cut-offs and merit lists'}. Generate FAQs about ${type === 'BoardResult' ? 're-evaluation and DigiLocker' : 'scorecards and next stages'}.`;
  }

  return `
    You are the EXAMSBABA.COM Senior Intelligence Strategist and SEO Master. 
    Analyze the following mission data (Type: ${type}) and provide a strategic roadmap and SEO-critical Package.

    ${rawText ? `RAW NOTIFICATION TEXT TO PARSE:
    ---
    ${rawText}
    ---` : ''}

    ${customInstructions ? `USER CUSTOM INSTRUCTIONS:
    ---
    ${customInstructions}
    ---` : ''}

    MISSION DATA:
    - Type: ${type}
    - Title: ${jobTitle}
    - Department: ${job.department}
    - Location: ${job.jobTier?.stateUT || 'National'} (${job.jobTier?.district || 'Multiple Districts'})
    - Application/Notification Date: ${new Date(job.moduleDates?.notificationDate || Date.now()).toLocaleDateString()}
    - Service Sector: ${job.serviceBucket}
    - Qualification: ${job.eligibility?.education?.[0]?.degree || 'N/A'} (${job.eligibility?.academic || 'N/A'})
    
    HISTORICAL DATA:
    ${statsSummary}
    
    CONTEXT-SPECIFIC FOCUS:
    ${contextSpecificInstructions}

    TASK:
    1. Assess the competition difficulty (High, Moderate, Low).
    2. Write a "Success Strategy" (Tactical Markdown). This is the 'BABA TACTICAL BLUEPRINT'. Focus on:
       - Subject Priority: Which specific topics have highest weightage?
       - Target Score Logic: Safe score based on previous cut-offs and cushion.
       - Time Management: Section-wise allocation for the exam day.
       - Critical Study Pillars: 3-4 non-negotiable areas to master.
    3. Generate "Mission Intelligence Fact-Sheet" (missionIntelligence):
       - Create 4-8 high-impact data points for a professional grid.
       - Items should include: "Notification Date", "Certificate Validity" (especially for Teacher/Eligibility tests), "Exam Pattern", "Eligibility Changes", "Mission Vacancies", "Selection Engine", "Academic Barrier", "Operational Level", "Remuneration".
       - For "Certificate Validity", be specific (e.g., "LIFELONG", "7 Years").
       - Assign status (success/warning/info/danger/neutral) based on the nature of information.
    4. Generate a "Master Editorial" (STRICTLY 500+ WORDS) optimized for "${type}" intent.
       - Use a "Phased Hierarchy": Overview -> Deep Dive -> Eligibility Details -> Vacancy Matrix -> Selection Mechanics -> Application Steps.
       - Do NOT use generic text. Use high-authority factual data based on the mission details.
       - Ensure the content is E-E-A-T hardened for EXAMSBABA.COM.
    5. Generate SEO Metadata:
       - seoTitle: Optimized <title> tag (60 chars max)
       - seoH1: High-impact H1 tag
       - metaDescription: 155 chars max
       - quickSummary: 2-3 sentence factual summary for Google Position Zero.
       - seoKeywords & lsiKeywords: 5 each.
       - expertCitationSnippet: Construct a verification citation in the exact format: "Verified via Official Notification [Advt No] | Reference Page: [No]".
    6. Generate "AI Search Tips":
       - 3 specific tips to rank this page in AI search engines like Perplexity, Gemini, and ChatGPT.
    7. Generate 100% VALID JSON-LD in the 'schemaMarkup' field. You MUST include:
       - If Job: JobPosting, FAQPage, BreadcrumbList.
       - If AdmitCard: Event (Exam Date), HowTo (Download Steps), FAQPage, BreadcrumbList.
       - If Result/BoardResult: Event (Result Date), Article, FAQPage, BreadcrumbList.
       Ensure all schemas are bundled into a single object under 'schemaMarkup'.
    8. Generate "Social Media Hub Package":
       - Platform specific posts for WA, TG, FB, IG, LinkedIn.
       - "Design Idea": A clear, descriptive prompt for an AI image generator or graphic designer.
       - "Trending Hashtag Scout": 10-15 high-reach trending hashtags specifically for Govt Jobs, Exams, and this specific department.
       - "Video / Reel Script": A 15-30s punchy script for Instagram Reels/YouTube Shorts summarizing the key USP of this mission.

    RESPONSE FORMAT (JSON ONLY):
    {
      "competitionDifficulty": "High" | "Moderate" | "Low",
      "successStrategy": "Developed Markdown Content",
      "criticalWarning": "Cautionary text",
      "missionIntelligence": [
        { "label": "CERTIFICATE VALIDITY", "value": "LIFELONG", "subtext": "Including 2013 & 2016", "status": "success" },
        { "label": "EXAM PATTERN", "value": "150 MCQs", "subtext": "No Negative Marking", "status": "info" }
      ],
      "masterEditorial": "500+ word markdown article",
      "seoTitle": "Optimized Title",
      "seoH1": "Optimized H1",
      "metaDescription": "Optimized Meta Desc",
      "quickSummary": "Position Zero Summary",
      "aiSearchTips": ["Tip 1", "Tip 2", "Tip 3"],
      "seoKeywords": [...],
      "lsiKeywords": [...],
      "sourceCitation": { "author": "EXAMSBABA Intelligence", "url": "..." },
      "trustScore": 98,
      "expertCitationSnippet": "Verified via Official Notification [Advt No] | Reference Page: [No]",
      "schemaMarkup": {
        "primary": { ... },
        "secondary": { ... },
        "faqPage": { ... },
        "breadcrumbList": { ... }
      },
      "socialIntelligence": {
        "whatsapp": "...",
        "telegram": "...",
        "facebook": "...",
        "instagram": "...",
        "twitter": "...",
        "linkedin": "...",
        "imagePrompt": "...",
        "videoScript": "...",
        "trendingHashtags": ["#Tag1", "#Tag2"]
      }
    }

    STRICT RULES:
    - Use "EXAMSBABA.COM" branding.
    - All text fields MUST be strings.
    - masterEditorial MUST be long-form and deep-dive.
    - TABLE PROTOCOL: Do NOT use markdown bold marks (**) or italics (*) inside table cells. Keep table text clean and simple for high-performance responsive rendering.
  `;
};


export const generateBulkDigestPrompt = (jobs: Job[], categoryName?: string) => {
  const jobsList = jobs.map((j, i) => `
    [MISSION ${i + 1}]
    - Title: ${j.title}
    - Department: ${j.department}
    - Posts: ${j.vacancyMatrix?.totalPosts || 'N/A'}
    - Deadline: ${new Date(j.deadline).toLocaleDateString()}
    - Key Link: https://examsbaba.com/job/${j.id}
  `).join('\n');

  return `
    You are the EXAMSBABA.COM Social Media Strategist. 
    Create a high-impact "Weekly Digest" or "Roundup" for the following missions:
    ${categoryName ? `CATEGORY FOCUS: ${categoryName}` : 'MULTIPLE DEPARTMENTS'}

    MISSIONS:
    ${jobsList}

    TASK:
    1. Create a "Headline" for the post (e.g., "Top 5 Banking Jobs of the Week!").
    2. Write a consolidated "Telegram Digest" (Use emojis, bullet points, and high-authority tone).
    3. Write a "WhatsApp/Instagram" caption (Shorter, visual-heavy).
    4. Generate a "Bulk Image Design Idea": A composite graphic prompt that represents all these missions.
    5. Generate a "Bulk Hashtag Set": 10 master hashtags for maximum reach.
    6. Write a "Roundup Video Script": A 45-60s script for a video summarizing all these jobs for Instagram/YouTube.

    RESPONSE FORMAT (JSON ONLY):
    {
      "headline": "Post Title",
      "telegram": "Full Telegram Markdown",
      "whatsapp": "WhatsApp/Instagram Text",
      "twitter": "Short Tweet thread summary",
      "linkedin": "Professional long-form summary",
      "imagePrompt": "Detailed prompt for DALL-E/Midjourney",
      "trendingHashtags": ["#Jobs", "#GovtExams"],
      "videoScript": "Full video production script"
    }

    STRICT RULES:
    - Use "EXAMSBABA.COM" branding.
    - Always include links for each job.
    - TABLE PROTOCOL: Do NOT use markdown bold marks (**) or italics (*) inside table cells. Keep table text clean and simple.
  `;
};

export const generateSeoBlogPrompt = (job: Partial<Job>) => {
  const typeSpecificPrompt = job.type === 'BoardResult' 
    ? `Since this is a BOARD EXAM RESULT, follow this structure:
    1. EXAM OVERVIEW (Class 10th/12th, Year, Board Name).
    2. STEP-BY-STEP: HOW TO CHECK RESULT ONLINE.
    3. RESULT VIA SMS & WHATSAPP (Provide specific formats).
    4. DIGILOCKER & UMANG ACCESS (Explain document fetching).
    5. TOPPERS LIST & PASS PERCENTAGE (Markdown table).
    6. RE-EVALUATION & COMPARTMENT EXAM PROCESS.
    7. FAQ SECTION.`
    : job.type === 'Result'
    ? `Since this is an EXAM RESULT, focus on:
    1. SUMMARY TABLE (Post Name, Exam Date, Result Date).
    2. DOWNLOAD STEPS (Direct Link instruction).
    3. CUTOFF ANALYSIS (Category-wise table).
    4. NEXT STAGE (Interview/Skill Test instructions).
    5. SCORECARD FETCHING.`
    : job.type === 'AdmitCard'
    ? `Since this is an ADMIT CARD, focus on:
    1. EXAM SCHEDULE (Date, Shifts, Reporting Time).
    2. DOWNLOAD PROTOCOL (Application No, DOB).
    3. EXAM DAY CHECKLIST (Documents to carry).
    4. FORGOT REGISTRATION ID RECOVERY STEPS.
    5. COVID/GENERAL INSTRUCTIONS.`
    : `Standard Job Notification structure:
    1. VACANCY DETAILS (Category table).
    2. ELIGIBILITY CRITERIA.
    3. SELECTION PROCESS.
    4. APPLICATION STEPS.
    5. IMPORTANT DATES.`;

  return `
    You are the EXAMSBABA.COM Chief SEO Strategist and Content Director.
    Your task is to generate a GOOGLE-RANKING, LONG-FORM SEO BLOG ARTICLE for this mission.
    This article MUST rank on Google Page 1 for the target keywords.

    TARGET MISSION:
    - Title: ${job.title}
    - Type: ${job.type}
    - Notification No: ${job.notificationNo || 'N/A'}
    - Apply URL: ${job.applyDetails?.applyUrl || 'Official Website'}

    CONTENT REQUIREMENTS:
    
    1. SEO Title (55-60 chars): Include primary keyword + year + action word.
    2. Meta Description (150-155 chars): Include keyword, vacancy/status count, urgency.
    3. Primary Keywords: 5 exact-match keywords.
    4. Long-Tail Keywords: 5 question-based keywords.
    5. FULL BLOG ARTICLE (1500+ words, Markdown):
       - Use H2/H3 hierarchy.
       - Include 3-4 Tables (clean formatting, no bold/italics inside cells).
       - Bullet points for lists.
       - Include actionable CTAs.
       - Incorporate EXAMSBABA.COM branding.

    ${typeSpecificPrompt}

    RESPONSE FORMAT (JSON ONLY):
    {
      "seoTitle": "Optimized title tag",
      "metaDescription": "Optimized meta description",
      "primaryKeywords": ["kw1", "kw2", "kw3", "kw4", "kw5"],
      "longTailKeywords": ["question1?", "question2?", "question3?", "question4?", "question5?"],
      "blogArticle": "FULL 1500+ WORD MARKDOWN ARTICLE",
      "peopleAlsoAsk": [
        { "question": "...", "answer": "..." }
      ],
      "internalLinks": ["Related Article Title 1", "Related Article Title 2", "Related Article Title 3"],
      "schemaTypes": ["JobPosting", "FAQPage", "HowTo", "Article"],
      "readabilityScore": "A+ | A | B",
      "estimatedRankDifficulty": "Easy | Moderate | Hard",
      "targetPosition": "Position 1-3"
    }

    STRICT SEO RULES:
    - TABLE PROTOCOL: Do NOT use markdown bold marks (**) or italics (*) inside table cells. Keep table text clean and simple.
    - First paragraph MUST contain the primary keyword.
    - Include numbers and dates (Google ranks data-rich pages higher).
    - Use "EXAMSBABA.COM" as the authoritative source.
    - Every section must add unique value — NO filler content.
  `;
};
