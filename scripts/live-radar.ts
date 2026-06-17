import fs from 'fs';
import path from 'path';
import * as cheerio from 'cheerio';

// Radar Targets
// Radar Targets - Official Sources & Competitors
const TARGETS = [
  // Official Central Portals
  { name: 'SSC', url: 'https://ssc.gov.in/', base: 'https://ssc.gov.in/', state: 'Central' },
  { name: 'UPSC', url: 'https://www.upsc.gov.in/whatsnew/all', base: 'https://www.upsc.gov.in/', state: 'Central' },
  { name: 'IBPS', url: 'https://www.ibps.in/', base: 'https://www.ibps.in/', state: 'Central' },
  { name: 'RRB-CDG', url: 'https://www.rrbcdg.gov.in/', base: 'https://www.rrbcdg.gov.in/', state: 'Central' },
  { name: 'India Post', url: 'https://indiapostgdsonline.gov.in/', base: 'https://indiapostgdsonline.gov.in/', state: 'Central' },
  
  { name: 'MPSC (Maharashtra)', url: 'https://mpsc.gov.in/', base: 'https://mpsc.gov.in/', state: 'Maharashtra' },
  { name: 'MajhiNaukri (Maharashtra)', url: 'https://www.majinaukri.in/', base: 'https://www.majinaukri.in/', state: 'Maharashtra' },
  { name: 'Mahaswayam (Maharashtra)', url: 'https://mahaswayam.gov.in/', base: 'https://mahaswayam.gov.in/', state: 'Maharashtra' },
  { name: 'GPSC (Gujarat)', url: 'https://gpsc.gujarat.gov.in/', base: 'https://gpsc.gujarat.gov.in/', state: 'Gujarat' },
  { name: 'MaruGujarat (Gujarat)', url: 'https://www.marugujarat.in/', base: 'https://www.marugujarat.in/', state: 'Gujarat' },
  { name: 'GSSSB (Gujarat)', url: 'https://gsssb.gujarat.gov.in/', base: 'https://gsssb.gujarat.gov.in/', state: 'Gujarat' },
  { name: 'KPSC (Karnataka)', url: 'https://kpsc.kar.nic.in/', base: 'https://kpsc.kar.nic.in/', state: 'Karnataka' },
  { name: 'KEA (Karnataka)', url: 'https://kea.kar.nic.in/', base: 'https://kea.kar.nic.in/', state: 'Karnataka' },
  { name: 'TNPSC (Tamil Nadu)', url: 'https://www.tnpsc.gov.in/', base: 'https://www.tnpsc.gov.in/', state: 'Tamil Nadu' },
  { name: 'TNUSRB (Tamil Nadu)', url: 'https://www.tnusrb.tn.gov.in/', base: 'https://www.tnusrb.tn.gov.in/', state: 'Tamil Nadu' },
  { name: 'WBPSC (West Bengal)', url: 'https://wbpsc.gov.in/', base: 'https://wbpsc.gov.in/', state: 'West Bengal' },
  { name: 'WBP (West Bengal Police)', url: 'https://wbpolice.gov.in/', base: 'https://wbpolice.gov.in/', state: 'West Bengal' },
  { name: 'BPSC (Bihar)', url: 'https://www.bpsc.bih.nic.in/', base: 'https://www.bpsc.bih.nic.in/', state: 'Bihar' },
  { name: 'CSBC (Bihar Police)', url: 'https://csbc.bih.nic.in/', base: 'https://csbc.bih.nic.in/', state: 'Bihar' },
  { name: 'UPPSC (Uttar Pradesh)', url: 'https://uppsc.up.nic.in/', base: 'https://uppsc.up.nic.in/', state: 'Uttar Pradesh' },
  { name: 'UPSSSC (Uttar Pradesh)', url: 'https://upsssc.gov.in/', base: 'https://upsssc.gov.in/', state: 'Uttar Pradesh' },
  { name: 'UPPBPB (UP Police)', url: 'https://uppbpb.gov.in/', base: 'https://uppbpb.gov.in/', state: 'Uttar Pradesh' },
  { name: 'MPPSC (Madhya Pradesh)', url: 'https://mppsc.mp.gov.in/', base: 'https://mppsc.mp.gov.in/', state: 'Madhya Pradesh' },
  { name: 'MPESB (Madhya Pradesh)', url: 'https://esb.mp.gov.in/', base: 'https://esb.mp.gov.in/', state: 'Madhya Pradesh' },
  { name: 'APPSC (Andhra Pradesh)', url: 'https://psc.ap.gov.in/', base: 'https://psc.ap.gov.in/', state: 'Andhra Pradesh' },
  { name: 'TSPSC (Telangana)', url: 'https://www.tspsc.gov.in/', base: 'https://www.tspsc.gov.in/', state: 'Telangana' },
  { name: 'OPSC (Odisha)', url: 'https://www.opsc.gov.in/', base: 'https://www.opsc.gov.in/', state: 'Odisha' },
  { name: 'KeralaPSC (Kerala)', url: 'https://www.keralapsc.gov.in/', base: 'https://www.keralapsc.gov.in/', state: 'Kerala' },
  { name: 'JPSC (Jharkhand)', url: 'https://www.jpsc.gov.in/', base: 'https://www.jpsc.gov.in/', state: 'Jharkhand' },
  { name: 'APSC (Assam)', url: 'https://apsc.nic.in/', base: 'https://apsc.nic.in/', state: 'Assam' },
  { name: 'PPSC (Punjab)', url: 'https://ppsc.gov.in/', base: 'https://ppsc.gov.in/', state: 'Punjab' },
  { name: 'HPSC (Haryana)', url: 'https://hpsc.gov.in/', base: 'https://hpsc.gov.in/', state: 'Haryana' },
  { name: 'HSSC (Haryana)', url: 'https://hssc.gov.in/', base: 'https://hssc.gov.in/', state: 'Haryana' },
  { name: 'CGPSC (Chhattisgarh)', url: 'https://psc.cg.gov.in/', base: 'https://psc.cg.gov.in/', state: 'Chhattisgarh' },
  { name: 'UKPSC (Uttarakhand)', url: 'https://psc.uk.gov.in/', base: 'https://psc.uk.gov.in/', state: 'Uttarakhand' },
  { name: 'HPPSC (Himachal)', url: 'https://hppsc.hp.gov.in/', base: 'https://hppsc.hp.gov.in/', state: 'Himachal Pradesh' },
  { name: 'GoaPSC (Goa)', url: 'https://gpsc.goa.gov.in/', base: 'https://gpsc.goa.gov.in/', state: 'Goa' },
  { name: 'MPSC (Manipur)', url: 'https://mpscmanipur.gov.in/', base: 'https://mpscmanipur.gov.in/', state: 'Manipur' },
  { name: 'MPSC (Meghalaya)', url: 'https://mpsc.nic.in/', base: 'https://mpsc.nic.in/', state: 'Meghalaya' },
  { name: 'MPSC (Mizoram)', url: 'https://mpsc.mizoram.gov.in/', base: 'https://mpsc.mizoram.gov.in/', state: 'Mizoram' },
  { name: 'NPSC (Nagaland)', url: 'https://npsc.nagaland.gov.in/', base: 'https://npsc.nagaland.gov.in/', state: 'Nagaland' },
  { name: 'SPSC (Sikkim)', url: 'https://spsc.sikkim.gov.in/', base: 'https://spsc.sikkim.gov.in/', state: 'Sikkim' },
  { name: 'TPSC (Tripura)', url: 'https://tpsc.tripura.gov.in/', base: 'https://tpsc.tripura.gov.in/', state: 'Tripura' },
  { name: 'APPSC (Arunachal)', url: 'https://appsc.gov.in/', base: 'https://appsc.gov.in/', state: 'Arunachal Pradesh' },
  { name: 'DSSSB (Delhi)', url: 'https://dsssb.delhi.gov.in/', base: 'https://dsssb.delhi.gov.in/', state: 'Delhi' },
  { name: 'JKSSB (J&K)', url: 'https://jkssb.nic.in/', base: 'https://jkssb.nic.in/', state: 'Jammu & Kashmir' },
  { name: 'Puducherry Recruitment', url: 'https://recruitment.py.gov.in/', base: 'https://recruitment.py.gov.in/', state: 'Puducherry' },
  { name: 'Arunachal APSSB', url: 'https://apssb.nic.in/', base: 'https://apssb.nic.in/', state: 'Arunachal Pradesh' },
  { name: 'HPSSC (Himachal)', url: 'https://hpssb.hp.gov.in/', base: 'https://hpssb.hp.gov.in/', state: 'Himachal Pradesh' },

  // Major Competitors (Aggregators)
  { name: 'SarkariResult', url: 'https://www.sarkariresult.com/', base: 'https://www.sarkariresult.com/', state: 'National' },
  { name: 'FreeJobAlert', url: 'https://www.freejobalert.com/', base: 'https://www.freejobalert.com/', state: 'National' },
  { name: 'IndGovtJobs', url: 'https://www.indgovtjobs.in/', base: 'https://www.indgovtjobs.in/', state: 'National' },
  { name: 'Jagran Josh', url: 'https://www.jagranjosh.com/government-jobs', base: 'https://www.jagranjosh.com/', state: 'National' },
  { name: 'SarkariJobFind', url: 'https://www.sarkarijobfind.com/', base: 'https://www.sarkarijobfind.com/', state: 'National' },
  { name: 'FastJobSearchers', url: 'https://www.fastjobsearchers.com/', base: 'https://www.fastjobsearchers.com/', state: 'National' },
  { name: 'RajGovtJob', url: 'https://www.rajgovtjob.com/', base: 'https://www.rajgovtjob.com/', state: 'National' }
];

