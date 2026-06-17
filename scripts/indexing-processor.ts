import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { google } from 'googleapis';
import { readFileSync } from 'fs';
import { getKeyPath, getGoogleIndexingAuth } from './utils/google-auth';

/**
 * EXAMSBABA - Google Indexing Queue Processor
 * This script runs locally or on a server to process indexing requests from the Admin UI.
 */

const keyPath = getKeyPath();
if (!keyPath) {
  console.error('❌ Error: Service account key not found.');
  process.exit(1);
}

const serviceAccount = JSON.parse(readFileSync(keyPath, 'utf8'));

// Initialize Firebase Admin
initializeApp({
  credential: cert(serviceAccount)
});

const db = getFirestore();

async function notifyGoogle(url: string, type: string = 'URL_UPDATED') {
  try {
    const auth = await getGoogleIndexingAuth();
    const indexing = google.indexing('v3');
    const res = await indexing.urlNotifications.publish({
      auth,
      requestBody: { url, type },
    });
    return { success: true, status: res.status };
  } catch (error: any) {
    console.error(`Error indexing ${url}:`, error.message);
    return { success: false, error: error.message };
  }
}

console.log('🚀 Indexing Processor Started. Listening for tasks...');

// Listen for new tasks in the queue
db.collection('indexing_queue')
  .where('status', '==', 'pending')
  .where('engine', '==', 'google')
  .onSnapshot(async (snapshot) => {
    for (const change of snapshot.docChanges()) {
      if (change.type === 'added') {
        const task = change.doc.data();
        const docId = change.doc.id;

        console.log(`\n📬 Processing task: ${task.url}`);
        
        const result = await notifyGoogle(task.url, task.type || 'URL_UPDATED');

        if (result.success) {
          console.log(`✅ Successfully indexed: ${task.url}`);
          await db.collection('indexing_queue').doc(docId).update({
            status: 'success',
            processedAt: FieldValue.serverTimestamp(),
            apiResponse: result.status
          });
        } else {
          console.log(`❌ Failed: ${task.url}`);
          await db.collection('indexing_queue').doc(docId).update({
            status: 'error',
            error: result.error,
            processedAt: FieldValue.serverTimestamp()
          });
        }
      }
    }
  });
