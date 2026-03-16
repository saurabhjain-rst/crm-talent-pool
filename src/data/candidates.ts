/**
 * RECRUITMENT SMART CRM — Sample Candidate Database
 * 50 realistic candidates across UAE
 * Self-contained — no database or API needed
 */

export interface Candidate {
  id: string;
  name: string;
  currentRole: string;
  location: string;
  experienceYears: number;
  skills: string[];
  engagementScore: number;
  engagementStatus: 'Cold' | 'Warm' | 'Engaged' | 'Active';
  pipelineStage: 'Lead' | 'Screening' | 'Interview' | 'Offer';
  source: string;
  email: string;
}

export const CANDIDATES: Candidate[] = [
  // ── Abu Dhabi — Senior Software Engineers (10+ years) ──────
  {
    id: 'c001', name: 'Ahmed Al Mansoori',
    currentRole: 'Sr. Software Engineer', location: 'Abu Dhabi',
    experienceYears: 12, skills: ['Python', 'AWS', 'Microservices', 'Docker'],
    engagementScore: 78, engagementStatus: 'Engaged',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'ahmed.m@example.com'
  },
  {
    id: 'c002', name: 'Sara Khalid',
    currentRole: 'Full Stack Developer', location: 'Abu Dhabi',
    experienceYears: 11, skills: ['React', 'Node.js', 'PostgreSQL', 'TypeScript'],
    engagementScore: 85, engagementStatus: 'Active',
    pipelineStage: 'Screening', source: 'Career Site', email: 'sara.k@example.com'
  },
  {
    id: 'c003', name: 'Mohammed Al Rashid',
    currentRole: 'Software Architect', location: 'Abu Dhabi',
    experienceYears: 14, skills: ['.NET', 'SQL', 'Azure', 'C#'],
    engagementScore: 62, engagementStatus: 'Warm',
    pipelineStage: 'Lead', source: 'Referral', email: 'mohammed.r@example.com'
  },
  {
    id: 'c004', name: 'Priya Nair',
    currentRole: 'Backend Engineer', location: 'Abu Dhabi',
    experienceYears: 10, skills: ['Java', 'Kubernetes', 'Spring Boot', 'MySQL'],
    engagementScore: 71, engagementStatus: 'Engaged',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'priya.n@example.com'
  },
  {
    id: 'c005', name: 'James Okonkwo',
    currentRole: 'Cloud Architect', location: 'Abu Dhabi',
    experienceYears: 15, skills: ['Azure', 'DevOps', 'Kubernetes', 'Terraform'],
    engagementScore: 90, engagementStatus: 'Active',
    pipelineStage: 'Interview', source: 'LinkedIn', email: 'james.o@example.com'
  },
  {
    id: 'c006', name: 'Rania Hussain',
    currentRole: 'Platform Engineer', location: 'Abu Dhabi',
    experienceYears: 11, skills: ['Python', 'Terraform', 'GCP', 'Linux'],
    engagementScore: 80, engagementStatus: 'Active',
    pipelineStage: 'Screening', source: 'LinkedIn', email: 'rania.h@example.com'
  },
  {
    id: 'c007', name: 'Fatima Al Blooshi',
    currentRole: 'Full Stack Engineer', location: 'Abu Dhabi',
    experienceYears: 12, skills: ['Vue.js', 'Laravel', 'MySQL', 'PHP'],
    engagementScore: 67, engagementStatus: 'Warm',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'fatima.b@example.com'
  },
  {
    id: 'c008', name: 'Leila Al Hamdan',
    currentRole: 'Principal Engineer', location: 'Abu Dhabi',
    experienceYears: 16, skills: ['Java', 'AWS', 'System Design', 'Microservices'],
    engagementScore: 74, engagementStatus: 'Engaged',
    pipelineStage: 'Lead', source: 'Referral', email: 'leila.h@example.com'
  },
  {
    id: 'c009', name: 'Vikram Singh',
    currentRole: 'Senior Java Developer', location: 'Abu Dhabi',
    experienceYears: 11, skills: ['Java', 'Microservices', 'SQL', 'Spring'],
    engagementScore: 70, engagementStatus: 'Engaged',
    pipelineStage: 'Screening', source: 'LinkedIn', email: 'vikram.s@example.com'
  },
  {
    id: 'c010', name: 'Zara Ahmed',
    currentRole: 'Cloud Solutions Architect', location: 'Abu Dhabi',
    experienceYears: 13, skills: ['AWS', 'Serverless', 'Python', 'CDK'],
    engagementScore: 83, engagementStatus: 'Active',
    pipelineStage: 'Screening', source: 'LinkedIn', email: 'zara.a@example.com'
  },
  {
    id: 'c011', name: 'Rajesh Nair',
    currentRole: 'Tech Lead — Fintech', location: 'Abu Dhabi',
    experienceYears: 13, skills: ['Java', 'Spring', 'Microservices', 'Kafka'],
    engagementScore: 87, engagementStatus: 'Active',
    pipelineStage: 'Screening', source: 'LinkedIn', email: 'rajesh.n@example.com'
  },
  {
    id: 'c012', name: 'Maryam Al Shamsi',
    currentRole: 'iOS Developer', location: 'Abu Dhabi',
    experienceYears: 10, skills: ['Swift', 'Objective-C', 'Xcode', 'SwiftUI'],
    engagementScore: 65, engagementStatus: 'Warm',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'maryam.s@example.com'
  },
  {
    id: 'c013', name: 'Karan Malhotra',
    currentRole: 'Backend Architect', location: 'Abu Dhabi',
    experienceYears: 12, skills: ['Node.js', 'Redis', 'PostgreSQL', 'GraphQL'],
    engagementScore: 74, engagementStatus: 'Engaged',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'karan.m@example.com'
  },
  {
    id: 'c014', name: 'Nour Al Balushi',
    currentRole: 'Data Platform Engineer', location: 'Abu Dhabi',
    experienceYears: 11, skills: ['Spark', 'Hadoop', 'Python', 'Airflow'],
    engagementScore: 69, engagementStatus: 'Warm',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'nour.b@example.com'
  },
  {
    id: 'c015', name: 'Ines Moreau',
    currentRole: 'Software Engineering Manager', location: 'Abu Dhabi',
    experienceYears: 14, skills: ['Python', 'Leadership', 'AWS', 'Agile'],
    engagementScore: 85, engagementStatus: 'Active',
    pipelineStage: 'Screening', source: 'LinkedIn', email: 'ines.m@example.com'
  },
  // ── Abu Dhabi — Mid-Level (5–9 years) ──────────────────────
  {
    id: 'c016', name: 'Omar Al Farsi',
    currentRole: 'Software Developer', location: 'Abu Dhabi',
    experienceYears: 7, skills: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
    engagementScore: 58, engagementStatus: 'Warm',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'omar.f@example.com'
  },
  {
    id: 'c017', name: 'Nadia Rahman',
    currentRole: 'Backend Developer', location: 'Abu Dhabi',
    experienceYears: 8, skills: ['Python', 'Django', 'PostgreSQL', 'REST APIs'],
    engagementScore: 72, engagementStatus: 'Engaged',
    pipelineStage: 'Screening', source: 'LinkedIn', email: 'nadia.r@example.com'
  },
  {
    id: 'c018', name: 'Benjamin Owusu',
    currentRole: 'React Developer', location: 'Abu Dhabi',
    experienceYears: 8, skills: ['React', 'Redux', 'GraphQL', 'JavaScript'],
    engagementScore: 59, engagementStatus: 'Warm',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'benjamin.o@example.com'
  },
  {
    id: 'c019', name: 'Hana Al Suwaidi',
    currentRole: 'DevOps Engineer', location: 'Abu Dhabi',
    experienceYears: 9, skills: ['Jenkins', 'Ansible', 'AWS', 'Docker'],
    engagementScore: 63, engagementStatus: 'Warm',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'hana.s@example.com'
  },
  {
    id: 'c020', name: 'Marcus Johnson',
    currentRole: 'Senior Android Developer', location: 'Abu Dhabi',
    experienceYears: 10, skills: ['Kotlin', 'Android', 'Java', 'Firebase'],
    engagementScore: 72, engagementStatus: 'Engaged',
    pipelineStage: 'Lead', source: 'Career Site', email: 'marcus.j@example.com'
  },
  // ── Dubai — Senior Engineers (10+ years) ───────────────────
  {
    id: 'c021', name: 'Ali Hassan',
    currentRole: 'Tech Lead', location: 'Dubai',
    experienceYears: 13, skills: ['Java', 'Spring Boot', 'Kafka', 'Microservices'],
    engagementScore: 82, engagementStatus: 'Active',
    pipelineStage: 'Screening', source: 'Referral', email: 'ali.h@example.com'
  },
  {
    id: 'c022', name: 'Mei Lin',
    currentRole: 'Software Engineer', location: 'Dubai',
    experienceYears: 10, skills: ['Python', 'Machine Learning', 'TensorFlow', 'SQL'],
    engagementScore: 77, engagementStatus: 'Engaged',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'mei.l@example.com'
  },
  {
    id: 'c023', name: 'Yusuf Al Khatri',
    currentRole: 'Full Stack Lead', location: 'Dubai',
    experienceYears: 12, skills: ['React', 'AWS', 'Node.js', 'TypeScript'],
    engagementScore: 84, engagementStatus: 'Active',
    pipelineStage: 'Screening', source: 'LinkedIn', email: 'yusuf.k@example.com'
  },
  {
    id: 'c024', name: 'Elena Petrov',
    currentRole: 'Senior Developer', location: 'Dubai',
    experienceYears: 11, skills: ['C#', '.NET', 'Azure', 'SQL Server'],
    engagementScore: 69, engagementStatus: 'Warm',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'elena.p@example.com'
  },
  {
    id: 'c025', name: 'Patrick Dubois',
    currentRole: 'DevOps Lead', location: 'Dubai',
    experienceYears: 12, skills: ['Docker', 'Kubernetes', 'CI/CD', 'Jenkins'],
    engagementScore: 79, engagementStatus: 'Active',
    pipelineStage: 'Screening', source: 'LinkedIn', email: 'patrick.d@example.com'
  },
  {
    id: 'c026', name: 'Preethi Sundaram',
    currentRole: 'Cloud Engineer', location: 'Dubai',
    experienceYears: 11, skills: ['GCP', 'Terraform', 'Python', 'Kubernetes'],
    engagementScore: 60, engagementStatus: 'Warm',
    pipelineStage: 'Lead', source: 'Career Site', email: 'preethi.s@example.com'
  },
  {
    id: 'c027', name: 'Sofia Andersen',
    currentRole: 'Data Scientist', location: 'Dubai',
    experienceYears: 10, skills: ['Python', 'R', 'Machine Learning', 'Statistics'],
    engagementScore: 73, engagementStatus: 'Engaged',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'sofia.a@example.com'
  },
  {
    id: 'c028', name: 'Tariq Al Marzouqi',
    currentRole: 'Security Engineer', location: 'Dubai',
    experienceYears: 11, skills: ['Cybersecurity', 'SIEM', 'Python', 'Penetration Testing'],
    engagementScore: 58, engagementStatus: 'Warm',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'tariq.m@example.com'
  },
  {
    id: 'c029', name: 'Ivan Petrov',
    currentRole: 'Database Architect', location: 'Dubai',
    experienceYears: 14, skills: ['Oracle', 'PostgreSQL', 'MongoDB', 'Redis'],
    engagementScore: 61, engagementStatus: 'Warm',
    pipelineStage: 'Lead', source: 'Career Site', email: 'ivan.p@example.com'
  },
  {
    id: 'c030', name: 'Samantha Lee',
    currentRole: 'Python Developer', location: 'Dubai',
    experienceYears: 7, skills: ['Python', 'FastAPI', 'Docker', 'PostgreSQL'],
    engagementScore: 67, engagementStatus: 'Warm',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'samantha.l@example.com'
  },
  // ── Dubai — Other Roles ─────────────────────────────────────
  {
    id: 'c031', name: 'Aisha Mohammed',
    currentRole: 'UI/UX Designer', location: 'Dubai',
    experienceYears: 7, skills: ['Figma', 'Adobe XD', 'CSS', 'Prototyping'],
    engagementScore: 52, engagementStatus: 'Warm',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'aisha.m@example.com'
  },
  {
    id: 'c032', name: 'Daniel Amorim',
    currentRole: 'Product Manager', location: 'Dubai',
    experienceYears: 9, skills: ['Agile', 'Scrum', 'JIRA', 'Product Strategy'],
    engagementScore: 45, engagementStatus: 'Cold',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'daniel.a@example.com'
  },
  {
    id: 'c033', name: 'Grace Osei',
    currentRole: 'Agile Coach', location: 'Dubai',
    experienceYears: 9, skills: ['Scrum', 'SAFe', 'Coaching', 'JIRA'],
    engagementScore: 55, engagementStatus: 'Warm',
    pipelineStage: 'Lead', source: 'Referral', email: 'grace.o@example.com'
  },
  // ── Remote / Senior Specialists ────────────────────────────
  {
    id: 'c034', name: 'David Park',
    currentRole: 'Solutions Architect', location: 'Remote',
    experienceYears: 15, skills: ['AWS', 'GCP', 'Azure', 'Kubernetes', 'Terraform'],
    engagementScore: 88, engagementStatus: 'Active',
    pipelineStage: 'Interview', source: 'LinkedIn', email: 'david.p@example.com'
  },
  {
    id: 'c035', name: 'Yasmine Toure',
    currentRole: 'Machine Learning Engineer', location: 'Remote',
    experienceYears: 10, skills: ['Python', 'PyTorch', 'MLOps', 'TensorFlow'],
    engagementScore: 76, engagementStatus: 'Engaged',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'yasmine.t@example.com'
  },
  // ── Sharjah ─────────────────────────────────────────────────
  {
    id: 'c036', name: 'Hassan Al Qassimi',
    currentRole: 'Infrastructure Engineer', location: 'Sharjah',
    experienceYears: 12, skills: ['Linux', 'Networking', 'AWS', 'Cisco'],
    engagementScore: 64, engagementStatus: 'Warm',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'hassan.q@example.com'
  },
  {
    id: 'c037', name: 'Linda Nguyen',
    currentRole: 'Frontend Developer', location: 'Sharjah',
    experienceYears: 6, skills: ['Angular', 'TypeScript', 'SCSS', 'RxJS'],
    engagementScore: 49, engagementStatus: 'Cold',
    pipelineStage: 'Lead', source: 'Career Site', email: 'linda.n@example.com'
  },
  // ── Abu Dhabi — Additional Profiles ────────────────────────
  {
    id: 'c038', name: 'Adnan Al Nuaimi',
    currentRole: 'ERP Developer', location: 'Abu Dhabi',
    experienceYears: 11, skills: ['SAP', 'ABAP', 'Oracle', 'ERP'],
    engagementScore: 47, engagementStatus: 'Cold',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'adnan.n@example.com'
  },
  {
    id: 'c039', name: 'Farrukh Tashkentov',
    currentRole: 'Senior PHP Developer', location: 'Abu Dhabi',
    experienceYears: 10, skills: ['PHP', 'Laravel', 'MySQL', 'Vue.js'],
    engagementScore: 53, engagementStatus: 'Warm',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'farrukh.t@example.com'
  },
  {
    id: 'c040', name: 'Aya Al Ketbi',
    currentRole: 'Systems Engineer', location: 'Abu Dhabi',
    experienceYears: 11, skills: ['C++', 'Embedded', 'Linux', 'RTOS'],
    engagementScore: 58, engagementStatus: 'Warm',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'aya.k@example.com'
  },
  {
    id: 'c041', name: 'Hessa Al Dhaheri',
    currentRole: 'Software Dev Manager', location: 'Abu Dhabi',
    experienceYears: 15, skills: ['Leadership', 'Java', 'Agile', 'Strategy'],
    engagementScore: 76, engagementStatus: 'Engaged',
    pipelineStage: 'Lead', source: 'Referral', email: 'hessa.d@example.com'
  },
  {
    id: 'c042', name: 'Khalid Al Zaabi',
    currentRole: 'Lead Developer', location: 'Abu Dhabi',
    experienceYears: 13, skills: ['Go', 'Docker', 'Redis', 'gRPC'],
    engagementScore: 55, engagementStatus: 'Warm',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'khalid.z@example.com'
  },
  {
    id: 'c043', name: 'Ravi Kumar',
    currentRole: 'Data Engineer', location: 'Abu Dhabi',
    experienceYears: 8, skills: ['Python', 'Airflow', 'BigQuery', 'dbt'],
    engagementScore: 55, engagementStatus: 'Warm',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'ravi.k@example.com'
  },
  {
    id: 'c044', name: 'Noura Al Mazrouei',
    currentRole: 'Software QA Lead', location: 'Abu Dhabi',
    experienceYears: 9, skills: ['Automation', 'Selenium', 'JIRA', 'Cypress'],
    engagementScore: 44, engagementStatus: 'Cold',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'noura.m@example.com'
  },
  {
    id: 'c045', name: 'Sanjay Mehta',
    currentRole: 'Software Engineer III', location: 'Abu Dhabi',
    experienceYears: 10, skills: ['Scala', 'Kafka', 'Spark', 'Hadoop'],
    engagementScore: 43, engagementStatus: 'Cold',
    pipelineStage: 'Lead', source: 'Career Site', email: 'sanjay.m@example.com'
  },
  // ── Dubai — More Profiles ───────────────────────────────────
  {
    id: 'c046', name: 'Rohit Sharma',
    currentRole: 'QA Engineer', location: 'Dubai',
    experienceYears: 8, skills: ['Selenium', 'Jest', 'Cypress', 'Python'],
    engagementScore: 38, engagementStatus: 'Cold',
    pipelineStage: 'Lead', source: 'Career Site', email: 'rohit.s@example.com'
  },
  {
    id: 'c047', name: 'Carlos Mendez',
    currentRole: 'Mobile Developer', location: 'Abu Dhabi',
    experienceYears: 6, skills: ['iOS', 'Swift', 'React Native', 'Flutter'],
    engagementScore: 35, engagementStatus: 'Cold',
    pipelineStage: 'Lead', source: 'Career Site', email: 'carlos.m@example.com'
  },
  {
    id: 'c048', name: 'Amira Saleh',
    currentRole: 'Business Analyst', location: 'Sharjah',
    experienceYears: 8, skills: ['SQL', 'Power BI', 'Excel', 'Requirements'],
    engagementScore: 41, engagementStatus: 'Cold',
    pipelineStage: 'Lead', source: 'Career Site', email: 'amira.s@example.com'
  },
  {
    id: 'c049', name: 'Tariq Bin Saeed',
    currentRole: 'Principal Software Engineer', location: 'Abu Dhabi',
    experienceYears: 17, skills: ['Java', 'Distributed Systems', 'AWS', 'Architecture'],
    engagementScore: 91, engagementStatus: 'Active',
    pipelineStage: 'Interview', source: 'Referral', email: 'tariq.b@example.com'
  },
  {
    id: 'c050', name: 'Priya Chandrasekaran',
    currentRole: 'Staff Engineer', location: 'Dubai',
    experienceYears: 13, skills: ['Python', 'Golang', 'Kubernetes', 'Platform Engineering'],
    engagementScore: 88, engagementStatus: 'Active',
    pipelineStage: 'Screening', source: 'LinkedIn', email: 'priya.c@example.com'
  },

  // ── New York — Business Analysts (5+ years) ──────
  {
    id: 'c051', name: 'Rachel Goldstein',
    currentRole: 'Sr. Business Analyst', location: 'New York',
    experienceYears: 8, skills: ['Business Analysis', 'Business Process', 'SQL', 'Tableau'],
    engagementScore: 82, engagementStatus: 'Engaged',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'rachel.g@example.com'
  },
  {
    id: 'c052', name: 'Marcus Johnson',
    currentRole: 'Business Analyst Lead', location: 'New York',
    experienceYears: 10, skills: ['Business Process', 'Business Analysis', 'Jira', 'Power BI'],
    engagementScore: 76, engagementStatus: 'Warm',
    pipelineStage: 'Screening', source: 'Indeed', email: 'marcus.j@example.com'
  },
  {
    id: 'c053', name: 'Emily Chen',
    currentRole: 'Principal Business Analyst', location: 'New York',
    experienceYears: 12, skills: ['Business Analysis', 'Stakeholder Management', 'Business Process', 'Agile'],
    engagementScore: 90, engagementStatus: 'Active',
    pipelineStage: 'Interview', source: 'Referral', email: 'emily.c@example.com'
  },
  {
    id: 'c054', name: 'David Martinez',
    currentRole: 'Sr. Business Analyst', location: 'New York',
    experienceYears: 7, skills: ['Business Process', 'Requirements Gathering', 'Business Analysis', 'Visio'],
    engagementScore: 68, engagementStatus: 'Cold',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'david.m@example.com'
  },
  {
    id: 'c055', name: 'Samantha Brooks',
    currentRole: 'Business Analyst Manager', location: 'New York',
    experienceYears: 11, skills: ['Business Analysis', 'Business Process', 'SAP', 'Excel'],
    engagementScore: 85, engagementStatus: 'Engaged',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'samantha.b@example.com'
  },
  {
    id: 'c056', name: 'Kevin O\'Brien',
    currentRole: 'Sr. Business Process Analyst', location: 'New York',
    experienceYears: 9, skills: ['Business Process', 'BPMN', 'Business Analysis', 'Lean Six Sigma'],
    engagementScore: 79, engagementStatus: 'Warm',
    pipelineStage: 'Screening', source: 'Indeed', email: 'kevin.o@example.com'
  },
  {
    id: 'c057', name: 'Aisha Patel',
    currentRole: 'Business Analyst', location: 'New York',
    experienceYears: 6, skills: ['Business Analysis', 'Business Process', 'Python', 'Data Analytics'],
    engagementScore: 73, engagementStatus: 'Warm',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'aisha.p@example.com'
  },
  {
    id: 'c058', name: 'James Wilson',
    currentRole: 'Sr. Business Analyst', location: 'New York',
    experienceYears: 8, skills: ['Business Analysis', 'Business Process', 'Salesforce', 'SQL'],
    engagementScore: 81, engagementStatus: 'Engaged',
    pipelineStage: 'Lead', source: 'Referral', email: 'james.w@example.com'
  },

  // ── New York — Project Managers ──────
  {
    id: 'c059', name: 'Michael Torres',
    currentRole: 'Senior Project Manager', location: 'New York',
    experienceYears: 10, skills: ['PMP', 'Agile', 'Stakeholder Management', 'MS Project'],
    engagementScore: 82, engagementStatus: 'Active',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'michael.t@example.com'
  },
  {
    id: 'c060', name: 'Jennifer Walsh',
    currentRole: 'IT Project Manager', location: 'New York',
    experienceYears: 8, skills: ['Scrum', 'JIRA', 'Risk Management', 'Prince2'],
    engagementScore: 74, engagementStatus: 'Engaged',
    pipelineStage: 'Lead', source: 'Referral', email: 'jennifer.w@example.com'
  },
  {
    id: 'c061', name: 'Robert Chang',
    currentRole: 'Programme Manager', location: 'New York',
    experienceYears: 12, skills: ['PMP', 'Prince2', 'Budget Control', 'PMO', 'Stakeholder Management'],
    engagementScore: 88, engagementStatus: 'Active',
    pipelineStage: 'Screening', source: 'LinkedIn', email: 'robert.c@example.com'
  },
  {
    id: 'c062', name: 'Sarah Mitchell',
    currentRole: 'Senior PM - Tech', location: 'New York',
    experienceYears: 9, skills: ['Agile', 'PMP', 'JIRA', 'Scrum', 'Leadership'],
    engagementScore: 79, engagementStatus: 'Active',
    pipelineStage: 'Lead', source: 'LinkedIn', email: 'sarah.m@example.com'
  },
  {
    id: 'c063', name: 'David Kim',
    currentRole: 'Project Director', location: 'New York',
    experienceYears: 15, skills: ['PMP', 'Strategic Planning', 'PMO', 'Leadership', 'Budget Control'],
    engagementScore: 91, engagementStatus: 'Active',
    pipelineStage: 'Interview', source: 'Referral', email: 'david.k@example.com'
  },
];

