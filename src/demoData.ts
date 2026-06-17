import { Job } from './types';

const now = new Date();
const postingDate = now.getTime();
const deadlineDate = now.getTime() + 86400000 * 30;

export const DEMO_JOBS: Job[] = [
  // 1. JSSC INTER-LEVEL 2026
  {
    id: 'jssc-inter-2026',
    type: 'Job',
    title: 'Inter-Level Computer Knowledge & Type Post Recruitment (JISCE), 2026',
    department: 'Jharkhand Staff Selection Commission (JSSC)',
    organization: 'Jharkhand Govt',
    slug: 'jssc-inter-level-recruitment-2026',
    notificationNo: '08/2026',
    employmentType: 'Permanent',
    serviceBucket: 'Administrative',
    jobTier: { type: 'State', stateUT: 'Jharkhand' },
    status: 'Active',
    vacancyMatrix: {
      totalPosts: 863,
      summaryTable: '| Post Name | Vacancy |\n| :--- | :--- |\n| Lower Division Clerk | 620 |\n| Stenographer | 243 |'
    },
    eligibility: {
      domicileRequired: true,
      localLanguageRequired: true,
      education: [
        { degree: '12th Pass', other: 'Typing Knowledge in Hindi/English' }
      ],
      ageLimit: { min: 18, max: 35, asOn: '2026-01-01' },
      academic: '12th Pass (Inter) + Typing Knowledge',
      ageRelaxation: 'As per JSSC Rules'
    },
    engagementBoxes: [
      { title: 'Safe Target', value: '72%', subValue: 'UR Category', color: 'blue', icon: 'target' },
      { title: 'Last Date', value: '15-MAY', subValue: '2026 Cycle', color: 'red', icon: 'calendar' }
    ],
    financials: { payScale: 'L-2 (19,900 - 63,200)', paymentMethod: 'Online' },
    applicationFeeTable: '| Category | Fee |\n| :--- | :--- |\n| UR/OBC/EWS | ₹100 |\n| SC/ST (JH) | ₹50 |',
    selectionProcess: { mode: 'OMR Based Exam + Typing Test' },
    moduleDates: {
      notificationDate: '2026-03-20',
      applicationStart: '2026-04-10',
      applicationEnd: '2026-05-15',
      examDate: 'August 2026'
    },
    applyDetails: {
      isOffline: false,
      mode: 'Online',
      documentChecklist: {
        identity: ['Aadhar Card'],
        education: ['10th Marksheet', '12th Marksheet'],
        category: ['Caste Certificate (if applicable)'],
        local: ['Residential Certificate'],
        experience: [],
        digital: ['Photo', 'Signature']
      },
      applyUrl: 'https://jssc.nic.in',
      howToApplySteps: '1. Register on JSSC Portal.\n2. Fill JISCE 2026 form.\n3. Upload documents.\n4. Pay Fee.'
    },
    jobLifecycle: { status: 'Active', postingDate: postingDate },
    resources: { syllabusUrl: '#' },
    content: 'The Jharkhand Staff Selection Commission (JSSC) invites applications for the Intermediate Standard Combined Competitive Exam 2026. This mission targets administrative efficiency via technology.',
    createdAt: postingDate,
    deadline: deadlineDate,
    seoBlog: {
      seoTitle: 'JSSC Inter-Level 2026: Master Selection Strategy',
      metaDescription: 'Unlock the secret to cracking JSSC Inter-Level 2026. Comprehensive guide on typing tests, safe scores, and syllabus breakdown by EXAMSBABA experts.',
      primaryKeywords: ['JSSC Inter Level', 'Jharkhand Jobs', 'Typing Test Strategy'],
      blogArticle: '# Strategy for JSSC Inter-Level 2026\nGetting selected requires more than just studying...'
    }
  },

  // 2. SSC CGL 2026
  {
    id: 'ssc-cgl-2026',
    type: 'Job',
    title: 'Combined Graduate Level Examination (CGL), 2026',
    department: 'Staff Selection Commission (SSC)',
    organization: 'Govt of India',
    slug: 'ssc-cgl-notification-2026',
    notificationNo: 'SSC/HQ/2026/CGL',
    employmentType: 'Permanent',
    serviceBucket: 'Administrative',
    jobTier: { type: 'Central' },
    status: 'Coming Soon',
    vacancyMatrix: {
      totalPosts: 15000,
      summaryTable: '| Post Tier | Est. Vacancy |\n| :--- | :--- |\n| Group B Gazetted | 1,200 |\n| Group B Non-Gazetted | 8,500 |\n| Group C | 5,300 |'
    },
    eligibility: {
      domicileRequired: false,
      localLanguageRequired: false,
      education: [
        { degree: 'Bachelor\'s Degree', stream: 'Any' }
      ],
      ageLimit: { min: 18, max: 32, asOn: '2026-08-01' },
      academic: 'Bachelor\'s Degree in any stream',
      ageRelaxation: 'OBC: 3yr, SC/ST: 5yr'
    },
    engagementBoxes: [
      { title: 'Mission Success', value: '88%', subValue: 'Success Rate', color: 'green', icon: 'trending-up' },
      { title: 'Admit Card', value: 'July 2026', subValue: 'Expected', color: 'orange', icon: 'bell' }
    ],
    financials: { payScale: 'L-4 to L-8 (25,500 - 1,51,100)', paymentMethod: 'Online' },
    applicationFeeTable: '| Category | Fee |\n| :--- | :--- |\n| UR/OBC | ₹100 |\n| SC/ST/Women | ₹0 |',
    selectionProcess: { mode: 'Computer Based Exam (Tier I & II)' },
    moduleDates: {
      notificationDate: '2026-06-10',
      applicationStart: '2026-06-15',
      applicationEnd: '2026-07-15',
      examDate: 'Sept/Oct 2026'
    },
    applyDetails: {
      isOffline: false,
      mode: 'Online',
      documentChecklist: {
        identity: ['Aadhar/Voter ID'],
        education: ['Degree Certificate'],
        category: [],
        local: [],
        experience: [],
        digital: ['Live Photo', 'Signature']
      },
      applyUrl: 'https://ssc.gov.in'
    },
    jobLifecycle: { status: 'Coming Soon', postingDate: postingDate },
    resources: {},
    content: 'Staff Selection Commission will hold the Combined Graduate Level Examination, 2026 for filling up various Group B and Group C posts in different Ministries/ Departments/ Organizations.',
    createdAt: postingDate,
    deadline: deadlineDate,
    seoBlog: {
      seoTitle: 'SSC CGL 2026: Tier 1 & Tier 2 Integrated Roadmap',
      metaDescription: 'How to score 160+ in SSC CGL Tier 1? EXAMSBABA experts reveal the 90-day plan to dominate the 2026 exam cycle with rank-one precision.',
      primaryKeywords: ['SSC CGL 2026', 'Selection Engine', 'Exam Prep'],
      blogArticle: '# SSC CGL 2026 Integrated Roadmap\nSuccess in CGL depends on your speed and accuracy...'
    }
  },

  // 3. RRB NTPC 2026
  {
    id: 'rrb-ntpc-2026',
    type: 'Job',
    title: 'Non-Technical Popular Categories (NTPC) Recruitment, 2026',
    department: 'Railway Recruitment Boards (RRB)',
    organization: 'Ministry of Railways',
    slug: 'rrb-ntpc-railway-jobs-2026',
    notificationNo: 'CEN 02/2026',
    employmentType: 'Permanent',
    serviceBucket: 'Railway',
    jobTier: { type: 'Central' },
    status: 'Active',
    vacancyMatrix: {
      totalPosts: 35000,
      summaryTable: 'Detailed post-wise matrix available in Selection Strategy Hub.'
    },
    eligibility: {
      domicileRequired: false,
      localLanguageRequired: false,
      education: [
        { degree: '12th Pass or Graduate' }
      ],
      ageLimit: { min: 18, max: 33, asOn: '2026-01-01' },
      academic: '12th Pass or Graduate (Post-wise)',
      ageRelaxation: 'As per Railway Norms'
    },
    engagementBoxes: [
      { title: 'Syllabus', value: 'CBT Based', subValue: 'Updated 2026', color: 'purple', icon: 'book' },
      { title: 'Result Date', value: 'TBA', subValue: 'Mission Pending', color: 'orange', icon: 'clock' }
    ],
    financials: { payScale: 'Level 2, 3, 4, 5, 6', paymentMethod: 'Online' },
    applicationFeeTable: '| Category | Fee | Refund |\n| :--- | :--- | :--- |\n| General/OBC | ₹500 | ₹400 |\n| SC/ST/Ex-SM | ₹250 | ₹250 |',
    selectionProcess: { mode: 'CBT 1, CBT 2, Skill Test/Aptitude Test' },
    moduleDates: {
      notificationDate: '2026-02-01',
      applicationStart: '2026-03-01',
      applicationEnd: '2026-03-31',
      examDate: 'June-July 2026'
    },
    applyDetails: {
      isOffline: false,
      mode: 'Online',
      documentChecklist: {
        identity: ['Aadhar Card'],
        education: ['10th/12th/Degree'],
        category: ['Caste Certificate'],
        local: [],
        experience: [],
        digital: ['Recent Photo', 'Signature']
      },
      applyUrl: 'https://indianrailways.gov.in'
    },
    jobLifecycle: { status: 'Active', postingDate: postingDate },
    resources: {},
    content: 'RRB NTPC 2026 recruitment for various posts like Station Master, Goods Guard, and Clerical staff in Indian Railways.',
    createdAt: postingDate,
    deadline: deadlineDate,
    seoBlog: {
      seoTitle: 'RRB NTPC 2026: Why Railway Missions are Life Changing',
      metaDescription: 'Complete breakdown of RRB NTPC 2026 posts, salary structure, and selection hurdles. Get the edge with EXAMSBABA Target Intelligence.',
      primaryKeywords: ['RRB NTPC 2026', 'Railway Jobs', 'Sarkari Result Railway'],
      blogArticle: '# RRB NTPC 2026 Life-Changing Missions\nRailways offer stability and growth...'
    }
  },

  // 4. MP POLICE 2026
  {
    id: 'mppolice-2026',
    type: 'Job',
    title: 'Police Constable (G.D.) & Special Armed Force Recruitment, 2026',
    department: 'Madhya Pradesh Employees Selection Board (MPESB)',
    organization: 'Madhya Pradesh Govt',
    slug: 'mp-police-constable-recruitment-2026',
    notificationNo: 'MPP/2026/7500',
    employmentType: 'Permanent',
    serviceBucket: 'Police',
    jobTier: { type: 'State', stateUT: 'Madhya Pradesh' },
    status: 'Coming Soon',
    vacancyMatrix: {
      totalPosts: 7500,
      summaryTable: '7000 G.D. Constable, 500 Radio Operator'
    },
    eligibility: {
      domicileRequired: true,
      localLanguageRequired: true,
      education: [
        { degree: '10th Pass' }
      ],
      ageLimit: { min: 18, max: 33, asOn: '2026-01-01' },
      academic: '10th / 12th Pass',
      ageRelaxation: 'Female/SC/ST/OBC: +5 Years'
    },
    engagementBoxes: [
      { title: 'Physical', value: 'Stage 2', subValue: 'Marks Count', color: 'red', icon: 'shield' },
      { title: 'Exam Mode', value: 'Online', subValue: 'MPESB Node', color: 'blue', icon: 'monitor' }
    ],
    financials: { payScale: '19,500 - 62,000', paymentMethod: 'Online' },
    applicationFeeTable: '| Paper | UR | Reserve |\n| :--- | :--- | :--- |\n| Single | ₹500 | ₹250 |\n| Double | ₹700 | ₹350 |',
    selectionProcess: { mode: 'Written Exam (100 Marks) + PET (100 Marks)' },
    moduleDates: {
      notificationDate: '2026-05-20',
      applicationStart: '2026-06-01',
      applicationEnd: '2026-07-10',
      examDate: 'August 2026'
    },
    applyDetails: {
      isOffline: false,
      mode: 'Online',
      documentChecklist: {
        identity: ['MP Rojgar Registration', 'Aadhar'],
        education: ['10th/12th marksheets'],
        category: [],
        local: ['MP Domicile'],
        experience: [],
        digital: ['Photo with Date', 'Signature']
      },
      applyUrl: 'https://esb.mp.gov.in'
    },
    jobLifecycle: { status: 'Coming Soon', postingDate: postingDate },
    resources: {},
    content: 'Madhya Pradesh Police Recruitment for Constables. The selection process now includes 50% weightage for physical efficiency tests.',
    createdAt: postingDate,
    deadline: deadlineDate
  },

  // 5. NEET UG 2026 (RESULT)
  {
    id: 'neet-ug-2026-res',
    type: 'Result',
    title: 'National Eligibility cum Entrance Test (NEET-UG), 2026 Results',
    department: 'National Testing Agency (NTA)',
    organization: 'Ministry of Education',
    slug: 'neet-ug-result-2026',
    notificationNo: 'NTA/NEET/2026',
    employmentType: 'Academic',
    serviceBucket: 'Healthcare',
    jobTier: { type: 'Central' },
    status: 'Result',
    vacancyMatrix: { totalPosts: 110000, summaryTable: 'Total MBBS/BDS Seats 2026' },
    eligibility: { 
      domicileRequired: false,
      localLanguageRequired: false,
      education: [{ degree: '12th Pass (PCB)' }],
      ageLimit: { min: 17, max: 25, asOn: '2026-12-31' },
      academic: '12th Pass (PCB)' 
    },
    engagementBoxes: [
      { title: 'Cut-off', value: 'UR: 720-164', subValue: '2026 Analysis', color: 'green', icon: 'file-text' },
      { title: 'Counselling', value: 'Starting July', subValue: 'MCC Portal', color: 'blue', icon: 'users' }
    ],
    financials: { payScale: 'NA', paymentMethod: 'NA' },
    applicationFeeTable: '',
    selectionProcess: { mode: 'Pen & Paper Based' },
    moduleDates: { notificationDate: '', applicationStart: '', applicationEnd: '', examDate: '2026-05-03' },
    applyDetails: { isOffline: false, mode: 'Online', documentChecklist: { identity: [], education: [], category: [], local: [], experience: [], digital: [] }, applyUrl: 'https://neet.nta.nic.in' },
    jobLifecycle: { status: 'Result Out', resultLink: 'https://exams.nta.ac.in/NEET', postingDate: postingDate },
    resources: {},
    content: 'NEET-UG 2026 Results have been declared by NTA. Candidates can check their scorecards and All India Rank (AIR) using the link below.',
    createdAt: postingDate,
    deadline: deadlineDate
  },

  // 6. MPBSE 2026 (BOARD RESULT)
  {
    id: 'mpbse-2026-res',
    type: 'BoardResult',
    title: 'High School (10th) & Higher Secondary (12th) Results, 2026',
    department: 'Madhya Pradesh Board of Secondary Education (MPBSE)',
    organization: 'MP Govt',
    slug: 'mp-board-class-10-12-results-2026',
    notificationNo: 'MPBSE/2026/RESULT',
    employmentType: 'Academic',
    serviceBucket: 'Education',
    jobTier: { type: 'State', stateUT: 'Madhya Pradesh' },
    status: 'Result',
    vacancyMatrix: { totalPosts: 1800000, summaryTable: 'Total Students Appeared in 2026' },
    eligibility: { 
      domicileRequired: false,
      localLanguageRequired: false,
      education: [{ degree: 'Class 10 or 12' }],
      ageLimit: { min: 14, max: 20, asOn: '2026-01-01' },
      academic: 'Class 10/12 Students' 
    },
    engagementBoxes: [
      { title: 'Pass Rate', value: '68.2%', subValue: 'Class 10 Average', color: 'orange', icon: 'pie-chart' },
      { title: 'Re-checking', value: 'Window Open', subValue: 'Till 15-June', color: 'orange', icon: 'edit-3' }
    ],
    financials: { payScale: 'NA', paymentMethod: 'NA' },
    applicationFeeTable: '',
    selectionProcess: { mode: 'Board Examination' },
    moduleDates: { notificationDate: '', applicationStart: '', applicationEnd: '', examDate: '2026-03-01' },
    applyDetails: { isOffline: false, mode: 'Online', documentChecklist: { identity: ['Roll Number', 'Application Number'], education: [], category: [], local: [], experience: [], digital: [] }, applyUrl: 'https://mpresults.nic.in' },
    jobLifecycle: { status: 'Result Out', resultLink: 'https://mpresults.nic.in', postingDate: postingDate },
    resources: {},
    content: 'Madhya Pradesh Board results for class 10 and 12 have been officially released. Check your division and marksheet online.',
    createdAt: postingDate,
    deadline: deadlineDate
  }
];