const OUTPUT_PATH = path.join(process.cwd(), 'public', 'vault', 'scraped_notices.json');

async function scrapeTarget(target: typeof TARGETS[0]) {
  console.log(`[RADAR] Scanning ${target.name}...`);
  try {
    const response = await fetch(target.url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });

    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
    const html = await response.text();
    const $ = cheerio.load(html);

    const notices: any[] = [];
    
    // Enhanced Regex Patterns for comprehensive coverage
    const regexAdmitCard = /(admit card|call letter|hall ticket|admission ticket|exam city|city intimation|download card)/i;
    const regexResult = /(result|merit list|selection list|marks|scorecard|cut-off|cutoff|provisionally qualified|shortlisted)/i;
    const regexAnswerKey = /(answer key|response sheet|revised key|objection link|key challenge)/i;
    const regexNotification = /(notification|advertisement|detailed advt|vacancy|recruitment|opening|apply online)/i;
    const regexBoardExam = /(board exam|date sheet|time table|practical|theory|secondary|senior secondary|matric|intermediate|hsc|ssc board|class 10|class 12|exam schedule|passing marks)/i;

    // Extraction Regex
    const regexVacancy = /(\d+)\s*(vacanc|post|opening|position)/i;
    const regexEducation = /(10th|12th|graduate|degree|diploma|b\.tech|m\.tech|iti|b\.ed|m\.ed|phd|matric|intermediate)/i;

    $('a').each((_, el) => {
      const title = $(el).text().trim().replace(/\s+/g, ' ');
      let href = $(el).attr('href');

      if (!title || !href || href.startsWith('#') || href.startsWith('javascript')) return;
      if (title.length < 10) return; // Filter out nav links

      // Categorization Logic
      let stage: any = 'Update';
      if (regexAdmitCard.test(title)) stage = 'Admit Card';
      else if (regexResult.test(title)) stage = 'Result';
      else if (regexAnswerKey.test(title)) stage = 'Answer Key';
      else if (regexNotification.test(title)) stage = 'Notification';
      else if (regexBoardExam.test(title)) stage = 'Board Exam';

      // Metadata Extraction
      // Metadata Extraction
      const vacancyMatch = title.match(/(\d+)\s*(?:vacanc|post|opening|position|seat)/i);
      let vacancies = 0;
      if (vacancyMatch) {
        const v = parseInt(vacancyMatch[1]);
        if (!(v >= 2000 && v <= 2030)) { // Skip years
          vacancies = v;
        }
      }
      
      const eduMatch = title.match(regexEducation);
      const education = eduMatch ? eduMatch[0].toUpperCase() : 'General';

      // Advanced Date Extraction (Title + URL Path)
      const dateRegex = /(\d{1,2}(?:st|nd|rd|th)?\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*|(?:\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}))/i;
      const urlDateRegex = /\/(\d{4})\/(\d{1,2})\/(\d{1,2})\//; // e.g. /2024/05/22/
      
      let sourceDate = 'TBD';
      const titleDateMatch = title.match(dateRegex);
      const urlDateMatch = href.match(urlDateRegex);

      if (titleDateMatch) {
        sourceDate = titleDateMatch[1];
      } else if (urlDateMatch) {
        sourceDate = `${urlDateMatch[3]}/${urlDateMatch[2]}/${urlDateMatch[1]}`;
      }
      
      const examDate = sourceDate; // Use extracted date as a baseline

      const isPdf = href.toLowerCase().endsWith('.pdf');
      const isOfficialDoc = isPdf || title.toLowerCase().includes('notification') || title.toLowerCase().includes('advt');

      const notice = {
        id: Buffer.from(href).toString('base64').substring(0, 10),
        title,
        url: href.startsWith('http') ? href : new URL(href, target.base).href,
        stage,
        vacancies,
        education,
        examDate,
        state: target.state,
        isOfficialPdf: isPdf,
        status: 'Pending Review',
        source: target.name,
        timestamp: new Date().toISOString()
      };
      notices.push(notice);
    });

    console.log(`[RADAR] Found ${notices.length} notices on ${target.name}`);
    return notices;
  } catch (error: any) {
    console.error(`[RADAR] Failure on ${target.name}: ${error.message}`);
    return [];
  }
}

