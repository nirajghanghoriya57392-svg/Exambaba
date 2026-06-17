import os
import json
import time
from firebase_admin import credentials, firestore, initialize_app
from groq import Groq
from dotenv import load_dotenv

# Load Environment Variables
load_dotenv(os.path.join(os.path.dirname(__file__), '..', '.env.local'))

# Firebase Initialization
SERVICE_ACCOUNT_PATH = os.path.join(os.path.dirname(__file__), 'service-account.json')
if os.path.exists(SERVICE_ACCOUNT_PATH):
    db_creds = credentials.Certificate(SERVICE_ACCOUNT_PATH)
    initialize_app(db_creds)
    db = firestore.client()
else:
    db = None
    print("[!] Warning: Firestore connection missing. Using dry-run mode.")

# Initialize Groq Client
GROQ_API_KEY = os.getenv('GROQ_API_KEY') or os.getenv('VITE_GROQ_API_KEY')
groq_client = Groq(api_key=GROQ_API_KEY)

MODEL_PRECISION = "llama-3.3-70b-versatile"

def synthesize_exam_intelligence(exam_name, verified_data=None):
    """
    Uses Llama to synthesize a comprehensive intelligence vault doc.
    verified_data: Optional JSON string of search-verified cutoffs to anchor the AI.
    """
    print(f"[*] Synthesizing Intelligence for: {exam_name}...")
    
    system_prompt = (
        "You are the EXAMSBABA Master Intelligence Architect. "
        "Generate a GlobalIntelligence JSON object for the specified Indian exam.\n\n"
        "FIELDS:\n"
        "1. examSlug: unique-url-slug.\n"
        "2. officialTitle: Full official name.\n"
        "3. history: Array of 5 years (2020-2024 or 2021-2025).\n"
        "   - stats: { applied, appeared, final_selection }\n"
        "   - cutoffs: Array of category-wise marks (General, OBC, SC, ST, EWS).\n"
        "4. expertTemplate: { competitionDifficulty, successStrategy, criticalWarning }\n\n"
        "RULES:\n"
        "- If verified_data is provided, USE THOSE NUMBERS STRICTLY. Do not override them with AI hallucinations.\n"
        "- Maintain a professional, encouraging but realistic mentorship tone.\n"
        "- Output MUST be a single JSON object."
    )
    
    user_prompt = f"Target Exam: {exam_name}\n"
    if verified_data:
        user_prompt += f"Verified Real-World Data (Priority):\n{verified_data}\n"
    
    try:
        completion = groq_client.chat.completions.create(
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt}
            ],
            model=MODEL_PRECISION,
            response_format={"type": "json_object"}
        )
        return json.loads(completion.choices[0].message.content)
    except Exception as e:
        print(f"[!] Synthesis Error for {exam_name}: {e}")
        return None

def ingest_to_vault(exam_name, verified_data=None, dry_run=False):
    intel_doc = synthesize_exam_intelligence(exam_name, verified_data)
    if not intel_doc:
        return
    
    intel_doc['lastUpdated'] = int(time.time() * 1000)
    slug = intel_doc.get('examSlug', exam_name.lower().replace(' ', '-'))
    
    if dry_run or not db:
        print(f"[DEBUG] {slug} -> {json.dumps(intel_doc, indent=2)}")
    else:
        print(f"[*] Pushing to Global Vault: {slug}")
        db.collection('global_intelligence').document(slug).set(intel_doc)
        print(f"[✓] Successfully Vaulted: {slug}")

if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser(description="EXAMSBABA Global Ingestor")
    parser.add_argument("--exam", type=str, help="Name of the exam to ingest")
    parser.add_argument("--verified-json", type=str, help="JSON string of verified stats")
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()
    
    if args.exam:
        ingest_to_vault(args.exam, args.verified_json, args.dry_run)
    else:
        print("Usage: python global_ingestor.py --exam 'UPSC CSE' [--verified-json '{...}'] [--dry-run]")
