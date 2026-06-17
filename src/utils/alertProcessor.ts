import { CATEGORIES, STATES } from "../constants";
import { extractStructuredData } from "../lib/ai";

export interface RadarNotice {
  id: string;
  title: string;
  url: string;
  category: string;
  state: string;
  stage: 'New' | 'Admit Card' | 'Result';
  date: string;
  isHighPriority?: boolean;
  aiSummary?: string;
}

export async function processAlertWithAI(input: string): Promise<Partial<RadarNotice>> {
  const GEMINI_API_KEY = (import.meta as any).env.VITE_GEMINI_API_KEY;
  if (!GEMINI_API_KEY) {
    console.warn("AI Key missing, returning basic extraction");
    return { title: input.substring(0, 50), category: 'Administrative', state: 'All India', stage: 'New' };
  }

  const prompt = `
    Analyze this Indian job/exam alert text, URL, or document: "${input}"
    
    Extract the following information:
    1. "title": A professional, short title (max 60 chars) e.g. "SSC CGL 2024 Tier 1 Result Out".
    2. "category": Choose the MOST relevant from this list: ${CATEGORIES.join(", ")}.
    3. "state": Choose the relevant Indian state from this list: ${STATES.join(", ")} or "All India".
    4. "stage": One of: "New" (for recruitment), "Admit Card", "Result". 
    5. "aiSummary": A 1-sentence summary of the alert.
    6. "isHighPriority": boolean (true if it's a major national exam like UPSC, SSC CGL, IBPS, or Board Exams).
    7. "url": The direct link to the PDF or official page (if found in text).

    CONTEXT FOR INDIAN EXAMS:
    - If it mentions "Selection List", "Merit List", "Cutoff", or "Qualified Candidates", stage is "Result".
    - If it mentions "Hall Ticket", "Permission Letter", "Call Letter", stage is "Admit Card".
    - If it's a new advertisement or notification, stage is "New".
  `;

  try {
    return await extractStructuredData<Partial<RadarNotice>>(
      prompt,
      '{"title": string, "category": string, "state": string, "stage": "New"|"Admit Card"|"Result", "aiSummary": string, "isHighPriority": boolean, "url": string}'
    );
  } catch (error) {
    console.error("AI Processing failed:", error);
    return { title: "New Alert Detected", category: 'Administrative', state: 'All India', stage: 'New' };
  }
}
