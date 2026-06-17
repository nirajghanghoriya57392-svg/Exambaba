import os
import pandas as pd
import json
from firebase_admin import credentials, firestore, initialize_app
from groq import Groq
from dotenv import load_dotenv

# Models for Selection
MODEL_LLAMA_3 = "llama-3.3-70b-versatile"
MODEL_LLAMA_4_SCOUT = "meta-llama/llama-4-scout-17b-16e-instruct" # Highest precision

# Load Environment Variables from project root
load_dotenv(os.path.join(os.path.dirname(__file__), '..', '.env.local'))
load_dotenv(os.path.join(os.path.dirname(__file__), '..', '.env'))
load_dotenv() # Fallback for system env

# Firebase Initialization
SERVICE_ACCOUNT_PATH = os.path.join(os.path.dirname(__file__), 'service-account.json')
if os.path.exists(SERVICE_ACCOUNT_PATH):
    db_creds = credentials.Certificate(SERVICE_ACCOUNT_PATH)
    initialize_app(db_creds)
    db = firestore.client()
else:
    db = None

# Initialize Groq Client
GROQ_API_KEY = os.getenv('GROQ_API_KEY') or os.getenv('VITE_GROQ_API_KEY')
groq_client = Groq(api_key=GROQ_API_KEY)

def extract_with_ai(text, model=MODEL_LLAMA_4_SCOUT):
    """
    Uses AI to analyze unstructured row data and extract into EXAMSBABA schema.
    """
    print(f"[*] Analyzing record with {model}...")
    system_prompt = (
        "You are the EXAMSBABA Ingestion Engine. "
        "Convert the raw job row data into a clean JSON object following the EXAMSBABA Master Schema.\n\n"
        "FIELDS TO EXTRACT:\n"
        "1. title, org, location, seats, deadline, content.\n"
        "2. intelligenceVault: If historical data or trends are mentioned, extract them into this structure:\n"
        "   - history: Array of { year, stats: { applied, appeared, qualified_pre, qualified_mains, final_selection }, cutoffs: Array of { category, prelims, mains, final } }\n"
        "   - expertAnalysis: { competitionDifficulty, successStrategy, criticalWarning }\n\n"
        "RULES:\n"
        "- Strictly NO markdown (stars, underscores) in title, org, or location.\n"
        "- Factual Accuracy is 100% required. Do not hallucinate numbers.\n"
        "- If exact numbers aren't found for intelligenceVault, leave it empty but prioritize extracting it if even partial data exists."
    )
    
    try:
        completion = groq_client.chat.completions.create(
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": f"Extract details from this data:\n{text}"}
            ],
            model=model,
            response_format={"type": "json_object"}
        )
        return json.loads(completion.choices[0].message.content)
    except Exception as e:
        print(f"[!] Extraction Error: {e}")
        return None

def sanitize_plain_text(text):
    """
    EXAMSBABA STANDARD: Remove markdown artifacts from plain-text fields.
    """
    if not text or not isinstance(text, str):
        return text
    chars_to_remove = ['*', '_', '#', '`']
    clean_text = text
    for char in chars_to_remove:
        clean_text = clean_text.replace(char, '')
    return clean_text.strip()

def ingest_kaggle_csv(file_path, model=MODEL_LLAMA_4_SCOUT, dry_run=False):
    print(f"[*] Starting Ingestion: {file_path} (Model: {model}, Dry Run: {dry_run})")
    try:
        df = pd.read_csv(file_path)
    except Exception as e:
        print(f"[!] File Read Error: {e}")
        return
    
    if not db and not dry_run:
        print("[!] No Firestore connection and not in dry-run mode. Aborting.")
        return

    for index, row in df.iterrows():
        # Convert row to a text string for the AI to analyze
        row_text = row.to_string()
        
        # 1. AI Extraction
        job_data = extract_with_ai(row_text, model=model)
        if not job_data: continue

        # 2. Sanitization (Double Check)
        for field in ['title', 'org', 'location']:
            if field in job_data:
                job_data[field] = sanitize_plain_text(job_data[field])

        # 3. Add Metadata
        job_data['source'] = f"Kaggle: {os.path.basename(file_path)}"
        job_data['status'] = 'draft'
        
        if dry_run:
            print(f"[DEBUG] Extracted Data: {json.dumps(job_data, indent=2)}")
        else:
            print(f"[*] Ingesting: {job_data['title']}")
            db.collection('jobs').add(job_data)
            print(f"[✓] Successfully Ingested: {job_data['title']}")

    print("[*] Ingestion Process Completed.")

if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser(description="EXAMSBABA Kaggle Ingestor")
    parser.add_argument("--csv", type=str, help="Path to Kaggle CSV file")
    parser.add_argument("--model", type=str, default=MODEL_LLAMA_4_SCOUT, help="Model to use (llama-3.3-70b-versatile or meta-llama/llama-4-scout-17b-16e-instruct)")
    parser.add_argument("--dry-run", action="store_true", help="Run extraction without pushing to Firestore")
    args = parser.parse_args()
    
    if args.csv:
        ingest_kaggle_csv(args.csv, model=args.model, dry_run=args.dry_run)
    else:
        print("Usage: python kaggle_ingest.py --csv data.csv [--model model_name] [--dry-run]")
