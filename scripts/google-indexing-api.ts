import { google } from 'googleapis';
import { getGoogleIndexingAuth } from './utils/google-auth';

/**
 * EXAMSBABA.COM - Near-Instant Indexing Engine
 * This script uses the Google Indexing API to notify Google of new or updated job postings.
 */

async function notifyGoogle(url: string, type: 'URL_UPDATED' | 'URL_DELETED' = 'URL_UPDATED') {
  try {
    const auth = await getGoogleIndexingAuth();
    const indexing = google.indexing('v3');
    
    const res = await indexing.urlNotifications.publish({
      auth,
      requestBody: {
        url: url,
        type: type,
      },
    });

    console.log(`Successfully notified Google for: ${url}`);
    console.log(`Status: ${res.status} - ${res.statusText}`);
    return res.data;
  } catch (error: any) {
    console.error(`Failed to notify Google for ${url}:`, error.message);
  }
}

// If run directly from command line
if (require.main === module) {
  const url = process.argv[2];
  if (!url) {
    console.log('Usage: npx ts-node scripts/google-indexing-api.ts <URL>');
    process.exit(1);
  }
  notifyGoogle(url);
}

export { notifyGoogle };
