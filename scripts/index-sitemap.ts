import { google } from 'googleapis';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';
import { getGoogleIndexingAuth } from './utils/google-auth';

/**
 * EXAMSBABA.COM - Sitemap Indexing Script
 * Parses public/sitemap.xml and notifies Google Indexing API for every URL.
 * 
 * Usage: npx tsx scripts/index-sitemap.ts
 */

async function getUrlsFromSitemap() {
  const sitemapPath = join(process.cwd(), 'public', 'sitemap.xml');
  if (!existsSync(sitemapPath)) {
    console.error('❌ Error: public/sitemap.xml not found. Run "npm run sitemap" first.');
    return [];
  }

  console.log('Reading URLs from public/sitemap.xml...');
  const content = readFileSync(sitemapPath, 'utf8');
  // Simple regex to extract <loc> contents
  const urls = content.match(/<loc>(.*?)<\/loc>/g)?.map(val => val.replace(/<\/?loc>/g, '')) || [];
  
  return urls;
}

async function notifyGoogle(url: string, auth: any) {
  try {
    const indexing = google.indexing('v3');
    const res = await indexing.urlNotifications.publish({
      auth,
      requestBody: {
        url: url,
        type: 'URL_UPDATED',
      },
    });
    console.log(`✅ Success: ${url} (${res.status})`);
  } catch (error: any) {
    // Extract clean error message
    const errorMsg = error.response?.data?.error?.message || error.message;
    console.error(`❌ Failed: ${url} - ${errorMsg}`);
  }
}

async function main() {
  console.log('\n--- EXAMSBABA.COM SITEMAP INDEXER ---');
  
  try {
    const auth = await getGoogleIndexingAuth();
    const urls = await getUrlsFromSitemap();
    
    console.log(`📡 Found ${urls.length} URLs to index.`);

    if (urls.length === 0) {
      console.log('No URLs found. Exiting.');
      return;
    }

    // Process URLs sequentially with a small delay to respect quotas
    for (const url of urls) {
      await notifyGoogle(url, auth);
      await new Promise(resolve => setTimeout(resolve, 300));
    }

    console.log('\n✨ All URLs processed successfully.');
    process.exit(0);
  } catch (err: any) {
    console.error('💥 Fatal error:', err.message);
    process.exit(1);
  }
}

main();
