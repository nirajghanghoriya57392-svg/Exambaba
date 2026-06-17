import { GoogleGenerativeAI } from '@google/generative-ai';
import { CATEGORIES, STATES } from '../constants';

export interface AlertIntelligence {
  title: string;
  category: string;
  state: string;
  stage: 'New' | 'Update' | 'Admit Card' | 'Result' | 'Notification';
  summary: string;
  isHighPriority: boolean;
}

export async function processAlertWithAI(text: string, url: string): Promise<AlertIntelligence | null> {
  try {
    const apiKey = (window as any).GEMINI_API_KEY || import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) return null;

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
      Analyze this exam/job notification snippet and extract intelligence for EXAMSBABA.COM.
      
      SNIPPET: ${text}
      URL: ${url}

      CATEGORIES AVAILABLE: ${CATEGORIES.join(', ')}
      STATES AVAILABLE: ${STATES.join(', ')}

      RULES:
      1. Title: Create a concise, high-impact title.
      2. Category: Select exactly one from the list.
      3. State: Select exactly one from the list. If Pan-India, use "All India".
      4. Stage: One of [New, Update, Admit Card, Result, Notification].
      5. Summary: 20-word nano-summary highlighting the most important fact.
      6. isHighPriority: True if it's a major exam (UPSC, SSC, IBPS, etc.).

      OUTPUT: Valid JSON object only.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const responseText = response.text();
    
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    return null;
  } catch (error) {
    console.error("AI Alert Processor Failed:", error);
    return null;
  }
}