async function main() {
  let allNotices: any[] = [];
  try {
    // Create directory if missing
    const dir = path.dirname(OUTPUT_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    // Global deduplication across all sources
    const existingData: any[] = fs.existsSync(OUTPUT_PATH) ? JSON.parse(fs.readFileSync(OUTPUT_PATH, 'utf8')) : [];
    
    const allNewNotices: any[] = [];
    for (const target of TARGETS) {
      const newNotices = await scrapeTarget(target);
      allNewNotices.push(...newNotices);
    }

    // Advanced Aggressive Deduplication: Word-overlap across all sources
    const finalNotices: any[] = [...existingData];
    
    function getWords(str: string) {
      return new Set(str.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(w => w.length > 2));
    }

    function isDuplicate(title1: string, title2: string) {
      const words1 = getWords(title1);
      const words2 = getWords(title2);
      if (words1.size === 0 || words2.size === 0) return false;

      const intersection = new Set([...words1].filter(w => words2.has(w)));
      const similarity = intersection.size / Math.max(words1.size, words2.size);
      return similarity > 0.85; // 85% word overlap threshold
    }

    allNewNotices.forEach(newNotice => {
      const exists = finalNotices.some(existing => isDuplicate(newNotice.title, existing.title));
      if (!exists) {
        finalNotices.push(newNotice);
      }
    });

    const finalArray = finalNotices
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, 5000); 

    fs.writeFileSync(OUTPUT_PATH, JSON.stringify(finalArray, null, 2));
    console.log(`[RADAR] Successfully saved ${finalArray.length} unique notices to ${OUTPUT_PATH} (Aggressive Dedupe Active)`);
  } catch (error) {
    console.error('[RADAR] Critical Failure:', error);
  }
}

main();
