import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
const firebaseConfig = {
  apiKey: "AIzaSyBB_SirAIKblzYFK_9SGzQDVCLfrSM-8rc",
  authDomain: "gen-lang-client-0668090329.firebaseapp.com",
  projectId: "gen-lang-client-0668090329",
  storageBucket: "gen-lang-client-0668090329.firebasestorage.app",
  messagingSenderId: "745346638531",
  appId: "1:745346638531:web:00e99794d96eab39ad3876"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const storage = getStorage(app);
export const ADMIN_EMAILS = [
  'nirajghanghoriya57392@gmail.com',
  'slaycalculator@gmail.com'
];

// Modernized offline caching with multi-tab support
export const db = initializeFirestore(app, {
  localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() })
});

auth.useDeviceLanguage();

import { doc, setDoc, updateDoc, arrayUnion, arrayRemove, getCountFromServer, collection } from 'firebase/firestore';

export const toggleSaveJob = async (userId: string, jobId: string, isCurrentlySaved: boolean) => {
  const userRef = doc(db, 'users', userId);
  await updateDoc(userRef, {
    savedJobs: isCurrentlySaved ? arrayRemove(jobId) : arrayUnion(jobId)
  });
};

export const getCollectionCount = async (collectionName: string) => {
  const coll = collection(db, collectionName);
  const snapshot = await getCountFromServer(coll);
  return snapshot.data().count;
};
