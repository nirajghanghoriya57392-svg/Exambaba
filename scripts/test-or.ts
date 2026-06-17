import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../.env.local") });

const OPENROUTER_API_KEY = process.env.VITE_OPENROUTER_API_KEY;

async function testOpenRouter() {
  console.log("\n🚀 Testing OpenRouter...");
  if (!OPENROUTER_API_KEY) {
    console.error("❌ Error: OPENROUTER_API_KEY is missing");
    return;
  }

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "google/gemma-2-9b-it", // Using a fallback model for testing
        messages: [{ role: "user", content: "Say 'OpenRouter OK'" }]
      })
    });

    const data = await response.json();
    if (response.ok) {
      console.log(`✅ [SUCCESS] OpenRouter: ${data.choices[0].message.content}`);
    } else {
      console.error(`❌ [FAILURE] OpenRouter: ${data.error?.message || response.statusText}`);
    }
  } catch (error: any) {
    console.error(`❌ [FAILURE] OpenRouter: ${error.message}`);
  }
}

testOpenRouter();
