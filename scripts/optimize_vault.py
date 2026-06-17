import json
import os
import re
from datetime import datetime, timedelta
from urllib.parse import urlparse, urlunparse

VAULT_PATH = os.path.join(os.path.dirname(__file__), '..', 'public', 'vault', 'scraped_notices.json')
DAYS_LIMIT = 15

# List of keywords that indicate the title is a navigation link or non-job content
NAV_KEYWORDS = [
    # English
    "Home", "Index", "Dashboard", "Login", "Sign Up", "Contact Us", "About Us", 
    "Privacy Policy", "Terms & Conditions", "Feedback", "Sitemap", "Result Today", 
    "Hints Today", "Connections Hints", "Forgot Password", "Create Account", 
    "User Login", "Candidate Login", "Official Website", "Back to Top", "View More", 
    "Read Full Article", "Join Telegram", "Join WhatsApp", "Click Here", "Apply Online", 
    "Download App", "Our Services", "Latest Updates", "Read More", "Search Here",
    "Gallery", "Photo", "Video", "Structure", "Calendar", "Status", "FAQ",
    # Gujarati
    "મુખ્ય પૃષ્ઠ", "ફોટો ગેલેરી", "વિડિઓ ગેલેરી", "અધ્યક્ષ", "સભ્ય", "સચિવ", "માળખું",
    "પરીક્ષા કૅલેન્ડર", "સક્રિય પરીક્ષા", "આગામી પરીક્ષા", "મંડળ",
    "જાહેરાત/નોટીફીકેશન", "અભ્યાસક્રમ", "યોજનાઓ", "જાહેરાત સ્થિતિ",
    "માંગણાપત્ર", "ઓનલાઇન અરજી", "દિવ્યાંગ", "સૈનિક", "રમતગમત", "વિધવા",
    "ઓ.એમ.આર", "OMR", "માહિતીનો અધિકાર", "RTI", "અમારા વિશે", "સંપર્ક",
    "એફ. એ. ક્યુ.", "પ્રશ્નો", "લિંક્સ", "ઈતિહાસ", "પૂછપરછ", "આદેશ",
    "લોગીન", "રજીસ્ટ્રેશન", "રજીસ્ટર", "સાઇન અપ", "પાસવર્ડ ભૂલી ગયા", "મારું એકાઉન્ટ", "પૃષ્ઠ",
    # Hindi
    "मुख्य पृष्ठ", "लॉगिन", "पंजीकरण", "रजिस्टर", "साइन अप", "पासवर्ड भूल गए", "मेरा खाता",
    "संपર્ક કરે", "हमारे बारे में", "फोटो गैलरी", "वीडियो गैलरी"
]

GENERIC_TITLES = [
    "જિલા પંચાયત", "તાલુકા પંચાયત", "જૉબ નોટિફિકેશન", "જૉબ એલર્ટ",
    "Job Notification", "Job Alert", "Latest Jobs", "Government Jobs",
    "जॉब | अधिसूचना", "सरकारी नौकरी रिजल्ट", "પરીક્ષાની વિગતો",
    "विषय विशेषज्ञ पोर्टल", "Subject Expert Portal", "Login Page",
    "Welcome to Portal", "Notification for the post of"
]

def clean_title(title):
    if not title:
        return ""
    # Remove HTML tags
    title = re.sub(r'<[^>]+>', '', title)
    # Remove extra whitespace and zero-width spaces
    title = title.replace('\u200b', '')
    # Remove common site suffixes/prefixes
    site_patterns = [
        r'\s*[-|]\s*(?:Sarkari|Jagran|FastJob|Exambaba|Gujarat|India|Official|Results).*$',
        r'^Latest\s+', r'^New\s+', r'^Update:\s+'
    ]
    for p in site_patterns:
        title = re.sub(p, '', title, flags=re.IGNORECASE)
    
    title = " ".join(title.split())
    return title

def normalize_url(url):
    """Remove query parameters and fragments for better deduplication."""
    parsed = urlparse(url)
    return urlunparse((parsed.scheme, parsed.netloc, parsed.path, '', '', ''))

def extract_vacancies_from_title(title):
    """Simple extractor for vacancies from title strings."""
    match = re.search(r'(\d+)\s*(?:Posts|Vacancies|જગ્યાઓ|જગ્યા|पद)', title, re.IGNORECASE)
    if match:
        return int(match.group(1))
    return 0