// ─── HELPER: Filter candidates based on parsed intent ─────────

export interface ParsedFilters {
  location?: string;
  minExperience?: number;
  skills?: string[];
  poolName?: string;
}

/**
 * Calculate match score for a candidate vs filters (0–99)
 */
export function calculateMatchScore(
  candidate: Candidate,
  filters: ParsedFilters
): number {
  let score = 50;

  // Location match
  if (filters.location) {
    const loc = candidate.location.toLowerCase();
    const filterLoc = filters.location.toLowerCase();
    if (loc === filterLoc) score += 25;
    else if (loc.includes(filterLoc) || filterLoc.includes(loc)) score += 15;
  }

  // Experience match
  if (filters.minExperience) {
    const exp = candidate.experienceYears;
    if (exp >= filters.minExperience + 5) score += 15;
    else if (exp >= filters.minExperience + 2) score += 12;
    else if (exp >= filters.minExperience) score += 8;
    else score -= 15;
  }

  // Skills match
  if (filters.skills && filters.skills.length > 0) {
    const candSkills = candidate.skills.map(s => s.toLowerCase());
    const filterSkills = filters.skills.map(s => s.toLowerCase());
    let matches = 0;
    filterSkills.forEach(fs => {
      if (candSkills.some(cs => cs.includes(fs) || fs.includes(cs))) matches++;
    });
    score += Math.round((matches / filterSkills.length) * 10);
  }

  // Engagement score boost
  score += Math.round(candidate.engagementScore * 0.05);

  return Math.min(99, Math.max(62, score));
}

