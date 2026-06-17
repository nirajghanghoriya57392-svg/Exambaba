import { google } from 'googleapis';
import path from 'path';
import fs from 'fs';

// Potential key paths in order of preference
const KEY_PATHS = [
  path.resolve(process.cwd(), 'service-account-key.json'),
  path.resolve(process.cwd(), 'examsbaba-456910-67c29be0876b.json'),
  path.resolve(process.cwd(), 'service-account.json')
];

export function getKeyPath() {
  for (const p of KEY_PATHS) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}

/**
 * Validates and returns the Google Auth client for the Indexing API.
 */
export async function getGoogleIndexingAuth() {
  const keyPath = getKeyPath();
  if (!keyPath) {
    throw new Error(`Service account key not found. Please place your .json key file in the project root.`);
  }

  const auth = new google.auth.GoogleAuth({
    keyFile: keyPath,
    scopes: ['https://www.googleapis.com/auth/indexing'],
  });

  return auth;
}

/**
 * Validates and returns the Google Auth client for general API usage (like Drive/Sheets if needed).
 */
export async function getGoogleAuth(scopes: string[]) {
  const keyPath = getKeyPath();
  if (!keyPath) {
    throw new Error(`Service account key not found. Please place your .json key file in the project root.`);
  }

  return new google.auth.GoogleAuth({
    keyFile: keyPath,
    scopes,
  });
}
