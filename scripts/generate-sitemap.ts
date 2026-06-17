import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs } from 'firebase/firestore';
import fs from 'fs';
import path from 'path';

const firebaseConfig = {
  apiKey: "AIzaSyBB_SirAIKblzYFK_9SGzQDVCLfrSM-8rc",
  authDomain: "gen-lang-client-0668090329.firebaseapp.com",
  projectId: "gen-lang-client-0668090329",
  storageBucket: "gen-lang-client-0668090329.firebasestorage.app",
  messagingSenderId: "745346638531",
  appId: "1:745346638531:web:00e99794d96eab39ad3876"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const BASE_URL = 'https://examsbaba.com';

const STATIC_ROUTES = [
  '',
  '/about',
  '/why-choose-us',
  '/privacy',
  '/terms',
  '/cookie-policy',
  '/disclaimer',
  '/editorial-policy',
  '/contact',
  '/sitemap',
  '/all-vacancies',
  '/all-results',
  '/all-admit-cards',
  '/board-results',
  '/mission-pulse'
];

async function generateSitemap() {
  console.log('Fetching jobs from Firestore...');
  const jobsCol = collection(db, 'jobs');
  const jobSnapshot = await getDocs(jobsCol);
  const jobs = jobSnapshot.docs.map(doc => ({
    id: doc.id,
    slug: doc.data().slug,
    updatedAt: doc.data().updatedAt || doc.data().createdAt || Date.now()
  }));

  console.log(`Found ${jobs.length} jobs.`);

  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
`;

  // Add static routes
  STATIC_ROUTES.forEach(route => {
    xml += `  <url>
    <loc>${BASE_URL}${route}</loc>
    <changefreq>daily</changefreq>
    <priority>${route === '' ? '1.0' : '0.8'}</priority>
  </url>
`;
  });

  // Add dynamic job routes
  jobs.forEach(job => {
    const url = `${BASE_URL}/job/${job.slug || job.id}`;
    const date = new Date(job.updatedAt).toISOString().split('T')[0];
    xml += `  <url>
    <loc>${url}</loc>
    <lastmod>${date}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
`;
  });

  xml += `</urlset>`;

  const outputPath = path.join(process.cwd(), 'public', 'sitemap.xml');
  fs.writeFileSync(outputPath, xml);
  console.log(`Sitemap generated successfully at ${outputPath}`);
  process.exit(0);
}

generateSitemap().catch(err => {
  console.error('Error generating sitemap:', err);
  process.exit(1);
});
