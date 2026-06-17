import { Doubt } from '../types';

export const DOUBT_LIBRARY: Doubt[] = [
  {
    id: 'caste-cert-validity',
    category: 'Documentation',
    question: 'How old can my OBC/EWS certificate be?',
    shortAnswer: 'For Central jobs, OBC-NCL and EWS certificates must typically be issued on or after April 1st of the current financial year.',
    fullGuideMarkdown: `### 🛡️ Caste Certificate Validity Protocol

For almost all **Central Government Jobs** (SSC, UPSC, Banking, Railways):

1.  **OBC-NCL (Non-Creamy Layer)**: 
    *   Must be issued in the **Financial Year** of the notification.
    *   Standard Rule: Issued on or after **01-April-2025** for 2026 recruitments.
    *   *Tip*: Ensure it mentions the **Central List** resolution, not just the State list.

2.  **EWS (Economically Weaker Section)**:
    *   Based on the previous year's income.
    *   Valid for one financial year only.
    *   Must be issued in the current financial year.

3.  **SC/ST**:
    *   Usually valid for life unless the format or community status changes.

> [!IMPORTANT]
> Always check the "Crucial Date" mentioned in the notification. This is usually the last date of application.`,
    tags: ['OBC', 'EWS', 'Certificate', 'Documentation']
  },
  {
    id: 'exam-pressure-motivation',
    category: 'Motivation',
    question: 'I feel overwhelmed by the vast syllabus. What should I do?',
    shortAnswer: 'Focus on the "High-Yield" topics first and use the Pomodoro technique to break the syllabus into small tactical missions.',
    fullGuideMarkdown: `### 🦁 Selection Mantra: The Tactical Pivot

When the syllabus feels like a mountain, stop looking at the peak. Look at the next step.

1.  **Rule of 80/20**: 80% of questions come from 20% of the syllabus. Identify these "High-Yield" topics (e.g., Arithmetic in Math, Modern History in GS).
2.  **Mission-Based Study**: Treat every 2-hour study session as a "Tactical Mission." Complete it, then take a 15-minute break.
3.  **Mock Test Reality**: Take a mock test even if you aren't prepared. It will show you exactly where your "leakages" are.

**You are a future Administrative Officer. Act like one today.**`,
    tags: ['Motivation', 'Syllabus', 'Preparation']
  },
  {
    id: 'correction-window',
    category: 'Administrative',
    question: 'I made a mistake in my name in the application. Can I fix it?',
    shortAnswer: 'Most agencies (SSC/UPSC) provide a 2-3 day "Correction Window" after the application ends. If not, you must contact their helpdesk immediately.',
    fullGuideMarkdown: `### 🛠️ The Correction Protocol

Made a typo? Don't panic. Follow these steps:

1.  **Check for "Correction Window"**: Modern portals (SSC, NTA) have a dedicated window where you can pay a small fee (usually ₹200-500) to edit details.
2.  **Affidavit Option**: If the mistake is minor (e.g., father's name typo) and there is no correction window, you can carry a **Notarized Affidavit** during Document Verification (DV).
3.  **Contact Helpdesk**: Send an email to the official recruitment email ID immediately with your Registration Number and the correct details.

> [!CAUTION]
> Never submit multiple applications for the same post; it could lead to rejection of all forms.`,
    tags: ['Correction', 'Mistake', 'Application']
  },
  {
    id: 'height-relaxation',
    category: 'Eligibility',
    question: 'Is there height relaxation for hilly area candidates?',
    shortAnswer: 'Yes, candidates from Hill areas (Garhwali, Kumaoni, Dogra, Maratha, etc.) get 5cm relaxation in most Defense/Police jobs.',
    fullGuideMarkdown: `### 🏔️ Height & Physical Relaxation Rules

In **BSF, CRPF, SSC GD, and State Police** jobs:

-   **Standard Height (Male)**: 170 cm
-   **Standard Height (Female)**: 157 cm

**Relaxation Categories**:
1.  **ST Candidates**: Usually 162.5 cm (Male) / 150 cm (Female).
2.  **Hilly Areas**: Candidates from North-Eastern states, Himachal, J&K, etc., are relaxed to **165 cm** (Male).
3.  **Proof Required**: You MUST have a **Domicile Certificate** or a **Height/Chest Relaxation Certificate** in the prescribed format from your local SDM.`,
    tags: ['Height', 'Relaxation', 'Defense', 'Physical']
  },
  {
    id: 'final-year-appearing',
    category: 'Eligibility',
    question: 'I am in my final semester of graduation. Am I eligible for SSC CGL or IBPS PO?',
    shortAnswer: 'Generally, yes, provided you get your final mark sheet or degree before the "Crucial Date" mentioned in the notification.',
    fullGuideMarkdown: `### 🎓 Final Year Appearing Protocol

For most **Graduate Level Jobs** (SSC CGL, IBPS PO, UPSC CSE):

1.  **Crucial Date**: This is the most important date. Your results MUST be declared on or before this date.
2.  **UPSC CSE**: You can apply for Prelims while appearing, but must show proof of passing before applying for the Mains (DAF).
3.  **SSC/Banking**: Usually, the crucial date is the last date of application or a specific date like 01-August. 

> [!WARNING]
> If your result is delayed even by one day past the crucial date, your selection will be cancelled during Document Verification (DV).`,
    tags: ['Eligibility', 'Final Year', 'Degree', 'SSC', 'IBPS']
  },
  {
    id: 'normalization-logic',
    category: 'Administrative',
    question: 'How does normalization work in multi-shift exams like Railway and SSC?',
    shortAnswer: 'Normalization is a mathematical formula that adjusts marks based on the relative difficulty level of different shifts to ensure fairness.',
    fullGuideMarkdown: `### 📊 The Normalization Engine (Standardization)

In multi-shift exams (RRB, SSC, UP Police), some shifts are harder than others. To fix this:

1.  **Equi-percentile Method**: Used by Banking/Railway. It ranks you relative to others in your specific shift.
2.  **Standard Deviation Formula**: Used by SSC. It calculates the average of the top 0.1% and the overall mean of the shift.
3.  **Outcome**: If your shift was hard, your marks will likely **increase**. If it was very easy, they might stay the same or slightly decrease.

*Selection Tip*: Focus on accuracy. High negative marking negatively impacts your normalized score in some algorithms.`,
    tags: ['Normalization', 'Marks', 'Result', 'SSC', 'RRB']
  },
  {
    id: 'live-photo-capture',
    category: 'Technical',
    question: 'The SSC website live photo capture is not working. What should I do?',
    shortAnswer: 'Ensure you are using the official "MySSC" app or a browser with camera permissions enabled. Use a white background and proper lighting.',
    fullGuideMarkdown: `### 📸 Live Photo Capture Troubleshooting

SSC and some other boards have moved to **Live Photo Capture** instead of uploading old photos.

1.  **Browser Permissions**: Click the 'lock' icon in the URL bar and ensure 'Camera' is set to Allow.
2.  **App Approach**: Use the official android app (if available) for better stability.
3.  **Composition**:
    - Background: Plain white or very light.
    - Eyes: Level with the camera.
    - Both ears should be visible.
    - No specs or caps allowed.

> [!CAUTION]
> Uploading a photo of a photo (re-scanning) will lead to immediate rejection.`,
    tags: ['Photo', 'Technical', 'Application', 'SSC']
  },
  {
    id: 'negative-marking-strategy',
    category: 'Strategy',
    question: 'How should I handle 1/3 or 1/4 negative marking?',
    shortAnswer: 'Never guess blindly. Use the "Elimination Method" and only attempt if you can eliminate at least two options.',
    fullGuideMarkdown: `### 🎯 Negative Marking Mastery

1.  **1/4 Marking (SSC)**: 4 wrong answers cost you 1 mark. Here, calculated risks are often worth it.
2.  **1/3 Marking (Railway/UPSC)**: 3 wrong answers cost you 1 mark. This is high-stakes. Accuracy is your primary weapon.
3.  **The 2-Option Rule**: If you can eliminate 2 out of 4 options, the probability of being right is 50%. Statistically, you should attempt such questions.

*Baba's Mantra*: "Savaal wahi chuo jo selection dilaye, na ki jo marks ghataye."`,
    tags: ['Strategy', 'Negative Marking', 'Exam']
  },
  {
    id: 'admit-card-not-downloading',
    category: 'Admit Card',
    question: 'My admit card is not downloading showing "Invalid Details". Why?',
    shortAnswer: 'Double check your Date of Birth format (usually DD/MM/YYYY) and ensure you are using the Registration Number, not the Roll Number.',
    fullGuideMarkdown: `### 📥 Admit Card Download Mission
    
1. **DOB Format**: Some portals use DDMMYYYY without slashes. Try both.
2. **Caps Lock**: Ensure your name matches exactly as per the 10th certificate.
3. **Server Load**: On day 1 of release, servers are jammed. Try after 11 PM.
4. **Registration ID**: Check your email/SMS for the original ID received during application.`,
    tags: ['Admit Card', 'Download', 'Technical']
  },
  {
    id: 'center-change-request',
    category: 'Admit Card',
    question: 'Can I change my exam center after the admit card is issued?',
    shortAnswer: 'No, agencies like SSC, UPSC, and IBPS explicitly state that center change requests will not be entertained under any circumstances.',
    fullGuideMarkdown: `### 📍 Exam Center Protocol
    
Once the admit card is generated, the center is locked.
- **Why?**: Seat allocation and security protocols are already finalized.
- **Tip**: Plan your travel at least 1 day before the exam if the center is in a different city.`,
    tags: ['Center', 'Admit Card', 'Administrative']
  },
  {
    id: 'id-proof-mismatch',
    category: 'Admit Card',
    question: 'My Aadhaar card name is slightly different from my admit card. Will I be allowed?',
    shortAnswer: 'You must carry an additional original ID (Voter ID, Passport, DL) that matches your admit card, or a Gazetted Officer certificate.',
    fullGuideMarkdown: `### 🆔 Identity Verification Shield
    
- **Name Mismatch**: If Aadhaar has a typo, carry 10th Marksheet + Another ID.
- **Photo Mismatch**: Carry 2 recent passport size photos (same as uploaded).
- **Pro Tip**: Use Aadhaar with full Date of Birth. Some older cards only have the Year.`,
    tags: ['ID Proof', 'Admit Card', 'Verification']
  },
  {
    id: 'reporting-time-delay',
    category: 'Admit Card',
    question: 'What if I reach 5 minutes late after the gate closing time?',
    shortAnswer: 'Strict rejection. Entry is absolutely prohibited after the gate closing time mentioned on the admit card.',
    fullGuideMarkdown: `### ⏱️ Zero Tolerance Entry Rule
    
Exam centers use biometric sync. Once the gate closes, the system locks.
- **Arrive Early**: Reach 60 minutes BEFORE reporting time.
- **Buffer**: Accounts for traffic, local transport, or locating the specific wing of the center.`,
    tags: ['Reporting Time', 'Admit Card', 'Rules']
  },
  {
    id: 'signature-mismatch-dv',
    category: 'Documentation',
    question: 'My signature on the application doesn\'t match my current one. Issue?',
    shortAnswer: 'It can lead to rejection. Try to maintain a consistent signature. During DV, you may have to provide an explanation or affidavit.',
    fullGuideMarkdown: `### ✍️ Signature Consistency Check
    
Signature mismatch is a common reason for suspecting impersonation.
- **Practice**: Keep a copy of your uploaded signature.
- **During Exam**: Sign exactly as you did on the form on the attendance sheet.`,
    tags: ['Signature', 'Documentation', 'DV']
  },
  {
    id: 'domicile-state-vs-central',
    category: 'Documentation',
    question: 'Do I need a Domicile Certificate for Central Government jobs?',
    shortAnswer: 'Usually only for Defense/Paramilitary (SSC GD) and State-level recruitments. For general SSC/Banking, it\'s not required.',
    fullGuideMarkdown: `### 🏠 Domicile Requirement Logic
    
- **Required For**: State quota seats, Border/Naxal area relaxations, and State Govt jobs.
- **Not Required**: SSC CGL, CHSL, IBPS, UPSC (unless claiming specific regional benefits).`,
    tags: ['Domicile', 'Documentation', 'Eligibility']
  },
  {
    id: 'result-waiting-list',
    category: 'Results',
    question: 'How long does a Waiting List/Reserve List remain valid?',
    shortAnswer: 'Usually 1 year from the date of the final result declaration. It is used if selected candidates do not join.',
    fullGuideMarkdown: `### ⏳ Waiting List Survival
    
- **UPSC**: Maintains a Reserve List cleared in stages.
- **SSC**: Generally does not have a waiting list (except for a few posts).
- **Banking**: Maintains a 10-15% waitlist valid for 1 year.`,
    tags: ['Waiting List', 'Results', 'Merit']
  },
  {
    id: 'marks-vs-cutoff',
    category: 'Results',
    question: 'My marks are equal to the cutoff but I am not selected. Why?',
    shortAnswer: 'In case of tie-breakers, older candidates or those with higher marks in specific subjects (as per tie-rule) are preferred.',
    fullGuideMarkdown: `### ⚖️ The Tie-Breaker Engine
    
If multiple candidates score same marks:
1. **Date of Birth**: Older candidate gets preference.
2. **Alphabetical Order**: Name (rarely used now).
3. **Subject-wise Marks**: Marks in Tier-II or specific sections.`,
    tags: ['Cutoff', 'Results', 'Selection']
  },
  {
    id: 'board-exam-rechecking',
    category: 'Board Exam',
    question: 'Is Rechecking different from Re-evaluation?',
    shortAnswer: 'Yes. Rechecking is just totaling marks again. Re-evaluation is a fresh checking of the entire answer sheet.',
    fullGuideMarkdown: `### 📝 Board Correction Protocol
    
- **Verification of Marks**: Checking if all answers were marked and total is correct.
- **Obtaining Photocopy**: You can see your checked sheet.
- **Re-evaluation**: Expert re-checks specific answers. Fees are usually per-subject.`,
    tags: ['Board Exam', 'Re-evaluation', 'Marks']
  },
  {
    id: 'compartment-exam-eligibility',
    category: 'Board Exam',
    question: 'How many subjects can I give Compartment for in 12th Board?',
    shortAnswer: 'In CBSE, you can appear for one subject. In many State Boards, up to two subjects are allowed.',
    fullGuideMarkdown: `### 🔄 Compartment/Supplementary Exam
    
Don't lose a year!
- **CBSE**: One subject allowed in July.
- **State Boards**: Usually June/July.
- **Pass Criteria**: You must pass the practical exam separately if applicable.`,
    tags: ['Board Exam', 'Compartment', 'Supply']
  },
  {
    id: 'grace-marks-policy',
    category: 'Board Exam',
    question: 'Does the board give grace marks to pass students?',
    shortAnswer: 'Yes, most boards have a "Moderation Policy" to give 2-5 grace marks if a student is failing by a small margin.',
    fullGuideMarkdown: `### 🎁 The Grace Mark System
    
- **Confidential**: The exact logic is rarely public.
- **Purpose**: To help students cross the 33% threshold if they are close.
- **Restriction**: Not applicable if the student has failed multiple subjects with large margins.`,
    tags: ['Board Exam', 'Grace Marks', 'Passing']
  },
  {
    id: 'interview-language-choice',
    category: 'General',
    question: 'Can I give my UPSC/State PSC interview in my regional language?',
    shortAnswer: 'Yes, you can choose any language mentioned in the 8th Schedule of the Constitution, provided you selected it during DAF.',
    fullGuideMarkdown: `### 🗣️ Interview Language Freedom
    
Language is not a barrier to your selection.
- **Translator**: A translator will be provided if you choose a regional language.
- **Confidence**: Focus on the quality of your answers rather than English fluency.`,
    tags: ['Interview', 'Language', 'UPSC']
  },
  {
    id: 'job-profile-transfer',
    category: 'General',
    question: 'Are Central Govt jobs transferable to home state?',
    shortAnswer: 'Yes, but usually after a "Lock-in period" of 3-5 years, depending on the department and vacancy in the home state.',
    fullGuideMarkdown: `### 🚉 Transfer & Posting Logic
    
- **All India Service (IAS/IPS)**: Allocated a cadre (state).
- **SSC CGL (Tax Assistant/ASO)**: Based on seniority and mutual transfer requests.
- **Banking**: Frequent transfers (every 3-4 years).`,
    tags: ['Transfer', 'Job Profile', 'Posting']
  },
  {
    id: 'salary-allowances-basic',
    category: 'General',
    question: 'What is the difference between Basic Pay and In-hand Salary?',
    shortAnswer: 'Basic Pay is the core salary. In-hand is Basic + DA + HRA + Allowances - Deductions (NPS, Tax).',
    fullGuideMarkdown: `### 💰 Salary Breakdown (7th Pay Commission)
    
- **HRA**: Varies by city (X, Y, Z category).
- **DA (Dearness Allowance)**: Updated twice a year based on inflation.
- **NPS**: 10% of Basic+DA is deducted for pension.`,
    tags: ['Salary', 'Pay Scale', 'General']
  },
  {
    id: 'vision-requirement-defense',
    category: 'Eligibility',
    question: 'Can I join the Police/Army if I wear glasses?',
    shortAnswer: 'For most "Combat" roles, 6/6 vision without glasses is required. For "Technical/Clerical" roles, glasses are often allowed.',
    fullGuideMarkdown: `### 👓 Vision Standards in Uniform
    
- **GD Constable/Army**: Usually 6/6 and 6/9 mandatory without correction.
- **SSC CPO (SI)**: Laser surgery (LASIK) is allowed but only under specific conditions (age, stability).
- **Clerical (SSC CHSL)**: Glasses permitted within limits.`,
    tags: ['Medical', 'Vision', 'Defense']
  },
  {
    id: 'criminal-case-effect',
    category: 'Eligibility',
    question: 'I had a minor police case in the past. Can I apply for Govt jobs?',
    shortAnswer: 'Yes, if you were acquitted. You MUST declare it. Concealing information leads to immediate dismissal.',
    fullGuideMarkdown: `### ⚖️ Character & Antecedent Verification
    
- **Declaration**: Always mention the FIR/Case in the attestation form.
- **Nature of Case**: "Moral Turpitude" cases (fraud, violence) are problematic. Minor disputes usually don't block entry if resolved.`,
    tags: ['Police Verification', 'Eligibility', 'Legal']
  },
  {
    id: 'photo-date-requirement',
    category: 'Documentation',
    question: 'Does my photo need to have the date of capture printed on it?',
    shortAnswer: 'Currently, SSC does NOT require a date on the photo. However, always check the latest specific notification.',
    fullGuideMarkdown: `### 🖼️ Photo Specification Guide
    
- **SSC**: No date needed. Live photo often required.
- **Banking**: Date not needed.
- **State PSC**: Some still require Date + Name printed at the bottom.`,
    tags: ['Photo', 'Documentation', 'Administrative']
  },
  {
    id: 'practical-marks-missing',
    category: 'Board Exam',
    question: 'My theory marks are good but practical marks are marked "Ab". What to do?',
    shortAnswer: 'Contact your school/college immediately. They must send the corrected award list to the board regional office.',
    fullGuideMarkdown: `### 🧪 Practical Marks Correction
    
"Ab" usually means Absent. 
- **Error**: Data entry error by the examiner or center.
- **Action**: Get a letter from your Principal and visit the Board Office with your attendance proof.`,
    tags: ['Board Exam', 'Practical', 'Error']
  },
  {
    id: 'best-of-five-rule',
    category: 'Board Exam',
    question: 'Does the board use "Best of Five" for percentage calculation?',
    shortAnswer: 'CBSE uses Best of Five for 10th. For 12th, it depends on the university/job you are applying to.',
    fullGuideMarkdown: `### 🔢 Percentage Calculation Logic
    
- **CBSE 10th**: 1 Language + 4 Electives.
- **State Boards**: Often all subjects are mandatory.
- **Job Applications**: Most govt jobs ask for "Aggregate" (Total marks of all subjects).`,
    tags: ['Board Exam', 'Percentage', 'CBSE']
  },
  {
    id: 'admit-card-photo-blur',
    category: 'Admit Card',
    question: 'The photo on my admit card is blurred. Will I be stopped?',
    shortAnswer: 'Likely yes. Carry two original photos and an ID proof. Reach early to talk to the Center Superintendent.',
    fullGuideMarkdown: `### 🌫️ Blurred Photo Protocol
    
Don't risk it.
1. **Attestation**: Get your admit card attested by a Gazetted Officer if the photo is unrecognizable.
2. **Additional ID**: Carry 2-3 different original IDs for multi-level verification.`,
    tags: ['Admit Card', 'Photo', 'Technical']
  },
  {
    id: 'scribe-eligibility-rules',
    category: 'Admit Card',
    question: 'Who is eligible for a Scribe/Compensatory time?',
    shortAnswer: 'PwD candidates with 40% or more disability or those with writing limitations. Proper medical certificate is mandatory.',
    fullGuideMarkdown: `### ♿ Scribe & Extra Time (Compensatory)
    
- **Extra Time**: 20 minutes per hour of exam.
- **Scribe**: You can bring your own or ask the board. Scribe must be one level lower in qualification than the exam level.`,
    tags: ['Admit Card', 'PwD', 'Scribe']
  },
  {
    id: 'objection-key-fee',
    category: 'Results',
    question: 'Is the fee for challenging the Answer Key refundable?',
    shortAnswer: 'Yes, if your objection is found valid and the answer key is actually changed.',
    fullGuideMarkdown: `### 🔑 Answer Key Challenge Logic
    
- **Fee**: Usually ₹100 per question.
- **Procedure**: Upload standard book references as proof.
- **Refund**: Refunded to the same account used for payment if the claim is correct.`,
    tags: ['Answer Key', 'Results', 'Challenge']
  },
  {
    id: 'merit-list-district-wise',
    category: 'Results',
    question: 'Will the merit list be state-wise or district-wise?',
    shortAnswer: 'State Govt jobs (Police/Teachers) are often district-wise. Central jobs are always State-wise or All India.',
    fullGuideMarkdown: `### 🗺️ Merit List Scope
    
- **District-wise**: Better chances if your district has many seats.
- **All India**: Very high cutoffs but more total seats.
- **Example**: SSC GD has state-wise cutoffs; SSC CGL has All India cutoffs.`,
    tags: ['Merit List', 'Results', 'Selection']
  },
  {
    id: 'digital-marksheet-validity',
    category: 'Documentation',
    question: 'Is a DigiLocker marksheet valid for Document Verification?',
    shortAnswer: 'Yes, as per IT Act 2000, DigiLocker documents are at par with original physical documents for most govt agencies.',
    fullGuideMarkdown: `### 📱 DigiLocker Verification
    
- **Accepted By**: SSC, UPSC, Railways, and most Banks.
- **Tip**: Always carry physical copies just in case, but legally, the "Issued" section documents in DigiLocker are valid.`,
    tags: ['DigiLocker', 'Documentation', 'DV']
  },
  {
    id: 'nps-vs-old-pension',
    category: 'General',
    question: 'Will I get the Old Pension Scheme (OPS) or NPS?',
    shortAnswer: 'All Central Govt employees joined after Jan 1, 2004, are under the National Pension System (NPS).',
    fullGuideMarkdown: `### 🏦 Retirement Benefits (NPS)
    
- **Contribution**: 10% (You) + 14% (Govt).
- **Investment**: Invested in Tier-1 equity/debt funds.
- **State Status**: Some states (HP, Rajasthan, Punjab) have announced return to OPS, but it is a developing legal area.`,
    tags: ['Pension', 'Job Profile', 'NPS']
  },
  {
    id: 'prelims-score-final-merit',
    category: 'Results',
    question: 'Are Prelims marks added to the final merit list?',
    shortAnswer: 'Usually NO. Prelims is "Qualifying" only. Final merit is based on Mains + Interview scores.',
    fullGuideMarkdown: `### 🏆 Merit Calculation Protocol
    
- **UPSC**: Prelims not added.
- **SSC CGL**: Tier-I is qualifying; Merit is on Tier-II only.
- **Banking**: Prelims not added.
- **Exception**: Some State PSCs might add them; always check the "Scheme of Exam".`,
    tags: ['Results', 'Merit', 'Selection']
  },
  {
    id: 'admit-card-black-white',
    category: 'Admit Card',
    question: 'Do I need a color printout of the admit card?',
    shortAnswer: 'Black and white is perfectly fine unless specifically mentioned otherwise (rarely). The content and photo must be clear.',
    fullGuideMarkdown: `### 📄 Admit Card Print Rules
    
- **Quantity**: Carry 2 copies.
- **Instructions**: Print the instruction page as well; some centers check it.
- **Back Side**: Do not print anything on the back of the admit card.`,
    tags: ['Admit Card', 'Print', 'General']
  },
  {
    id: 'name-change-marriage',
    category: 'Documentation',
    question: 'My name changed after marriage. How to apply for jobs?',
    shortAnswer: 'Apply using the name on your 10th marksheet. Carry a Marriage Certificate or Gazette Notification during DV.',
    fullGuideMarkdown: `### 💍 Name Change Protocol
    
- **Crucial Link**: 10th Marksheet is the "Base Document."
- **Proof**: If current ID (Aadhaar) has a new name, keep a notarized affidavit and your marriage certificate ready for verification.`,
    tags: ['Name Change', 'Documentation', 'Marriage']
  },
  {
    id: 'exam-day-dress-code',
    category: 'General',
    question: 'Is there a specific dress code for exams like NEET or SSC?',
    shortAnswer: 'Wear simple clothes without large buttons. Avoid jewellery and shoes with thick soles. Prefer slippers/sandals.',
    fullGuideMarkdown: `### 👕 Exam Hall Dress Code
    
- **SSC/Banking**: No specific code, but metal buttons/jewellery might be removed.
- **NEET**: Very strict. Half sleeves, no pockets, slippers only.
- **Tip**: Avoid wearing any "Smart" devices or complex clothing to save time during frisking.`,
    tags: ['Dress Code', 'General', 'Rules']
  },
  {
    id: 'invalid-attempt-upsc',
    category: 'General',
    question: 'Does appearing in one paper of UPSC Prelims count as an attempt?',
    shortAnswer: 'Yes. If you appear in even one paper, it is counted as a full attempt.',
    fullGuideMarkdown: `### 🔢 Attempt Counting Logic
    
- **UPSC**: One paper = One attempt.
- **SSC**: No limit on attempts (only age limit).
- **Banking**: Limited attempts for General category (often 4-6).`,
    tags: ['Attempts', 'General', 'UPSC']
  },
  {
    id: 'certificate-crucial-date',
    category: 'Documentation',
    question: 'What is the "Crucial Date" for educational certificates?',
    shortAnswer: 'It is usually the last date of online application or a date explicitly mentioned in the notification (e.g. 01-Jan-2026).',
    fullGuideMarkdown: `### 📅 The Crucial Date Anchor
    
Your degree/marksheet must have a "Result Date" before this day.
- **Backlog**: If you pass a backlog after this date, you are disqualified even if you have the degree now.`,
    tags: ['Crucial Date', 'Documentation', 'Eligibility']
  },
  {
    id: 'board-migration-certificate',
    category: 'Board Exam',
    question: 'When do I need a Migration Certificate?',
    shortAnswer: 'When you move from one Board to another (e.g., State Board to CBSE) or from Board to University.',
    fullGuideMarkdown: `### ✈️ Migration Document Mission
    
- **Issuance**: Issued along with the marksheet.
- **Use**: Essential for admission into a different university system.
- **Loss**: If lost, you must file an FIR and apply to the Board for a "Duplicate Migration."`,
    tags: ['Migration', 'Board Exam', 'Documentation']
  },
  {
    id: 'marksheet-lost-process',
    category: 'Board Exam',
    question: 'I lost my original 10th marksheet. How to get a duplicate?',
    shortAnswer: 'File an FIR, publish a small notice in a newspaper, and apply to the board office with the requisite fee.',
    fullGuideMarkdown: `### 📄 Duplicate Marksheet Protocol
    
Don't worry, you can get it back.
1. **FIR**: Compulsory to prevent misuse.
2. **Newspaper Notice**: "I, [Name], have lost my marksheet..."
3. **Application**: Fill the form on the board website or visit the Regional Office.`,
    tags: ['Board Exam', 'Duplicate', 'Loss']
  },
  {
    id: 'cce-pattern-cbse',
    category: 'Board Exam',
    question: 'What is the CCE pattern in CBSE?',
    shortAnswer: 'CCE (Continuous and Comprehensive Evaluation) was a system of school-based evaluation, but it has been mostly replaced by the Board Exam system again.',
    fullGuideMarkdown: `### 🏫 CBSE Evaluation History
    
- **CCE**: Focused on co-scholastic areas and grades.
- **Current**: 80 marks Theory + 20 marks Internal Assessment.`,
    tags: ['Board Exam', 'CBSE', 'CCE']
  },
  {
    id: 'nta-registration-error',
    category: 'Technical',
    question: 'I am getting "Session Expired" repeatedly on the NTA website. How to fix?',
    shortAnswer: 'Clear your browser cache, use Incognito mode, or try after 12 AM when server traffic is lowest.',
    fullGuideMarkdown: `### 💻 NTA Portal Troubleshooting
    
1. **Cache Flush**: Your browser might be holding onto old session cookies. Clear 'All Time' cache.
2. **Browser Choice**: NTA portals work best on the latest version of **Google Chrome** or **Microsoft Edge**.
3. **Incognito Mode**: Press \`Ctrl + Shift + N\` to open a clean session without extensions.
4. **Network**: Avoid using public Wi-Fi; a stable mobile hotspot is often more reliable.`,
    tags: ['NTA', 'Technical', 'Registration']
  },
  {
    id: 'payment-pending-issue',
    category: 'Technical',
    question: 'Money deducted but application status shows "Payment Pending". What to do?',
    shortAnswer: 'Wait for 48-72 hours. Do not pay again immediately. Check the "Double Verification of Payment" link if available.',
    fullGuideMarkdown: `### 💸 Payment Reconcilliation Protocol
    
- **Wait Period**: Most bank gateways take 24-48 hours to update the merchant (SSC/UPSC) status.
- **Double Verification**: Portals like SSC have a specific button for this. Click it after 24 hours.
- **Refund**: If the status doesn't update, the money is usually refunded to your source account automatically within 7 working days.
- **Action**: Only pay again if the deadline is in less than 24 hours.`,
    tags: ['Payment', 'Technical', 'Application']
  },
  {
    id: 'bank-po-vs-ssc-cgl',
    category: 'Career',
    question: 'Bank PO vs SSC CGL: Which career is better?',
    shortAnswer: 'Bank PO offers faster promotions and dynamic work; SSC CGL offers better work-life balance and social prestige.',
    fullGuideMarkdown: `### ⚖️ Career Comparison: Banking vs SSC
    
| Feature | Bank PO (SBI/IBPS) | SSC CGL (ASO/Inspector) |
| :--- | :--- | :--- |
| **Work Load** | High (Public dealing) | Moderate (Files/Field) |
| **Promotions** | Very Fast | Slow to Moderate |
| **Transfers** | Every 3 years | Every 5-8 years |
| **Social Status** | Professional | High Authority |
| **Salary** | Higher initially | Stable with Perks |

*Baba's Advice*: If you want speed, go for Bank. If you want stability, go for SSC.`,
    tags: ['Career', 'Comparison', 'SSC', 'Banking']
  },
  {
    id: 'medical-lasik-allowed',
    category: 'Eligibility',
    question: 'Is LASIK surgery allowed for CAPF (AC) or Delhi Police SI?',
    shortAnswer: 'Yes, but it must be performed after the age of 20 and should be stable for at least 6 months before the medical exam.',
    fullGuideMarkdown: `### 👁️ LASIK & Medical Standards
    
For **CAPF (Assistant Commandant)** and **SSC CPO**:
1. **Age**: Must be 20+ years at the time of surgery.
2. **Stability**: Minimum 6 months post-op period required.
3. **Pre-op Refraction**: Should not have been more than 6D (for some posts).
4. **Outcome**: Distant vision must be 6/6 and 6/9 after surgery.`,
    tags: ['Medical', 'LASIK', 'Eligibility', 'Defense']
  },
  {
    id: 'police-verification-process',
    category: 'Administrative',
    question: 'What happens during Police Verification after selection?',
    shortAnswer: 'A local police officer visits your address to verify your character and check if any criminal cases are pending against you.',
    fullGuideMarkdown: `### 👮 Police Verification (Character)
    
- **Local Visit**: They will check with your neighbors and verify your permanent address.
- **Documents**: Keep your 10th marksheet, ID proof, and two character certificates from Gazetted Officers ready.
- **Truthfulness**: Any discrepancy between your application declaration and police report can lead to termination.`,
    tags: ['Police Verification', 'Administrative', 'Selection']
  },
  {
    id: 'working-aspirant-routine',
    category: 'Strategy',
    question: 'How to prepare for UPSC/SSC while doing a 9-to-5 job?',
    shortAnswer: 'Utilize early mornings (5-8 AM) and late nights. Use commute time for current affairs and weekend for mock tests.',
    fullGuideMarkdown: `### 💼 The Working Warrior Routine
    
1. **The 3-Hour Rule**: Dedicate 3 hours of high-intensity study before or after work.
2. **Micro-Learning**: Use apps to read news during lunch breaks or transit.
3. **Weekend Overdrive**: Treat Saturday/Sunday as full-time study days (8-10 hours).
4. **Consistency > Intensity**: 3 hours daily for a year is better than 10 hours on Sundays only.`,
    tags: ['Strategy', 'Routine', 'Job Holder']
  },
  {
    id: 'age-relaxation-central-govt',
    category: 'Eligibility',
    question: 'Do Central Govt employees get extra age relaxation?',
    shortAnswer: 'Yes, usually up to 5 years relaxation is provided for those who have rendered at least 3 years of continuous service.',
    fullGuideMarkdown: `### ⏳ Departmental Age Relaxation
    
- **Eligibility**: Minimum 3 years of continuous service in Central Govt departments.
- **Benefit**: Can apply for Group C and some Group B posts up to age 35 (General) or 40 (SC/ST).
- **Certificate**: You must produce a 'No Objection Certificate' (NOC) and Service Certificate from your HOD.`,
    tags: ['Age Relaxation', 'Eligibility', 'Govt Employee']
  },
  {
    id: 'interview-fear-tips',
    category: 'Motivation',
    question: 'I am scared of the interview board. How to build confidence?',
    shortAnswer: 'Practice mock interviews, record your answers to check body language, and remember: the board wants to select you, not reject you.',
    fullGuideMarkdown: `### 🎤 Interview Confidence Blueprint
    
1. **Mock Drills**: Sit in front of a mirror or friends and answer basic questions about your HOBBIES and STATE.
2. **Body Language**: Maintain eye contact, sit straight, and keep a subtle smile.
3. **Honesty**: If you don't know an answer, say "I am sorry sir/ma'am, I don't know, but I will read about it." 
4. **Mindset**: Treat it as a conversation between two professionals, not an interrogation.`,
    tags: ['Interview', 'Motivation', 'Confidence']
  }
];
