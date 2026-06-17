export interface ZoneDetail {
  zoneName: string;
  total: number;
  categoryTable: string; // Markdown table
}

export interface JobTier {
  type: 'Central' | 'State' | 'PSU' | 'District' | 'Local Body';
  stateUT?: string;
  district?: string;
  scope?: string;
}

export interface EducationRequirement {
  degree: string;
  stream?: string;
  percentage?: string;
  other?: string;
}

export interface AgeLimit {
  min: number;
  max: number;
  asOn: string;
}

export interface Eligibility {
  nationality?: string;
  domicileRequired: boolean;
  domicileDetails?: string;
  localLanguageRequired: boolean;
  localLanguageDetails?: string;
  education: EducationRequirement[];
  ageLimit: AgeLimit;
  experience?: string;
  academic?: string; // Legacy support
  ageRelaxation?: string;
  qualification?: string[]; // For quick display in cards
}

export interface Financials {
  payScale: string;
  baseSalaryNumeric?: number;
  gradePay?: string;
  paymentMethod: string;
}

export interface DocumentChecklist {
  identity: string[];
  education: string[];
  category: string[];
  local: string[];
  experience: string[];
  digital: string[];
  offlineSpecific?: string[];
}

export interface JobResource {
  label: string;
  url: string;
}

export interface ImportantLink {
  label: string;
  url: string;
  type: string; // From JobForm: Direct Link, Official Website, Video Guide, Syllabus
  iconType?: 'website' | 'apply' | 'notif' | 'result' | 'syllabus' | 'login' | 'other';
}

export interface AdmitCard {
  id: string;
  title: string;
  status: 'Active' | 'Coming Soon' | 'Delayed' | 'Link Active' | 'Released' | 'Pending';
  releaseDate?: string;
  instructions?: string;
  examDate: string;
  examShift: string;
  loginRequired?: string;
  downloadLink: string;
  loginCredentialsAdvice?: string;
  forgotLoginSteps?: string;
  examDayChecklist?: {
    documents?: string;
    prohibited?: string;
    reportingTime?: string;
  };
  helpDesk: { phone: string; email: string };
  createdAt: number;
}

export interface BoardResultModule {
  boardName: string;
  class: string; // 10th, 12th, etc.
  year: string;
  resultUrl: string;
  toppersTable: string; // Markdown
  smsFormat: string;
  digilockerInfo: string;
  statistics: string;
  verificationLink?: string;
  declarationDate?: string;
  resultLink?: string;
  marksheetLink?: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface ExamDayInstructions {
  mandatoryDocuments: string[];
  prohibitedItems: string[];
  specialInstructions?: string;
}

// --- ADVANCED TAXONOMY MODULES ---

export interface PhysicalStandards {
  heightMale?: string;
  heightFemale?: string;
  chestMale?: string;
  chestFemale?: string;
  runningMale?: string;
  runningFemale?: string;
  longJumpMale?: string;
  longJumpFemale?: string;
  highJumpMale?: string;
  highJumpFemale?: string;
  customTable?: string; // Markdown for additional/unusual requirements
}

export interface SkillRequirements {
  typingSpeedEnglish?: string;
  typingSpeedHindi?: string;
  computerProficiency?: string; // e.g. "CCC Certificate Required"
  tradeTest?: string; // For ITI/Diploma — e.g., "Electrician practical test"
  shorthandSpeed?: string; // For Stenographer posts
  otherSkills?: string;
}

export interface LocalCompliance {
  employmentExchangeRequired?: boolean;
  characterCertificateRequired?: boolean;
  experienceBonus?: string; 
  casteCertificateCutoffDate?: string; 
  domicileBond?: string; 
  localLanguageRequired?: string; 
}

export interface VacancyModule {
  postName: string;
  totalSeats: number;
  categoryBreakup: { [key: string]: number };
}

export type ServiceBucket =
  | 'Defense'      // Army, Navy, Air Force, BSF, CRPF, CISF
  | 'Police'       // State Police, Jail Warder, Fireman
  | 'Teaching'     // PRT, TGT, PGT, Assistant Professor, Guest Teacher
  | 'Healthcare'   // Doctor, Staff Nurse, ANM, Pharmacist, Lab Tech
  | 'Banking'      // IBPS, SBI, LIC, RBI
  | 'Engineering'  // JE, AE, ITI Apprentice, Technician
  | 'Administrative' // UPSC, State PSC, SSC, Clerk, Steno
  | 'Agriculture'  // Gram Sevak, Agriculture Officer, Horticulture
  | 'Judiciary'    // Judge, Court Clerk, Peon, Stenographer
  | 'Education'    // Board Results, Entrance Exams
  | 'Forest'       // Forest Guard, Ranger, Wildlife
  | 'Railway'      // RRB, RPF, Station Master, Loco Pilot
  | 'Transport'    // Driver, Conductor, RTO Inspector
  | 'Central Government' // Generic
  | 'State Government'   // Generic
  | 'Other';

export interface YearlyTrend {
  year: number;
  applied: number;
  appeared: number;
  qualified_pre?: number;
  qualified_mains?: number;
  final_selection: number;
}

export interface CategoryCutoff {
  category: string;
  prelims?: number;
  mains?: number;
  final?: number;
}

export interface YearlyIntelligence {
  year: number;
  stats: YearlyTrend;
  cutoffs: CategoryCutoff[];
  officialSourceUrl?: string;
}

export interface IntelligenceVault {
  examId: string;
  lastUpdated: number;
  history: YearlyIntelligence[];
  targetCushionPercentage: number; // e.g. 10 for +10% 
  importantLinks?: ImportantLink[];
  expertAnalysis: {
    competitionDifficulty: 'High' | 'Moderate' | 'Low';
    successStrategy: string;
    criticalWarning?: string;
  };
}

export interface GlobalIntelligence {
  examSlug: string; 
  officialTitle: string;
  lastUpdated: number;
  history: YearlyIntelligence[];
  importantLinks?: ImportantLink[];
  expertTemplate: {
    competitionDifficulty: 'High' | 'Moderate' | 'Low';
    successStrategy: string;
    criticalWarning?: string;
  };
}

export interface EngagementBox {
  title: string;
  value: string;
  subValue?: string;
  icon?: string;
  color?: 'blue' | 'green' | 'red' | 'purple' | 'orange' | 'cyan';
  actionUrl?: string;
}

export interface MissionFactItem {
  label: string;
  value: string | number;
  subtext?: string;
  icon?: string;
  status?: 'success' | 'warning' | 'info' | 'danger' | 'neutral';
}

export interface Job {
  id: string;
  type: 'Job' | 'AdmitCard' | 'Result' | 'BoardResult';
  title: string;
  slug?: string;
  imageUrl?: string;
  metaDescription?: string;
  tags?: string[];
  
