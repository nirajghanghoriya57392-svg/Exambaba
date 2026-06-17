import os
import json
from groq import Groq
from dotenv import load_dotenv

# Load environment variables
load_dotenv(dotenv_path='.env.local')

api_key = os.getenv("GROQ_API_KEY")

if not api_key:
    print("❌ ERROR: GROQ_API_KEY not found in .env.local")
    exit(1)

client = Groq(api_key=api_key)

# Sample Job Snippet
raw_text = """
RAILWAY RECRUITMENT CELL (RRC), CENTRAL RAILWAY. 
Recruitment of 2422 Apprentices for the year 2026. 
Online applications are invited from eligible candidates for engagement as Apprentices for training in the Units of Central Railway. 
Candidates can apply online from 01.01.2026 to 31.01.2026. 
Qualification: 10th pass with ITI in relevant trade. 
Age: 15-24 years. 
Application Fee: Rs. 100 for Gen/OBC, Nil for SC/ST/PwD.
Selection on merit basis (10th + ITI marks).
"""

print("🚀 ENGAGING GROQ INTELLIGENCE ENGINE (Llama-3-70B)...")

try:
    completion = client.chat.completions.create(
        messages=[
            {
                "role": "system",
                "content": "Extract recruitment data into JSON. Generate a 1000+ word SEO guide in the 'content' field. RULES: Use Markdown tables. Phased hierarchy. EXAMSBABA.COM standards."
            },
            {
                "role": "user",
                "content": f"Extract: {raw_text}"
            }
        ],
        model="llama-3.3-70b-versatile",
        response_format={"type": "json_object"}
    )

    result = json.loads(completion.choices[0].message.content)
    
    print("\n✅ DATA FETCH SUCCESSFUL")
    print(f"📌 Title: {result.get('title')}")
    print(f"🏢 Dept: {result.get('department')}")
    print(f"📊 Posts: {result.get('vacancyMatrix', {}).get('totalPosts')}")
    
    content = result.get('content', '')
    word_count = len(content.split())
    
    print(f"📝 Article Generated: {word_count} words")
    print(f"🔍 SEO Snippet: {content[:200]}...")
    
    if word_count > 500:
        print("\n🏆 VERIFICATION PASSED: API is fetching data and generating long-form articles.")
    else:
        print("\n⚠️ WARNING: Article length is shorter than expected.")

except Exception as e:
    print(f"❌ CRITICAL FAILURE: {str(e)}")
