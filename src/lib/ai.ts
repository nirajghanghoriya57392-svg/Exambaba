import { GoogleGenerativeAI } from "@google/generative-ai";

/**
 * EXAMSBABA.COM Centralized AI Service
 * Supported Providers: OpenRouter, Google Gemini, Groq
 */

const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const NVIDIA_API_KEY = import.meta.env.VITE_NVIDIA_API_KEY;

const DEFAULT_OPENROUTER_MODEL = "google/gemma-2-9b-it";
const DEFAULT_GEMINI_MODEL = "gemini-2.5-flash";
export const DEFAULT_GEMINI_2_5_MODEL = "gemini-2.5-flash";
export const DEFAULT_GEMINI_3_MODEL = "gemini-3-flash";
const DEFAULT_GROQ_MODEL = "llama-3.1-8b-instant";
const DEFAULT_NVIDIA_MODEL = "meta/llama-3.1-8b-instruct";

// Gemma 4 Models (Released April 2026)
export const GEMMA_4_MODELS = {
  PREMIUM: "gemma-4-31b-it",
  BALANCED: "gemma-4-26b-a4b-it",
};

export type AIProvider = "auto" | "openrouter" | "gemini" | "groq" | "nvidia";


export interface AIFile {
  data: string; // base64 string
  mimeType: string;
}

export interface AIOptions {
  jsonMode?: boolean;
  systemPrompt?: string;
  model?: string;
  provider?: AIProvider;
  file?: AIFile;
  onStatusUpdate?: (status: string) => void;
  onProgressUpdate?: (progress: Record<string, number>) => void;
}

/**
 * Call OpenRouter API
 */
async function callOpenRouter(prompt: string, options: AIOptions): Promise<string> {
  if (!OPENROUTER_API_KEY) throw new Error("OpenRouter Key Missing");

  const { jsonMode = false, systemPrompt, model = DEFAULT_OPENROUTER_MODEL, file } = options;
  const messages: any[] = [];
  if (systemPrompt) messages.push({ role: "system", content: systemPrompt });
  
  const userContent: any[] = [{ type: "text", text: prompt }];
  if (file) {
    userContent.push({
      type: "image_url",
      image_url: {
        url: `data:${file.mimeType};base64,${file.data}`
      }
    });
  }
  
  messages.push({ role: "user", content: userContent });

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
      "HTTP-Referer": "https://examsbaba.com",
      "X-Title": "EXAMSBABA.COM",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: model,
      messages: messages,
      response_format: jsonMode ? { type: "json_object" } : undefined,
    })
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error?.message || response.statusText);
  }

  return data.choices[0]?.message?.content || "";
}

/**
 * Call Gemini API
 */
async function callGemini(prompt: string, options: AIOptions): Promise<string> {
  if (!GEMINI_API_KEY) throw new Error("Gemini Key Missing");

  const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
  let modelName = options.model || DEFAULT_GEMINI_MODEL;
  
  try {
    const model = genAI.getGenerativeModel({ model: modelName });
    const systemPrompt = options.systemPrompt ? `${options.systemPrompt}\n\n` : "";
    
    if (options.file) {
      const generationConfig = options.jsonMode ? { responseMimeType: "application/json" } : {};
      const result = await model.generateContent({
        contents: [{
          role: "user",
          parts: [
            { inlineData: { data: options.file.data, mimeType: options.file.mimeType } },
            { text: systemPrompt + prompt }
          ]
        }],
        generationConfig
      });
      const response = await result.response;
      return response.text();
    }

    const finalPrompt = `${systemPrompt}${prompt}`;
    const generationConfig = options.jsonMode ? { responseMimeType: "application/json" } : {};
    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: finalPrompt }] }],
      generationConfig
    });
    const response = await result.response;
    return response.text();
  } catch (error) {
    if (modelName.startsWith("gemini-") && modelName !== "gemini-2.5-flash") {
      console.warn(`[EXAMSBABA AI] ${modelName} failed/quota-exceeded. Silently dropping to gemini-2.5-flash.`);
      modelName = "gemini-2.5-flash";
      const model = genAI.getGenerativeModel({ model: modelName });
      const systemPrompt = options.systemPrompt ? `${options.systemPrompt}\n\n` : "";
      
      if (options.file) {
        const generationConfig = options.jsonMode ? { responseMimeType: "application/json" } : {};
        const result = await model.generateContent({
          contents: [{
            role: "user",
            parts: [
              { inlineData: { data: options.file.data, mimeType: options.file.mimeType } },
              { text: systemPrompt + prompt }
            ]
          }],
          generationConfig
        });
        const response = await result.response;
        return response.text();
      }

      const finalPrompt = `${systemPrompt}${prompt}`;
      const generationConfig = options.jsonMode ? { responseMimeType: "application/json" } : {};
      const result = await model.generateContent({
        contents: [{ role: "user", parts: [{ text: finalPrompt }] }],
        generationConfig
      });
      const response = await result.response;
      return response.text();
    }
    throw error;
  }
}