/**
 * Smart local parser — no API needed!
 * Parses natural language prompt into filters
 */
export function parsePrompt(prompt: string): ParsedFilters {
  const lower = prompt.toLowerCase();

  // ── Extract location ────────────────────────────────────────
  const locationMap: Record<string, string> = {
    'abu dhabi':    'Abu Dhabi',
    'abudhabi':     'Abu Dhabi',
    'abu-dhabi':    'Abu Dhabi',
    'dubai':        'Dubai',
    'sharjah':      'Sharjah',
    'uae':          'Abu Dhabi',
    'remote':       'Remote',
    'new york':     'New York',
    'new-york':     'New York',
    'newyork':      'New York',
    'new york city':'New York',
    'nyc':          'New York',
    'london':       'London',
    'manchester':   'Manchester',
    'singapore':    'Singapore',
    'sydney':       'Sydney',
    'melbourne':    'Melbourne',
    'toronto':      'Toronto',
    'riyadh':       'Riyadh',
    'doha':         'Doha',
    'kuwait':       'Kuwait City',
    'bahrain':      'Bahrain',
    'mumbai':       'Mumbai',
    'bangalore':    'Bangalore',
    'bengaluru':    'Bangalore',
    'delhi':        'Delhi',
    'cairo':        'Cairo',
    'amsterdam':    'Amsterdam',
    'berlin':       'Berlin',
    'paris':        'Paris',
  };
  let location: string | undefined;
  for (const [key, val] of Object.entries(locationMap)) {
    if (lower.includes(key)) { location = val; break; }
  }

  // ── Extract minimum experience ──────────────────────────────
  const expPatterns = [
    /(\d+)\s*\+\s*years?/i,
    /(\d+)\s*years?\s*(or more|and above|\+)/i,
    /minimum\s*(\d+)\s*years?/i,
    /at least\s*(\d+)\s*years?/i,
    /over\s*(\d+)\s*years?/i,
  ];
  let minExperience: number | undefined;
  for (const pat of expPatterns) {
    const match = prompt.match(pat);
    if (match) { minExperience = parseInt(match[1]); break; }
  }

  // ── Extract skills / roles ──────────────────────────────────
  const skillMap: Record<string, string[]> = {
    'software engineer':    ['Software Engineering', 'Software Engineer'],
    'software engineering': ['Software Engineering'],
    'full stack':           ['Full Stack', 'React', 'Node.js'],
    'fullstack':            ['Full Stack', 'React', 'Node.js'],
    'frontend':             ['React', 'Angular', 'Vue.js', 'Frontend'],
    'backend':              ['Java', 'Python', 'Node.js', 'Backend'],
    'python':               ['Python'],
    'java':                 ['Java'],
    'react':                ['React'],
    'node':                 ['Node.js'],
    'cloud':                ['AWS', 'Azure', 'GCP', 'Cloud'],
    'aws':                  ['AWS'],
    'azure':                ['Azure'],
    'devops':               ['DevOps', 'Docker', 'Kubernetes'],
    'data scientist':       ['Python', 'Machine Learning', 'Data Science'],
    'data science':         ['Python', 'Machine Learning'],
    'machine learning':     ['Machine Learning', 'Python'],
    'mobile':               ['iOS', 'Android', 'React Native'],
    'ios':                  ['iOS', 'Swift'],
    'android':              ['Android', 'Kotlin'],
    'architect':            ['Architecture', 'System Design'],
    'manager':              ['Leadership', 'Management'],
    'product manager':      ['Agile', 'Product Strategy'],
    'qa':                   ['Selenium', 'Automation'],
    'security':             ['Cybersecurity'],
    'business analyst':     ['Business Analysis', 'Business Process'],
    'business analysis':    ['Business Analysis', 'Business Process'],
    'business process':     ['Business Process', 'Business Analysis'],
    'project manager':      ['Project Management', 'Agile', 'Leadership'],
    'ux design':            ['UX Design', 'Figma', 'User Research'],
    'ux designer':          ['UX Design', 'Figma', 'User Research'],
    'figma':                ['Figma', 'UX Design'],
    'ui/ux':                ['UX Design', 'Figma'],
  };

  const foundSkills: string[] = [];
  for (const [keyword, skills] of Object.entries(skillMap)) {
    if (lower.includes(keyword)) {
      skills.forEach(s => {
        if (!foundSkills.includes(s)) foundSkills.push(s);
      });
    }
  }

  // ── Generate pool name ──────────────────────────────────────
  const roleKeywords = [
    'software engineer', 'software engineering', 'full stack', 'frontend',
    'backend', 'cloud', 'devops', 'data scientist', 'machine learning',
    'business analyst', 'project manager', 'ux designer',
    'mobile', 'architect', 'manager', 'python', 'java', 'react',
  ];
  let detectedRole = 'Professional';
  for (const kw of roleKeywords) {
    if (lower.includes(kw)) {
      detectedRole = kw.split(' ').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
      break;
    }
  }
  const locLabel = location || 'Global';
  const expLabel = minExperience
    ? ` ${minExperience}+yr`
    : '';
  const poolName = `${detectedRole}s${expLabel} – ${locLabel}`;

  return {
    location,
    minExperience,
    skills: foundSkills,
    poolName,
  };
}

