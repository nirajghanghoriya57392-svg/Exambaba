import os
import json
import argparse
from firebase_admin import credentials, firestore, initialize_app
from groq import Groq
from dotenv import load_dotenv

# Load Environment Variables from current dir or project root
load_dotenv('.env.local')
load_dotenv()

# API Configurations
GROQ_API_KEY = os.getenv('GROQ_API_KEY') or os.getenv('VITE_GROQ_API_KEY')
groq_client = Groq(api_key=GROQ_API_KEY)

# Firebase Initialization
# Expects service-account.json in the same directory
SERVICE_ACCOUNT_PATH = os.path.join(os.path.dirname(__file__), 'service-account.json')
if os.path.exists(SERVICE_ACCOUNT_PATH):
    db_creds = credentials.Certificate(SERVICE_ACCOUNT_PATH)
    initialize_app(db_creds)
    db = firestore.client()
else:
    print("[!] Warning: service-account.json not found. Firestore operations will fail.")
    db = None

def sanitize_plain_text(text):
    """
    Strips markdown symbols (*, **, #, _) from plain text fields to ensure
    professional appearance in the UI where markdown is not rendered.
    """
    if not text or not isinstance(text, str):
        return text
    # Simple strip of common markdown pollution
    chars_to_remove = ['*', '_', '#', '`']
    clean_text = text
    for char in chars_to_remove:
        clean_text = clean_text.replace(char, '')
    return clean_text.strip()

def extract_with_llama(text, mode='Job'):
    """
    Uses Llama-3-70b via Groq for sub-second structured data extraction.
    """
    print(f"[*] Analyzing with Llama-3.3-70B (Turbo Mode)...")
    
    # Generic Job Schema for Ingestion
    system_prompt = (
        "You are the EXAMSBABA.COM Intelligence Core. "
        "Extract recruitment data from the provided text into a strict JSON format. "
        "Maintain 100% factual accuracy. Use Markdown tables for vacancy breakup. "
        "IMPORTANT: Do NOT use markdown (**, *, #) in the 'title', 'org', or 'location' fields. "
        "Generate 500+ words of SEO optimized content with rich markdown (tables, lists) in the 'content' field."
    )
    
    try:
        chat_completion = groq_client.chat.completions.create(
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": f"Extract {mode} details from this text:\n\n{text}"}
            ],
            model="llama-3.3-70b-versatile",
            response_format={"type": "json_object"}
        )
        return json.loads(chat_completion.choices[0].message.content)
    except Exception as e:
        print(f"[!] Groq Extraction Failed: {e}")
        return None

def ingest_text_data(text, source='Manual Ingest'):
    if not db:
        print("[!] No Firestore connection. Aborting ingest.")
        return

    job_data = extract_with_llama(text)
    if not job_data:
        return

    print(f"[*] Pushing to EXAMSBABA Grid: {job_data.get('title', 'Unknown')}")
    
    # Ensure mandatory fields or fallbacks
    doc_ref = db.collection('jobs').document()
    job_data['source'] = source
    job_data['ingested_at'] = firestore.SERVER_TIMESTAMP
    job_data['status'] = 'published' # Auto-publish ingested data
    
    # Selection Standard: Sanitize non-content fields
    for field in ['title', 'org', 'location', 'advt_no']:
        if field in job_data:
            job_data[field] = sanitize_plain_text(job_data[field])
    
    doc_ref.set(job_data)
    print(f"[✓] Successfully Ingested: {job_data.get('title')}")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="EXAMSBABA Groq Intelligence Bridge")
    parser.add_argument("--text", type=str, help="Raw text to ingest")
    parser.add_argument("--file", type=str, help="Path to text file for ingestion")
    parser.add_argument("--source", type=str, default="Groq Bridge", help="Data source label")
    
    args = parser.parse_args()
    
    if args.file:
        with open(args.file, 'r', encoding='utf-8') as f:
            content = f.read()
            ingest_text_data(content, source=f"File: {os.path.basename(args.file)}")
    elif args.text:
        ingest_text_data(args.text, source=args.source)
    else:
        print("Usage: python groq_ingest.py --text 'raw recruitment data' OR --file notification.txt")
