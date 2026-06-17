import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Load environment variables
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../.env.local") });

const API_KEY = process.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY;

async function testModels() {
  const models = ["gemini-1.5-flash", "gemma-4-31b-it"];
  
  if (!API_KEY) {
    console.error("❌ Error: GEMINI_API_KEY is missing");
    return;
  }

  for (const modelName of models) {
    console.log(`\n🚀 Testing model: ${modelName}...`);
    try {
      const genAI = new GoogleGenerativeAI(API_KEY);
      const model = genAI.getGenerativeModel({ model: modelName });

      const result = await model.generateContent("Say 'System OK'");
      const response = await result.response;
      console.log(`✅ [SUCCESS] ${modelName}: ${response.text()}`);
    } catch (error: any) {
      console.error(`❌ [FAILURE] ${modelName}: ${error.message}`);
    }
  }
}

testModels();