/**
 * Main function: filter candidates from local JSON
 */
export function filterCandidates(
  filters: ParsedFilters
): Array<Candidate & { matchScore: number }> {
  return CANDIDATES
    .map(c => ({ ...c, matchScore: calculateMatchScore(c, filters) }))
    .filter(c => {
      // Must pass location filter
      if (filters.location) {
        const loc = c.location.toLowerCase();
        const fl = filters.location.toLowerCase();
        if (!loc.includes(fl) && !fl.includes(loc.split(',')[0])) return false;
      }
      // Must meet minimum experience
      if (filters.minExperience && c.experienceYears < filters.minExperience) return false;
      return true;
    })
    .sort((a, b) => b.matchScore - a.matchScore);
}

/**
 * Generate a simple campaign message (no API needed)
 */
export function generateCampaignMessage(
  poolName: string,
  filters: ParsedFilters,
  count: number
): { subject: string; message: string; scheduledAt: string } {
  const role = filters.skills?.[0] || 'technology';
  const loc = filters.location || 'UAE';
  const exp = filters.minExperience ? `${filters.minExperience}+ years of` : 'significant';

  return {
    subject: `Exciting ${role} Opportunities in ${loc} — Let's Connect`,
    message: `Dear {{First Name}},

I hope this message finds you well. I came across your profile and was impressed by your background in ${role}.

We are currently building a talent pool of exceptional ${role} professionals in ${loc} who have ${exp} experience. Based on your profile, I believe you could be a great fit for upcoming opportunities with our clients.

I'd love to schedule a brief 15-minute call to share more about these exclusive roles and understand your career aspirations.

Are you available for a quick conversation this week?

Best regards,
Recruitment Smart Team
📧 talent@recruitmentsmart.com`,
    scheduledAt: 'Tuesday 10:00 AM',
  };
}
