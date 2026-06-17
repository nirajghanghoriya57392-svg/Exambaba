import { notifyGoogle } from './google-indexing-api';
import { readFileSync } from 'fs';
import { join } from 'path';

/**
 * EXAMSBABA.COM - Mass Indexing Engine
 * Submits all URLs from sitemap.xml to Google Indexing API.
 */

async function main() {
  console.log('🚀 Starting Mass Indexing for EXAMSBABA.COM...');
  
  try {
    const sitemapPath = join(process.cwd(), 'public', 'sitemap.xml');
    const content = readFileSync(sitemapPath, 'utf8');
    
    // Simple regex to extract <loc> URLs
    const urlRegex = /<loc>(https:\/\/examsbaba\.com\/[^<]+)<\/loc>/g;
    let match;
    const urls: string[] = [];
    
    while ((match = urlRegex.exec(content)) !== null) {
      urls.push(match[1]);
    }
    
    console.log(`Found ${urls.length} URLs in sitemap.`);
    
    // Submit each URL to Google
    for (const url of urls) {
      console.log(`\nSubmitting: ${url}`);
      await notifyGoogle(url);
      // Wait a bit to avoid rate limits (though Google allows many)
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    console.log('\n✅ Mass Indexing Complete!');
  } catch (error: any) {
    console.error('Indexing failed:', error.message);
  }
}

main();