  // --- CORE IDENTITY ---
  jobTier: JobTier;
  department: string;
  organization: string; // Master Org name
  notificationNo: string;
  employmentType: 'Permanent' | 'Contractual' | 'Ad-hoc' | 'Daily Wage' | 'Academic' | 'Entrance';
  serviceBucket: ServiceBucket;
  category?: string; // Legacy/MissionPulse support
  status: 'New' | 'Active' | 'Admit Card' | 'Result' | 'Closed' | 'Coming Soon' | 'Delayed';

  // --- VACANCY INTELLIGENCE ---
  vacancyMatrix: {
    totalPosts: number;
    summaryTable: string; // Markdown Table
    areaBreakup?: 'Local' | 'National' | 'Mixed';
    zoneDetails?: ZoneDetail[];
    horizontalReservation?: string;
    districtAllotment?: string;
  };
  
  // --- ELIGIBILITY ---
  eligibility: Eligibility;
  
  // --- SECTOR-SPECIFIC MODULES ---
  physicalStandards?: PhysicalStandards;
  skillRequirements?: SkillRequirements;
  localCompliance?: LocalCompliance;
  moduleVacancies?: VacancyModule[];
  location?: string;
  advtNo?: string;
  socialImagePrompt?: string; // For Instagram/Facebook/WhatsApp visuals

  // --- FINANCIALS ---
  financials: Financials;
  applicationFeeTable: string; // Markdown
  
  // --- SELECTION ENGINE ---
  selectionProcess: {
    selectionType?: 'Exam' | 'Merit' | 'Walk-in';
    mode: string;
    examPatternTable?: string; // Markdown
    topicWiseSyllabus?: string;
    meritCalculation?: string;
    selectionMatrix?: string; 
    steps?: Array<{ title: string; details: string; weightage?: string }>;
  };
  helpDesk?: { phone: string; email: string; techInstructions?: string };
  admitCard?: AdmitCard; // Legacy alias for admitCardModule
  admitCardModule?: AdmitCard;

  // --- KEY DATES ---
  moduleDates: {
    notificationDate: string;
    applicationStart: string;
    applicationEnd: string;
    feeDeadline?: string;
    correctionWindow?: string;
    feePaymentEnd?: string;
    examDate?: string;
    examShift?: string;
  };

  // --- TARGET INTELLIGENCE (B.I.) ---
  intelligenceVault?: IntelligenceVault;
  importantLinks?: ImportantLink[];
  missionIntelligence?: MissionFactItem[];


  // --- ENGAGEMENT MODULES ---
  engagementBoxes?: EngagementBox[];
  expertAnalysis?: {
    positionZeroSummary?: string;
    successionStrategy?: string;
    trustScore?: number;
  };
  expertOpinion?: string;
  strategicConclusion?: string;
  selectionEngine?: {
    steps: Array<{ name: string }>;
  };
  vacancyGrid?: {
    totalSeats: string | number;
  };
  salary?: {
    short: string;
  };