def optimize():
    if not os.path.exists(VAULT_PATH):
        print(f"[!] File not found: {VAULT_PATH}")
        return

    with open(VAULT_PATH, 'r', encoding='utf-8') as f:
        try:
            data = json.load(f)
        except json.JSONDecodeError:
            print(f"[!] Error decoding JSON from {VAULT_PATH}")
            return

    print(f"[*] Initial entries: {len(data)}")

    # Cutoff date calculation
    cutoff_date = datetime.now() - timedelta(days=DAYS_LIMIT)
    print(f"[*] Filtering entries older than {DAYS_LIMIT} days (Cutoff: {cutoff_date.isoformat()})")

    unique_entries = {} # Keyed by normalized URL
    removed_old_count = 0
    
    for entry in data:
        # Date filtering
        ts_str = entry.get('timestamp', '')
        try:
            # Try parsing ISO format
            # Example: "2026-04-24T17:40:08.563964"
            if ts_str:
                entry_date = datetime.fromisoformat(ts_str.split('.')[0])
                if entry_date < cutoff_date:
                    removed_old_count += 1
                    continue
        except Exception as e:
            # If date parsing fails, we keep it but warn
            # print(f"[!] Date parse error for {ts_str}: {e}")
            pass

        raw_url = entry.get('url', '').strip()
        url = normalize_url(raw_url).lower()
        title = clean_title(entry.get('title', ''))
        
        if not title or not url or len(title) < 5:
            continue
            
        # Filter out navigation links
        is_nav = any(kw.lower() in title.lower() for kw in NAV_KEYWORDS)
        if is_nav:
            if len(title) < 30 or any(title.lower() == kw.lower() for kw in NAV_KEYWORDS):
                continue
            
        # Filter out very short titles that likely aren't jobs
        if len(title) < 10 and not any(char.isdigit() for char in title):
            continue

        # More generic titles
        X_GENERIC = ["sarkari job", "sarkari results", "latest job", "latest result", "online form"]
        if any(g in title.lower() for g in X_GENERIC) and len(title) < 15:
            continue

        if any(title.lower() == gt.lower() for gt in GENERIC_TITLES):
            continue
            
        # Filter out generic category URLs
        category_patterns = [r'/latest-?job/?$', r'/results?/?$', r'/admit-?cards?/?$', r'/answer-?keys?/?$', r'/syllabus/?$']
        if any(re.search(p, url) for p in category_patterns) and len(title) < 25:
            continue

        entry['title'] = title
        entry['url'] = raw_url
        
        # Try to fix missing vacancies
        if str(entry.get('vacancies')) == "0":
            v = extract_vacancies_from_title(title)
            if v > 0:
                entry['vacancies'] = v

        timestamp = entry.get('timestamp', '')

        if url not in unique_entries:
            unique_entries[url] = entry
        else:
            existing = unique_entries[url]
            existing_ts = existing.get('timestamp', '')
            existing_vac = int(existing.get('vacancies', 0))
            current_vac = int(entry.get('vacancies', 0))
            
            if current_vac > 0 and existing_vac == 0:
                unique_entries[url] = entry
            elif timestamp > existing_ts:
                unique_entries[url] = entry

    # Global Title-based deduplication
    final_data = []
    seen_titles = set()

    sorted_uniques = list(unique_entries.values())
    sorted_uniques.sort(key=lambda x: x.get('timestamp', ''), reverse=True)

    for entry in sorted_uniques:
        norm_title = entry['title'].lower()
        norm_title = re.sub(r'202[4-6]', '', norm_title)
        norm_title = re.sub(r'[^a-zA-Z0-9\u0A80-\u0AFF\u0900-\u097F]', '', norm_title)
        
        if not norm_title:
            continue

        if len(norm_title) > 40:
            key = norm_title
        else:
            key = (norm_title, entry.get('state'), entry.get('source'))
        
        if key not in seen_titles:
            seen_titles.add(key)
            final_data.append(entry)

    print(f"[*] Optimized entries: {len(final_data)}")
    print(f"[*] Removed {removed_old_count} old entries (>15 days).")
    print(f"[*] Total filtered/deduplicated: {len(data) - len(final_data)}")

    with open(VAULT_PATH, 'w', encoding='utf-8') as f:
        json.dump(final_data, f, indent=2, ensure_ascii=False)
    
    print(f"[*] Successfully updated {VAULT_PATH}")

if __name__ == "__main__":
    optimize()