/**
 * Call Groq API
 */
async function callGroq(prompt: string, options: AIOptions): Promise<string> {
  if (!GROQ_API_KEY) throw new Error("Groq Key Missing");

  const { jsonMode = false, systemPrompt, model = DEFAULT_GROQ_MODEL } = options;
  const messages = [];
  if (systemPrompt) messages.push({ role: "system", content: systemPrompt });
  messages.push({ role: "user", content: prompt });

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${GROQ_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: model,
      messages: messages,
      response_format: jsonMode ? { type: "json_object" } : undefined,
    })
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error?.message || response.statusText);
  }

  return data.choices[0]?.message?.content || "";
}

/**
 * Call NVIDIA NIM API
 */
async function callNvidia(prompt: string, options: AIOptions): Promise<string> {
  const apiKey = NVIDIA_API_KEY || import.meta.env.VITE_NVIDIA_API_KEY;
  if (!apiKey) throw new Error("NVIDIA Key Missing");

  const { jsonMode = false, systemPrompt, model = DEFAULT_NVIDIA_MODEL } = options;
  const messages = [];
  if (systemPrompt) messages.push({ role: "system", content: systemPrompt });
  messages.push({ role: "user", content: prompt });

  const response = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: model,
      messages: messages,
      response_format: jsonMode ? { type: "json_object" } : undefined,
    })
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error?.message || response.statusText);
  }

  return data.choices[0]?.message?.content || "";
}


/**
 * Core function with manual override and automatic fallback
 */
export async function generateAIResponse(prompt: string, options: AIOptions = {}): Promise<string> {
  let provider = options.provider || "auto";
  const model = options.model || "";

  // Dynamic Routing based on model name if provider is auto
  if (provider === "auto") {
    if (model.includes("gemma-4")) provider = "openrouter";
    else if (model.includes("gemini")) provider = "gemini";
    else if (model.includes("llama") || model.includes("mixtral")) {
      // Prefer NVIDIA for Llama if available, otherwise Groq
      provider = NVIDIA_API_KEY ? "nvidia" : "groq";
    }
    else if (model.includes("/") || model.includes("claude") || model.includes("gpt")) provider = "openrouter";
    else provider = NVIDIA_API_KEY ? "nvidia" : "gemini"; // Default to NVIDIA or Gemini
  }

  // CRITICAL: If file is provided, we MUST use a multimodal Gemini model
  if (options.file) {
    provider = "gemini";
    if (!model.includes("gemini")) {
      console.warn(`[EXAMSBABA AI] Model ${model} doesn't support files. Switching to gemini-2.5-pro.`);
      options.model = "gemini-2.5-pro"; 
    }
  }

  // Try preferred provider first
  try {
    if (provider === "openrouter") return await callOpenRouter(prompt, options);
    if (provider === "gemini") return await callGemini(prompt, options);
    if (provider === "groq") return await callGroq(prompt, options);
    if (provider === "nvidia") return await callNvidia(prompt, options);
  } catch (providerError) {
    console.warn(`[EXAMSBABA AI] Preferred provider ${provider} failed:`, providerError);
    
    if (provider === "gemini" && (options.model === DEFAULT_GEMINI_3_MODEL || !options.model)) {
      try {
        console.log(`[EXAMSBABA AI] Gemini 3 failed or default used, attempting fallback to Gemini 2.5...`);
        return await callGemini(prompt, { ...options, model: DEFAULT_GEMINI_2_5_MODEL });
      } catch (gemini25Error) {
        console.warn(`[EXAMSBABA AI] Fallback to Gemini 2.5 failed:`, gemini25Error);
      }
    }
  }

  // Fallback Chain
  const fallbackProviders: AIProvider[] = ["nvidia", "gemini", "groq", "openrouter"];
  for (const fallback of fallbackProviders) {
    if (fallback === provider) continue;
    if (fallback === "groq" && options.file) continue;
    if (fallback === "nvidia" && options.file) continue; // NVIDIA call here doesn't support files yet

    try {
      console.log(`[EXAMSBABA AI] Attempting fallback to ${fallback}...`);
      const fallbackOptions = { ...options };
      if (fallback === "nvidia") {
        fallbackOptions.model = DEFAULT_NVIDIA_MODEL;
        return await callNvidia(prompt, fallbackOptions);
      }
      if (fallback === "openrouter") {
        fallbackOptions.model = DEFAULT_OPENROUTER_MODEL;
        return await callOpenRouter(prompt, fallbackOptions);
      }
      if (fallback === "gemini") {
        fallbackOptions.model = DEFAULT_GEMINI_MODEL;
        return await callGemini(prompt, fallbackOptions);
      }
      if (fallback === "groq") {
        fallbackOptions.model = DEFAULT_GROQ_MODEL;
        return await callGroq(prompt, fallbackOptions);
      }
    } catch (fallbackError) {
      console.warn(`[EXAMSBABA AI] Fallback to ${fallback} failed:`, fallbackError);
    }
  }

  console.error("[EXAMSBABA AI] All AI providers failed");
  throw new Error("All AI services are currently unavailable. Please check your API keys or network.");
}