  // --- APPLICATION METHOD ---
  applyDetails: {
    isOffline: boolean;
    mode: 'Online' | 'Offline' | 'Speed Post';
    recipientName?: string;
    offlineAddress?: string;
    demandDraftDetails?: string;
    documentChecklist?: DocumentChecklist;
    applyUrl?: string;
    howToApplySteps?: string;
    howToApply?: string; // Alias for steps
    address?: string; // Legacy/Offline specific
    ddFavorOf?: string; // Legacy/Offline specific
    payableAt?: string; // Legacy/Offline specific
  };

  // --- JOB LIFECYCLE TRACKER ---
  jobLifecycle: {
    status: 'New' | 'Active' | 'Admit Card' | 'Result' | 'Closed' | 'Result Out' | 'Expected Soon' | 'Coming Soon' | 'Delayed';
    admitCardLink?: string;
    answerKeyLink?: string;
    resultLink?: string;
    previousCutOffTable?: string;
    postingDate: number;
  };
  
  // --- RESOURCES ---
  resources: {
    notificationUrl?: string;
    officialWebsite?: string;
    syllabusUrl?: string;
    prevYearPapersUrl?: string;
    mockTestUrl?: string;
    certificateFormats?: JobResource[];
    postalAddressLabel?: string;
  };

  // --- RESULT MODULE ---
  resultModule?: {
    status: 'Declared' | 'Awaited' | 'Cancelled' | 'Released' | 'Coming Soon' | 'Delayed';
    meritListPdfUrl?: string;
    scorecardLink?: string;
    rejectedListUrl?: string;
    cutOffTable: string;
    cutoffDetails?: string; // From JobForm
    resultLink?: string;    // From JobForm
    troubleshooting: string;
    nextSteps: {
      stagePassed: string;
      nextStepDate: string;
      documentsToPrepare: string;
      actionRequired: string;
    };
  };

  // --- BOARD RESULT MODULE ---
  boardResultModule?: BoardResultModule;
  boardExamModule?: {
    boardName: string;
    classLevel: string;
    examStats: string;
  };

  // --- EXPERT & EDITORIAL ---
  expertModules?: {
    expertOpinion?: string;
    analyticalReview?: string;
  };
  examDayInstructions?: ExamDayInstructions;
  faqs?: Faq[];
  conclusion?: string;
  
  editorialContent?: string;
  preparationAdvice?: string;
  crucialNotes?: string;

  // --- SEO & GEO MODULES ---
  seoKeywords?: string[];
  lsiKeywords?: string[];
  quickSummary?: string; // Direct Answer for Position Zero
  aiSearchTips?: string[]; // Tips for Perplexity, Gemini, ChatGPT
  seoTitle?: string;     // Optimized SEO Title
  seoH1?: string;        // Optimized H1 tag
  schemaMarkup?: any;    // JSON-LD stored by Technical Wizard
  
  sourceCitation?: { author?: string; url?: string }; 
  auditStatus?: {
    isVerified: boolean;
    verifiedBy: string;
    lastAuditDate: number;
    trustScore?: number;
  };

  // --- SEO & NAVIGATION ---
  breadcrumbPath?: string[];
  content: string;
  createdAt: any;
  updatedAt?: any;
  deadline: number;

  socialIntelligence?: {
    whatsapp: string;
    telegram: string;
    facebook: string;
    instagram: string;
    twitter?: string; // Added for completeness
    linkedin?: string;
    imagePrompt: string;
    videoScript?: string;
    trendingHashtags?: string[];
    attachmentUrl?: string; // Local URL or media ID
  };
  seo?: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
  };
  seoBlog?: {
    seoTitle: string;
    metaDescription: string;
    primaryKeywords: string[];
    blogArticle: string;
    targetPosition?: string;
    estimatedRankDifficulty?: string;
  };
  expertCitationSnippet?: string;
  
  // --- LEGACY/PHASE SUPPORT ---
  moduleApplication?: any;
  moduleFactsheet?: any;
  applicationMethod?: any;
  image?: string;
}

export interface Doubt {
  id: string;
  category: 'Administrative' | 'Eligibility' | 'Documentation' | 'Motivation' | 'Strategy' | 'Educational' | 'Career' | 'Technical' | 'Admit Card' | 'Results' | 'Board Exam' | 'General';
  question: string;
  shortAnswer: string;
  fullGuideMarkdown: string;
  tags: string[];
  isUrgent?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
}

export interface PageContext {
  type: 'job' | 'admit-card' | 'result' | 'board' | 'home';
  id?: string;
  title?: string;
  category?: string;
  metadata?: any;
}

