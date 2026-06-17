import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../.env.local") });

const GROQ_API_KEY = process.env.VITE_GROQ_API_KEY;

async function testGroq() {
  console.log("\n🚀 Testing Groq...");
  if (!GROQ_API_KEY) {
    console.error("❌ Error: GROQ_API_KEY is missing");
    return;
  }

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${GROQ_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "user", content: "Say 'Groq OK'" }]
      })
    });

    const data = await response.json();
    if (response.ok) {
      console.log(`✅ [SUCCESS] Groq: ${data.choices[0].message.content}`);
    } else {
      console.error(`❌ [FAILURE] Groq: ${data.error?.message || response.statusText}`);
    }
  } catch (error: any) {
    console.error(`❌ [FAILURE] Groq: ${error.message}`);
  }
}

testGroq();
