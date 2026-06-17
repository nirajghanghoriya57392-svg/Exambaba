import { db } from './firebase';
import { 
  collection, 
  doc, 
  getDoc, 
  query, 
  where, 
  getDocs,
  limit
} from 'firebase/firestore';
import { GlobalIntelligence } from '../types';

/**
 * Searches the high-performance JSONL vault for a matching exam record.
 * Uses a streaming-capable fetch approach to avoid loading the entire database if a match is found early.
 */
export async function findMatchingIntelligence(jobTitle: string): Promise<GlobalIntelligence | null> {
  try {
    const response = await fetch('/vault/intelligence.jsonl');
    if (!response.ok) return null;

    const reader = response.body?.getReader();
    if (!reader) return null;

    const decoder = new TextDecoder();
    let partialLine = '';
    
    // Normalize user input for fuzzy matching
    const normalizedTitle = jobTitle.toLowerCase().replace(/[^a-z0-9 ]/g, '');

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      const lines = (partialLine + chunk).split('\n');
      partialLine = lines.pop() || '';

      for (const line of lines) {
        if (!line.trim()) continue;
        try {
          const record: GlobalIntelligence = JSON.parse(line);
          
          // Pattern matching logic
          // 1. Direct Slug Match
          if (normalizedTitle.includes(record.examSlug)) return record;
          
          // 2. Official Title Match
          if (normalizedTitle.includes(record.officialTitle.toLowerCase())) return record;
          
          // 3. Smart Keyword Match (e.g. "UPSC" in "UPSC Civil Services")
          const keywords = record.examSlug.split('-');
          if (keywords.length > 0 && keywords.every(kw => normalizedTitle.includes(kw))) {
            return record;
          }
        } catch (e) {
          // Skip corrupt lines
          continue;
        }
      }
    }
  } catch (error) {
    console.error("Global Vault Retrieval Error:", error);
  }
  return null;
}

export async function getGlobalIntelligence(slug: string): Promise<GlobalIntelligence | null> {
    // Same streaming logic but checking for exact slug match
    try {
        const response = await fetch('/vault/intelligence.jsonl');
        const text = await response.text(); // For specific item fetch, full text is often faster than chunking
        const lines = text.split('\n');
        
        for (const line of lines) {
            if (!line.trim()) continue;
            try {
                const record: GlobalIntelligence = JSON.parse(line);
                if (record.examSlug === slug) return record;
            } catch (e) {}
        }
    } catch (e) {}
    return null;
}

export const GLOBAL_VAULT_COLLECTION = 'global_intelligence';

/**
 * Searches the Global Vault for matching exams by title or slug.
 */
export const searchGlobalVault = async (searchTerm: string): Promise<GlobalIntelligence[]> => {
  if (!searchTerm || searchTerm.length < 2) return [];

  const normalizedSearch = searchTerm.trim();
  
  // Search by Official Title (Starts With)
  const qTitle = query(
    collection(db, GLOBAL_VAULT_COLLECTION),
    where('officialTitle', '>=', normalizedSearch),
    where('officialTitle', '<=', normalizedSearch + '\uf8ff'),
    limit(10)
  );

  const querySnapshot = await getDocs(qTitle);
  return querySnapshot.docs.map(doc => doc.data() as GlobalIntelligence);
};
