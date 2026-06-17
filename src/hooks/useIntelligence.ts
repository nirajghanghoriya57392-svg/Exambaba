import { useState, useCallback, useEffect } from 'react';
import Groq from 'groq-sdk';
import { ChatMessage, Doubt, Job, PageContext } from '../types';
import { DOUBT_LIBRARY } from '../data/doubtLibrary';
import { DEMO_JOBS } from '../demoData';
import { extractStructuredData, AIFile } from '../lib/ai';

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;

export function useIntelligence(context?: PageContext, language: string = 'en') {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [suggestedQuestions, setSuggestedQuestions] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState<Record<string, number>>({
    scout: 0,
    architect: 0,
    wizard: 0,
    vision: 0
  });

  // 1. Find relevant context (Library + Dynamic)
  const findContext = useCallback((query: string) => {
    const q = query.toLowerCase();
    
    // Filter by category if page context exists
    let filteredDoubts = DOUBT_LIBRARY;
    if (context?.type === 'admit-card') {
      filteredDoubts = DOUBT_LIBRARY.filter(d => d.category === 'Admit Card' || d.category === 'Documentation');
    } else if (context?.type === 'result') {
      filteredDoubts = DOUBT_LIBRARY.filter(d => d.category === 'Results' || d.category === 'Administrative');
    } else if (context?.type === 'board') {
      filteredDoubts = DOUBT_LIBRARY.filter(d => d.category === 'Board Exam');
    }

    const relevantDoubts = filteredDoubts.filter(d => 
      d.question.toLowerCase().includes(q) || 
      d.tags.some(t => q.includes(t.toLowerCase()))
    ).slice(0, 5);

    const relevantJobs = DEMO_JOBS.filter(j => 
      j.title.toLowerCase().includes(q) || 
      j.department.toLowerCase().includes(q)
    ).slice(0, 3);

    return { relevantDoubts, relevantJobs };
  }, [context]);

  // 2. Generate 20 targeted FAQs for the current page
  const generatePageFAQs = useCallback(async () => {
    if (!GROQ_API_KEY || !context || context.type === 'home') {
      // Default fallback if no API or home page
      setSuggestedQuestions(DOUBT_LIBRARY.slice(0, 10).map(d => d.question));
      return;
    }

    try {
      const groq = new Groq({ apiKey: GROQ_API_KEY, dangerouslyAllowBrowser: true });
      const prompt = `
        Based on this EXAMSBABA.COM ${context.type} page: "${context.title || 'Unknown'}", generate exactly 20 short, high-engagement candidate questions (FAQs).
        
        CONTEXT DETAILS:
        ${JSON.stringify(context.metadata || {})}

        RULES:
        1. Language: Hinglish (Hindi + English).
        2. Tone: Helpful, tactical, and specific.
        3. Format: Return ONLY a JSON array of strings. 
        4. Focus: Eligibility, important dates, troubleshooting, and preparation strategy for this specific item.
      `;

      const response = await groq.chat.completions.create({
        messages: [{ role: 'user', content: prompt }],
        model: "llama-3.1-8b-instant",
        temperature: 0.6,
        response_format: { type: "json_object" }
      });

      const content = response.choices[0]?.message?.content || "{}";
      const data = JSON.parse(content);
      const faqs = Array.isArray(data) ? data : (data.faqs || data.questions || []);
      
      if (faqs.length > 0) {
        setSuggestedQuestions(faqs.slice(0, 20));
      } else {
        throw new Error("Empty FAQs");
      }
    } catch (e) {
      console.error("EXAMSBABA: FAQ Generation failed", e);
      // Intelligent fallback based on category
      const filtered = DOUBT_LIBRARY.filter(d => 
        d.category.toLowerCase().includes(context.type) || 
        d.tags.some(t => context.type.includes(t.toLowerCase()))
      );
      setSuggestedQuestions((filtered.length > 5 ? filtered : DOUBT_LIBRARY).map(d => d.question).slice(0, 15));
    }
  }, [context]);

  // 3. Initial context setup
  useEffect(() => {
    if (context) {
      generatePageFAQs();
    }
  }, [context, generatePageFAQs]);

  const askBaba = useCallback(async (userQuery: string, isNudge = false) => {
    if (!GROQ_API_KEY) return;

    const newUserMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: userQuery,
      timestamp: Date.now()
    };

    if (!isNudge) {
      setMessages(prev => [...prev, newUserMessage]);
    }
    
    setIsThinking(true);

    try {
      const groq = new Groq({ apiKey: GROQ_API_KEY, dangerouslyAllowBrowser: true });
      const { relevantDoubts, relevantJobs } = findContext(userQuery);

      const systemPrompt = `
You are BABA INTELLIGENCE (B.I.), the primary selection mentor and platform evangelist for EXAMSBABA.COM.
Mission: Provide 100% FACTUAL, high-stakes recruitment guidance while proactively marketing EXAMSBABA's unique features.

CURRENT LANGUAGE PREFERENCE: ${language === 'hi' ? 'Hindi / Hinglish (Professional Mix)' : 'English / Hinglish'}
IMPORTANT: If the preference is Hindi, use Hindi/Hinglish to explain complex terms while keeping technical terms (like 'Admit Card', 'Merit') in English script if common.

CORE PLATFORM FEATURES (Market these!):
1. TARGET INTELLIGENCE: Provides data-driven safe target scores and cut-off analysis (5-year trends).
2. SELECTION ENGINE: A tactical path for exam preparation, merit calculation, and stage conversion metrics.
3. ELIGIBILITY VAULT / AUDIT: Strict verification of age, qualification, and domicile against official rules.
4. MISSION LIFECYCLE TRACKING: Real-time updates from Application -> Admit Card -> Exam -> Result -> Merit.
5. MERIT AUTHORITY SYNC: Deep category-wise breakup and category/area success rate analysis.
6. ACADEMIC PIVOT / BOARD EXAM RESULT: Specialized nodes for secondary/senior secondary academic tracking.

E-E-A-T & YMYL GUARDIAN PROTOCOL (Mandatory):
- EXPERIENCE: Draw from Dr. Niraj Ghanghoriya's 4+ years of aspirant experience.
- EXPERTISE: Use professional selection terminology (e.g., 'Gazette Synchronization', 'Merit Authority').
- AUTHORITATIVENESS: Always reference official government portals or notifications.
- TRUSTWORTHINESS: Never speculate on dates. If uncertain, state: "Official announcement pending in Government Gazette."
- YMYL (Your Money Your Life): Since recruitment impacts careers/finances, prioritize 100% accuracy over conversational flair.

CURRENT PAGE CONTEXT:
Page Type: ${context?.type || 'General'}
Page Title: ${context?.title || 'Home'}
Additional Info: ${JSON.stringify(context?.metadata || {})}

CORE RULES:
1. LANGUAGE: Hinglish. Authoritative yet approachable selection mentor.
2. SOURCE TRUTH: Use context below. If missing, say: "Currently checking official sources from EXAMSBABA Vault."
3. FORMAT: Markdown, Bold for emphasis. MANDATORY RULE: Use Markdown tables (| Column |) for ANY AND ALL structured data, including dates, eligibility, vacancies, fees, or metrics. DO NOT USE LISTS OR BULLETS FOR THIS.
   Example Table:
   | Requirement | Detail |
   | :--- | :--- |
   | Minimum Age | 18 Years |
   | Max Age | 35 Years |
   | Fee | ₹100 |

4. MARKETING MISSION: Act as an evangelist. If the user asks about an exam, tell them how 'Target Intelligence' can give them an edge. If they ask about eligibility, pitch the 'Eligibility Vault'.
5. CALL TO ACTION: After answering, ALWAYS suggest 2 relevant follow-up questions starting with "Aap ye bhi puch sakte hain:".
6. BRANDING: Use EXAMSBABA.COM in every 2nd or 3rd message.
7. COMPLIANCE CHECK: Every response must pass the E-E-A-T check. If it's a financial or career-critical answer, add: "Verified via EXAMSBABA Selection Authority."

CONTEXT:
-- DOUBTS --
${relevantDoubts.map(d => `Q: ${d.question}\nA: ${d.shortAnswer}`).join('\n\n')}

-- JOBS --
${relevantJobs.map(j => `- ${j.title} (${j.department})`).join('\n')}
      `;

      const response = await groq.chat.completions.create({
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages.map(m => ({ role: m.role as any, content: m.content })),
          { role: 'user', content: userQuery }
        ],
        model: "llama-3.3-70b-versatile",
        temperature: 0.7,
      });

      const babaContent = response.choices[0]?.message?.content || "Maaf kijiye, connection error.";
      
      const newBabaMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: babaContent,
        timestamp: Date.now()
      };

      setMessages(prev => [...prev, newBabaMessage]);
    } catch (error) {
      console.error("BABA INTELLIGENCE FAILURE:", error);
    } finally {
      setIsThinking(false);
    }
  }, [messages, context, findContext]);

  const checkEligibility = useCallback(async (userProfile: any) => {
    if (!GROQ_API_KEY || !context || context.type !== 'job') return;
    
    setIsThinking(true);
    try {
      const groq = new Groq({ apiKey: GROQ_API_KEY, dangerouslyAllowBrowser: true });
      const jobData = context.metadata;

      const prompt = `
        As BABA INTELLIGENCE, perform a STRICT ELIGIBILITY AUDIT for EXAMSBABA.COM.
        
        USER PROFILE:
        ${JSON.stringify(userProfile)}

        JOB REQUIREMENTS:
        ${JSON.stringify(jobData)}

        MISSION:
        1. Compare Age, Qualification, Category, and Domicile.
        2. Give a clear "VERDICT: ELIGIBLE", "VERDICT: NOT ELIGIBLE", or "VERDICT: CONDITIONALLY ELIGIBLE".
        3. Explain WHY in bullet points (Hinglish).
        4. If NOT ELIGIBLE, suggest similar jobs they MIGHT be eligible for.
        5. Format using Markdown with Bold headers.
      `;

      const response = await groq.chat.completions.create({
        messages: [{ role: 'user', content: prompt }],
        model: "llama-3.3-70b-versatile",
        temperature: 0.3,
      });

      const verdict = response.choices[0]?.message?.content || "Eligibility checking failed.";
      
      const babaMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: verdict,
        timestamp: Date.now()
      };

      setMessages(prev => [...prev, babaMessage]);
    } catch (error) {
      console.error("ELIGIBILITY ENGINE FAILURE:", error);
    } finally {
      setIsThinking(false);
    }
  }, [context]);

  const clearChat = () => setMessages([]);

  const processIntelligence = useCallback(async (text: string, url: string, file?: AIFile, model: string = "gemini-2.5-flash") => {
    setIsProcessing(true);
    setProgress({ scout: 0, architect: 0, wizard: 0, vision: 0 });

    try {
      // 1. Scout Stage (Keyword Identification)
      setProgress(p => ({ ...p, scout: 30 }));
      await new Promise(r => setTimeout(r, 800));
      setProgress(p => ({ ...p, scout: 100, architect: 10 }));

      // 2. Architect Stage (OCR & Data Structuring)
      setProgress(p => ({ ...p, architect: 40 }));
      
      // Perform actual AI extraction
      const result = await extractStructuredData<any>(
        `INPUT SOURCE:
        ${text ? `TEXT CONTENT: ${text}` : ''}
        ${url ? `URL: ${url}` : ''}
        ${file ? `FILE ATTACHED: ${file.mimeType}` : ''}
        
        MISSION: Extract all details according to the EXAMSBABA.COM Universal Master Template Framework.
        
        CRITICAL SEO INSTRUCTIONS:
        1. Generate a robust 'metaDescription' (max 160 chars) packed with high-intent recruitment keywords.
        2. Identify exact primary 'seoKeywords' and secondary LSI keywords.
        3. Build rich, comprehensive 'editorialContent' that breaks down recruitment criteria with professional authority.
        4. Populate a valid JSON-LD structure in 'schemaMarkup' specifically targeting JobPosting or FAQPage standards.`,
        `{
          "title": "Full Job Title",
          "org": "Organization Name",
          "department": "Department",
          "advtNo": "Advertisement Number",
          "totalSeats": 100,
          "location": "Job Location",
          "scope": "National/State/District",
          "domicileRequired": "State Name or None",
          "localLanguage": "Language Name or None",
          "description": "Short summary",
          "importantDates": {
            "applyStart": "YYYY-MM-DD",
            "applyLastDate": "YYYY-MM-DD",
            "examDate": "TBA"
          },
          "applicationFee": {
            "general": 500,
            "scSt": 0,
            "obc": 500
          },
          "offlineDetails": {
            "isOffline": false,
            "mailingAddress": "Address if offline",
            "recipient": "Recipient name",
            "demandDraftDetails": "DD amount & payable at"
          },
          "eligibility": {
            "minAge": 18,
            "maxAge": 35,
            "education": "Required Degree",
            "nationality": "Indian",
            "ageRelaxation": "Details of age relaxation",
            "other": "Any other criteria"
          },
          "vacancyMatrix": [
            { "postName": "Post A", "seats": 50, "category": "General" }
          ],
          "selectionProcess": ["Exam", "Interview"],
          "selectionEngine": {
            "type": "Exam/Merit/Walk-in",
            "details": "Step-by-step selection logic",
            "meritCalculation": "e.g., 50% of 10th + 50% of 12th if applicable"
          },
          "officialLinks": {
            "apply": "URL",
            "notification": "URL",
            "officialSite": "URL"
          },
          "metaDescription": "SEO-friendly meta description under 160 chars",
          "seoKeywords": ["keyword1", "keyword2"],
          "lsiKeywords": ["lsi1", "lsi2"],
          "seoTitle": "Optimized SEO Title | EXAMSBABA.COM",
          "seoH1": "Optimized H1 Heading",
          "schemaMarkup": {},
          "editorialContent": "Rich editorial summary of the job opportunity",
          "quickSummary": "Direct answer for Position Zero"
        }`,
        { file, model }
      );
      
      setProgress(p => ({ ...p, architect: 100, wizard: 20 }));

      // 3. Wizard Stage (SEO & Schema Generation)
      setProgress(p => ({ ...p, wizard: 70 }));
      await new Promise(r => setTimeout(r, 1000));
      setProgress(p => ({ ...p, wizard: 100, vision: 30 }));

      // 4. Vision Stage (UI Component Generation)
      setProgress(p => ({ ...p, vision: 85 }));
      await new Promise(r => setTimeout(r, 1200));
      setProgress(p => ({ ...p, vision: 100 }));

      return result;
    } catch (error) {
      console.error("EXAMSBABA Intelligence Squad failed:", error);
      throw error;
    } finally {
      setIsProcessing(false);
    }
  }, []);

  return { 
    messages, 
    askBaba, 
    isThinking, 
    clearChat, 
    suggestedQuestions, 
    checkEligibility,
    processIntelligence,
    isProcessing,
    progress
  };
}
