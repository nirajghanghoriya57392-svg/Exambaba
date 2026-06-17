import Groq from 'groq-sdk';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: '.env.local' });

const apiKey = process.env.VITE_GROQ_API_KEY || process.env.GROQ_API_KEY;

if (!apiKey) {
    console.error("❌ ERROR: GROQ_API_KEY not found in .env.local");
    process.exit(1);
}

const groq = new Groq({ apiKey });

const rawText = `
RAILWAY RECRUITMENT CELL (RRC), CENTRAL RAILWAY. 
Recruitment of 2422 Apprentices for the year 2026. 
Candidates can apply online from 01.01.2026 to 31.01.2026. 
Qualification: 10th pass with ITI in relevant trade. 
Selection on merit basis.
`;

const JOB_SCHEMA = {
    title: "string",
    department: "string",
    content: "string (1500+ word article)",
    totalPosts: "number"
};

async function verify() {
    console.log("🚀 ENGAGING GROQ INTELLIGENCE... [FETCHING DATA & ARTICLE]");
    try {
        const completion = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: `Extract recruitment data into strict JSON format. Generate a comprehensive 1000+ word SEO article in the 'content' field. Use EXAMSBABA.COM standards.`
                },
                {
                    role: "user",
                    content: `Extract in JSON format: ${rawText}`
                }
            ],
            model: "llama-3.3-70b-versatile",
            response_format: { type: "json_object" }
        });

        const result = JSON.parse(completion.choices[0].message.content);
        
        console.log("\n✅ API RESPONSE SUCCESSFUL");
        console.log(`📌 Title: ${result.title}`);
        console.log(`🏢 Dept: ${result.department}`);
        
        const wordCount = result.content ? result.content.split(/\s+/).length : 0;
        console.log(`📝 Article Length: ${wordCount} words`);
        
        if (wordCount > 500) {
            console.log("\n🏆 VERIFICATION PASSED: API is successfully fetching data and generating articles.");
        } else {
            console.log("\n⚠️ WARNING: Article generated but length is below 500 words.");
        }
    } catch (error) {
        console.error("❌ FETCH FAILURE:", error.message);
    }
}

verify();