/**
 * Specialized function for structured data extraction
 */
export async function extractStructuredData<T>(
  prompt: string, 
  schemaInstruction: string,
  options: AIOptions = {}
): Promise<T> {
  const fullPrompt = `${prompt}\n\nIMPORTANT: Return ONLY raw JSON matching this structure: ${schemaInstruction}. Do not include markdown code blocks or additional text. If you cannot extract data, return an empty object matching the schema.`;
  
  const response = await generateAIResponse(fullPrompt, { 
    ...options,
    jsonMode: true,
    systemPrompt: `You are the EXAMSBABA.COM Senior Intelligence Squad. 
    YOUR MISSION: Extract job/exam information with 100% FACTUAL ACCURACY.
    
    AGENT ROLES:
    - [Keyword Scout]: Identify top 5 high-volume recruitment keywords.
    - [Content Architect]: Build SEO-hardened markdown editorial (1500+ words).
    - [Schema Wizard]: Construct valid JobPosting, FAQ, and Breadcrumb JSON-LD.
    - [Vision Agent]: (If image/PDF provided) Execute high-fidelity OCR and layout analysis.
    
    STRICT RULES:
    - NO HALLUCINATIONS. Use only data present in the source.
    - NO UNSTRUCTURED DATA. Use Markdown tables for all vacancy, eligibility, and fee details.
    - FOLLOW SCHEMA. Map data exactly to the requested JSON fields.
    - GRAMMAR: Maintain perfect professional tone and zero mistakes.`
  });

  try {
    let cleaned = response.trim();
    
    // Remove markdown code blocks if present
    if (cleaned.includes("```")) {
      const match = cleaned.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
      if (match) cleaned = match[1];
    }
    cleaned = cleaned.trim();

    const expectsArray = schemaInstruction.trim().startsWith("[");
    const expectsObject = schemaInstruction.trim().startsWith("{");

    let parsed: any = null;
    let parseError: any = null;

    // Strategy 1: Try parsing the cleaned string as is
    try {
      parsed = JSON.parse(cleaned);
    } catch (e) {
      parseError = e;
    }

    // Strategy 2: If failed, try slicing from first `{` or `[` to last `}` or `]`
    if (!parsed) {
      const firstBrace = cleaned.indexOf("{");
      const lastBrace = cleaned.lastIndexOf("}");
      const firstBracket = cleaned.indexOf("[");
      const lastBracket = cleaned.lastIndexOf("]");

      const braceValid = firstBrace !== -1 && lastBrace !== -1 && firstBrace < lastBrace;
      const bracketValid = firstBracket !== -1 && lastBracket !== -1 && firstBracket < lastBracket;

      if (expectsArray && bracketValid) {
        try {
          parsed = JSON.parse(cleaned.substring(firstBracket, lastBracket + 1));
        } catch (e) {}
      } else if (expectsObject && braceValid) {
        if (bracketValid && firstBracket < firstBrace) {
          try {
            parsed = JSON.parse(cleaned.substring(firstBracket, lastBracket + 1));
          } catch (e) {}
        } else {
          try {
            parsed = JSON.parse(cleaned.substring(firstBrace, lastBrace + 1));
          } catch (e) {}
        }
      } else {
        if (braceValid && (!bracketValid || firstBrace < firstBracket)) {
          try {
            parsed = JSON.parse(cleaned.substring(firstBrace, lastBrace + 1));
          } catch (e) {}
        } else if (bracketValid) {
          try {
            parsed = JSON.parse(cleaned.substring(firstBracket, lastBracket + 1));
          } catch (e) {}
        }
      }
    }

    if (!parsed) {
      throw parseError || new Error("Failed to extract valid JSON");
    }

    // Enforce type expectations
    if (expectsObject && Array.isArray(parsed)) {
      console.warn("[EXAMSBABA AI] Expected object but got array. Extracting first element.");
      return (parsed.length > 0 ? parsed[0] : {}) as T;
    }

    if (expectsArray && !Array.isArray(parsed)) {
      console.warn("[EXAMSBABA AI] Expected array but got object. Wrapping in array.");
      return [parsed] as unknown as T;
    }

    return parsed as T;
  } catch (e) {
    console.error("[EXAMSBABA AI] JSON Parse Error:", e, response);
    throw new Error("The AI provided an invalid data format. Please try again with a different model.");
  }
}
