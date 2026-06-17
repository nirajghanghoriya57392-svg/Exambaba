import { google } from 'googleapis';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';
import { getGoogleIndexingAuth } from './utils/google-auth';

/**
 * EXAMSBABA.COM - Bulk Indexing Script
 * Parses public/sitemap.xml and submits all URLs to Google Indexing API.
 */

async function getUrlsFromSitemap() {
  const sitemapPath = join(process.cwd(), 'public', 'sitemap.xml');
  if (!existsSync(sitemapPath)) {
    console.error('❌ Error: public/sitemap.xml not found. Run "npm run sitemap" first.');
    return [];
  }

  console.log('Reading URLs from public/sitemap.xml...');
  const content = readFileSync(sitemapPath, 'utf8');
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
    console.error(`❌ Failed: ${url} -`, error.response?.data?.error?.message || error.message);
  }
}

async function main() {
  try {
    const auth = await getGoogleIndexingAuth();
    console.log('🔒 Authenticated with Google Indexing API.');

    const urls = await getUrlsFromSitemap();
    console.log(`📡 Found ${urls.length} URLs in sitemap.`);

    if (urls.length === 0) {
      console.log('No URLs to process.');
      return;
    }

    for (const url of urls) {
      await notifyGoogle(url, auth);
      // Add a small delay to avoid hitting rate limits too fast
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    console.log('\n✨ Indexing submission complete.');
    process.exit(0);
  } catch (err: any) {
    console.error('💥 Fatal error:', err.message);
    process.exit(1);
  }
}

main();
