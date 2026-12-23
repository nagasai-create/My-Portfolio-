export interface NavItem {
  id: string;
  label: string;
}

export interface SocialLink {
  name: string;
  url: string;
  handle: string;
}

export interface HighlightStat {
  label: string;
  value: string;
  numericValue?: number;
  suffix?: string;
  detail: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  tenure: string;
  location: string;
  type: string;
  summary: string;
  responsibilities: string[];
  tags: string[];
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  location?: string;
  duration: string;
  score?: string;
  status?: string;
  description: string;
  featured?: boolean;
}

export interface SkillCategory {
  title: string;
  description: string;
  icon: 'code' | 'chart' | 'database' | 'brain' | 'wrench' | 'sparkles';
  skills: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
  type: 'demo' | 'powerbi' | 'github' | 'web';
  note?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Data Analytics' | 'AI / Deep Learning' | 'Full Stack';
  date: string;
  image: string;
  badgeLogo?: string;
  imageAlt: string;
  description: string;
  longDescription: string;
  highlights: string[];
  technologies: string[];
  links: ProjectLink[];
  researchNote?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'Analytics' | 'AI / Cloud' | 'Programming' | 'Internship';
  credentialId?: string;
  score?: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface AchievementItem {
  title: string;
  context: string;
  description: string;
}

export const RESUME_PATH = './assets/Palaparthi%20Naga%20Sai%20resume%20-%20DA.pdf';

export const PROFILE = {
  fullName: 'Palaparthi Naga Sai',
  shortLogo: 'NS',
  displayLogoName: 'Naga Sai',
  badge: 'AVAILABLE FOR OPPORTUNITIES',
  roles: [
    'Data Analyst',
    'AI & ML Enthusiast',
    'Python Developer',
    'Power BI Developer',
  ],
  heroSubtitle:
    'Transforming data into meaningful insights and building intelligent solutions through analytics, Python and Artificial Intelligence.',
  location: 'Andhra Pradesh / Jabalpur, India',
  email: 'palaparthinagasai04@gmail.com',
  portrait: './assets/naga-sai-portrait.jpg',
  aboutParagraphs: [
    'I am Palaparthi Naga Sai, an aspiring AI/ML Engineer and Data Analyst with two years of professional experience in data-related workflows. Grounded in a Computer Science and Engineering background, I am currently pursuing my M.Tech in Artificial Intelligence and Machine Learning at IIITDM Jabalpur.',
    'My work spans structured datasets, Python programming, SQL, Power BI visualization, data annotation, and analytical quality workflows. I focus on converting raw, complex information into clear, reliable insights that support practical decision-making.',
    'Alongside analytics, I actively explore Artificial Intelligence, Machine Learning, Deep Learning, and modern software tools — continuously building hands-on projects and sharing approachable technology content through NSTechLife.',
  ],
  objective:
    'To contribute to data-driven and AI-focused engineering teams where analytical rigor, Python development, and continuous learning in machine learning create dependable real-world solutions.',
  infoCards: [
    {
      label: 'Education',
      value: 'M.Tech AIML',
      sub: 'IIITDM Jabalpur (2026 – Present)',
    },
    {
      label: 'Experience',
      value: '2 Years',
      sub: 'Junior Data Analyst · TAO Digital',
    },
    {
      label: 'Focus Areas',
      value: 'Data & AI/ML',
      sub: 'Analytics, Python & Deep Learning',
    },
  ],
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/palaparthinagasai/',
    handle: 'palaparthinagasai',
  },
  {
    name: 'GitHub',
    url: 'https://github.com/nagasai-create',
    handle: 'nagasai-create',
  },
  {
    name: 'YouTube',
    url: 'https://www.youtube.com/@NSTechLife1',
    handle: 'NSTechLife (@NSTechBoy)',
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/nstechlife/',
    handle: '@nstechboy',
  },
];

export const HIGHLIGHTS: HighlightStat[] = [
  {
    label: 'Professional Experience',
    value: '2 Years',
    numericValue: 2,
    suffix: ' Years',
    detail: 'Junior Data Analyst · TAO Digital',
  },
  {
    label: 'Current Qualification',
    value: 'M.Tech AIML',
    detail: 'IIITDM Jabalpur',
  },
  {
    label: 'Core Stack',
    value: 'Python & SQL',
    detail: 'MySQL, SQL Server & MongoDB',
  },
  {
    label: 'Visualization & BI',
    value: 'Power BI',
    detail: 'DAX, Excel & Data Analytics',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'TAO Digital Solutions',
    role: 'Junior Data Analyst',
    duration: 'September 2024 – July 2026',
    tenure: '2 Years',
    location: 'Hyderabad',
    type: 'Full-Time',
    summary:
      'Worked on data processing, data quality management, structured dataset handling, and analytical workflows. Gained practical experience in organizing, cleaning, validating, and analyzing datasets to improve data accuracy and support data-driven operations. Developed a strong foundation in data analytics, reporting, and business intelligence concepts.',
    responsibilities: [
      'Worked with structured datasets, performing data organization, cleaning, preprocessing, and validation.',
      'Identified missing values, duplicate records, inconsistencies, and data quality issues.',
      'Performed data transformation and categorization to maintain data accuracy and consistency.',
      'Used spreadsheet tools for data manipulation, analysis, validation, and reporting.',
      'Supported data quality monitoring and analytical workflows to improve dataset reliability.',
      'Worked with GIS-related datasets, reviewing spatial information and associated attributes.',
      'Applied analytical thinking to identify data patterns, inconsistencies, and opportunities for improvement.',
      'Collaborated with team members to deliver accurate data processing outputs within project timelines.',
    ],
    tags: [
      'Data Analytics Workflows',
      'Microsoft Excel',
      'SQL Server',
      'Power BI',
      'DAX',
      'Business Intelligence',
      'Data Annotation',
      'Data Quality Review',
      'GIS Data Analysis',
      'Spreadsheets & Digital Tools',
      'Structured Datasets',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Technology (M.Tech)',
    field: 'Artificial Intelligence and Machine Learning',
    institution: 'Indian Institute of Information Technology, Design and Manufacturing, Jabalpur (IIITDM Jabalpur)',
    location: 'Jabalpur, Madhya Pradesh',
    duration: '2026 – Present',
    status: 'Currently Pursuing',
    description:
      'Currently pursuing advanced studies in Artificial Intelligence and Machine Learning, developing knowledge in deep learning, machine learning algorithms, intelligent systems and practical AI applications.',
    featured: true,
  },
  {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science and Engineering',
    institution: "St. Ann's College of Engineering and Technology",
    location: 'Chirala, Andhra Pradesh',
    duration: 'August 2020 – April 2024',
    score: 'CGPA: 8.14',
    description:
      'Built strong foundations in computer science covering Data Structures, Algorithms, Database Management Systems, Object-Oriented Programming, web development, and applied machine learning research.',
  },
  {
    degree: 'Intermediate (MPC)',
    field: 'Mathematics, Physics & Chemistry',
    institution: 'Sri Medhavi Junior College',
    location: 'Chirala, Andhra Pradesh',
    duration: 'June 2018 – March 2020',
    score: 'CGPA: 9.04',
    description:
      'Focused on quantitative reasoning, mathematics, and analytical sciences that formed the foundation for engineering and data analytics.',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    field: 'High School Education',
    institution: 'Raghavendra English Medium High School',
    location: 'Chirala, Andhra Pradesh',
    duration: 'March 2018',
    score: 'GPA: 9.00',
    description:
      'Completed secondary education with consistent academic performance and active participation in school-level activities.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming',
    description: 'Core languages for automation, scripting, and web interfaces.',
    icon: 'code',
    skills: ['Python', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Data Analytics & Visualization',
    description: 'Turning raw datasets into clear KPIs and interactive reporting.',
    icon: 'chart',
    skills: [
      'Microsoft Power BI',
      'Advanced Excel',
      'DAX',
      'Data Cleaning',
      'Data Visualization',
      'Data Analysis',
    ],
  },
  {
    title: 'Databases',
    description: 'Relational and document databases for structured data workflows.',
    icon: 'database',
    skills: ['SQL', 'MySQL', 'Microsoft SQL Server', 'MongoDB'],
  },
  {
    title: 'AI & Machine Learning',
    description: 'Model fundamentals, deep learning experimentation, and scientific computing.',
    icon: 'brain',
    skills: [
      'Machine Learning Fundamentals',
      'Deep Learning',
      'TensorFlow',
      'Keras',
      'NumPy',
      'Matplotlib',
    ],
  },
  {
    title: 'Development & Tools',
    description: 'Frameworks and environments used across analytics and full-stack projects.',
    icon: 'wrench',
    skills: ['Flask', 'Flask-SQLAlchemy', 'Git', 'Visual Studio Code', 'Google Colab'],
  },
  {
    title: 'Professional Skills',
    description: 'Analytical habits and communication strengths applied in teams and content.',
    icon: 'sparkles',
    skills: [
      'Analytical Thinking',
      'Problem Solving',
      'Research',
      'Communication',
      'Technical Content Creation',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'blinkit-sales-dashboard',
    title: 'Blinkit Sales Analysis Dashboard',
    subtitle: 'Interactive Quick-Commerce Analytics',
    category: 'Data Analytics',
    date: 'Power BI · SQL Server',
    image: './assets/project-blinkit-cover.jpg',
    badgeLogo: './assets/blinkit-logo.png',
    imageAlt: 'Blinkit Sales Analysis Dashboard dark analytics visualization cover',
    description:
      'Interactive Power BI sales analytics dashboard built to examine Blinkit sales performance, customer satisfaction, and inventory distribution.',
    longDescription:
      'An end-to-end analytics project transforming Blinkit outlet and product data into a clean, executive-ready Power BI dashboard. Combined SQL Server querying, Excel preparation, relational data modeling, and custom DAX measures to surface trends across product categories, fat content, and outlet characteristics.',
    highlights: [
      'Analyzed sales performance, customer satisfaction, and inventory distribution.',
      'Created structured relational data models and performed thorough data cleaning.',
      'Developed custom DAX calculations for KPIs including Total Sales, Average Sales, Items Sold, and Customer Ratings.',
      'Designed interactive visualizations segmented by item type, fat content, and outlet attributes (type, size, and location).',
    ],
    technologies: ['Power BI', 'SQL Server', 'Excel', 'DAX', 'Data Modeling'],
    links: [
      {
        label: 'View Project Showcase',
        url: 'https://rococo-sawine-a728b5.netlify.app/',
        type: 'web',
      },
      {
        label: 'Power BI Report',
        url: 'https://app.powerbi.com/groups/me/reports/a80d0874-07be-4477-b1d8-dd82383f4c64/aaede54267a234e32001?ctid=c714a9e4-e64d-4d1a-a19b-0c10704f6ea3&experience=power-bi',
        type: 'powerbi',
        note: 'Requires Power BI workspace sign-in',
      },
    ],
  },
  {
    id: 'ipl-auction-2025',
    title: 'IPL Auction 2025 Dashboard',
    subtitle: 'Sports Analytics & Team Spend Breakdown',
    category: 'Data Analytics',
    date: 'Power BI · SQL Server',
    image: './assets/project-ipl2025.jpg',
    imageAlt: 'IPL Auction 2025 Mega Auction project graphic',
    description:
      'Comprehensive IPL Auction 2025 dashboard exploring player auction data, franchise spending patterns, and key auction statistics.',
    longDescription:
      'Structured IPL 2025 mega auction records in SQL Server and built an interactive Power BI dashboard enabling quick exploration of player acquisitions, franchise budgets, role-wise distributions, and comparative auction insights.',
    highlights: [
      'Structured and queried IPL 2025 auction datasets using Microsoft SQL Server.',
      'Visualized team-wise spending and budget distribution across franchises.',
      'Enabled interactive filtering by player roles, nationalities, and auction statistics.',
      'Published an accessible web showcase page documenting the dashboard analysis.',
    ],
    technologies: ['SQL Server', 'Power BI', 'Data Analysis', 'Data Visualization'],
    links: [
      {
        label: 'View Project Page',
        url: 'https://nagasai-create.github.io/IPL-2025-Auction/',
        type: 'web',
      },
      {
        label: 'Power BI Report',
        url: 'https://app.powerbi.com/groups/me/reports/3fc54154-1a12-4df5-8e18-c32e8855814c/9ec5cbda99825522a22b?ctid=c714a9e4-e64d-4d1a-a19b-0c10704f6ea3&experience=power-bi',
        type: 'powerbi',
        note: 'Requires Power BI workspace sign-in',
      },
    ],
  },
  {
    id: 'book-mart',
    title: 'Book Mart',
    subtitle: 'Full-Stack Bookstore Web Application',
    category: 'Full Stack',
    date: 'April 2024',
    image: './assets/project-bookmart-cover.jpg',
    imageAlt: 'Book Mart full-stack web application abstract dark interface cover',
    description:
      'Full-stack Book Mart application focused on book catalog management, smooth user experience, and MongoDB database integration.',
    longDescription:
      'Designed and developed a unified bookstore web platform using Python and Flask on the backend, MongoDB for persistent data handling, and HTML, CSS, and JavaScript for the responsive storefront and management views.',
    highlights: [
      'Implemented core book management and browsing workflows using Python and Flask.',
      'Integrated MongoDB for structured catalog storage and reliable data handling.',
      'Connected backend APIs with clean HTML, CSS, and JavaScript frontend templates.',
      'Focused on cohesive navigation, usability, and maintainable database operations.',
    ],
    technologies: ['Python', 'Flask', 'MongoDB', 'HTML', 'CSS', 'JavaScript'],
    links: [],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'pwc-powerbi',
    title: 'Power BI Job Simulation',
    issuer: 'PwC Switzerland · Forage',
    date: 'September 2024',
    category: 'Analytics',
    credentialId: 'm9q46hWDdDTyqiCnm',
    description:
      'Completed practical analytics tasks covering Call Centre Trends, Customer Retention, and Diversity & Inclusion dashboards in Power BI.',
    image: './assets/cert-pwc-powerbi.jpg',
    imageAlt: 'PwC Power BI Job Simulation Certificate of Completion via Forage',
  },
  {
    id: 'skilldzire-ds',
    title: 'Data Science Long-Term Internship (240 Hours)',
    issuer: 'SkillDzire & APSCHE (AICTE Approved)',
    date: 'April 2024',
    category: 'Internship',
    credentialId: 'SDAP-01245',
    description:
      'Completed a 240-hour AICTE-approved long-term Data Science internship organized by SkillDzire in collaboration with APSCHE.',
    image: './assets/cert-skilldzire-ds.jpg',
    imageAlt: 'SkillDzire and APSCHE Data Science Internship Certificate',
  },
  {
    id: 'nptel-iot',
    title: 'Introduction to Internet of Things (Elite)',
    issuer: 'NPTEL · IIT Kharagpur (SWAYAM)',
    date: 'Jul – Oct 2023',
    category: 'AI / Cloud',
    credentialId: 'NPTEL23CS83S833700419',
    score: '82% Consolidated Score',
    description:
      '12-week proctored course funded by MoE, Govt. of India. Earned Elite standing (Assignments: 24.56/25, Proctored Exam: 57/75).',
    image: './assets/cert-nptel-iot.jpg',
    imageAlt: 'NPTEL Elite Certificate in Introduction to Internet of Things from IIT Kharagpur',
  },
  {
    id: 'codegnan-pfsd',
    title: 'Python Full Stack Developer Internship',
    issuer: 'Codegnan IT Solutions Pvt Ltd',
    date: 'May – July 2023',
    category: 'Internship',
    credentialId: 'IJYw-PNS95Af2023',
    description:
      'Completed hands-on tasks in Python, MySQL, Flask, HTML, CSS, Bootstrap, and AWS Deployment, including the payroll process management project.',
    image: './assets/cert-codegnan-pfsd.jpg',
    imageAlt: 'Codegnan IT Solutions Python Full Stack Developer Intern Certificate',
  },
  {
    id: 'microsoft-azure',
    title: 'Microsoft Certified: Azure Fundamentals',
    issuer: 'Microsoft',
    date: 'March 2023',
    category: 'AI / Cloud',
    credentialId: 'I654-7601',
    description:
      'Validated foundational understanding of cloud concepts, core Azure services, security, privacy, compliance, and pricing fundamentals.',
    image: './assets/cert-microsoft-azure.jpg',
    imageAlt: 'Microsoft Certified Azure Fundamentals Certificate',
  },
  {
    id: 'greatlearning-python',
    title: 'Python Fundamentals for Beginners',
    issuer: 'Great Learning Academy',
    date: 'February 2023',
    category: 'Programming',
    description:
      'Strengthened foundational Python programming concepts including syntax, control flow, functions, and core data structures.',
    image: './assets/cert-greatlearning-python.jpg',
    imageAlt: 'Great Learning Python Fundamentals for Beginners Certificate',
  },
  {
    id: 'simplilearn-python',
    title: 'Programming with Python 3.X',
    issuer: 'SkillUp by Simplilearn',
    date: 'January 2022',
    category: 'Programming',
    credentialId: '3208116',
    description:
      'Completed online coursework covering Python 3.X programming fundamentals and structured problem solving.',
    image: './assets/cert-simplilearn-python.jpg',
    imageAlt: 'SkillUp by Simplilearn Programming with Python 3.X Certificate',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
 /* {
    title: 'Published Research Paper — ICRTCSE 2023',
    context: 'Academic Research',
    description:
      'Authored and published "Fashion Product Classification using CNN" exploring deep learning for apparel image classification.',
  },*/
  {
    title: 'Technical Club Associate',
    context: "St. Ann's College of Engineering & Technology",
    description:
      'Coordinated and executed technical quizzes and student competitions engaging peers in core computer science concepts.',
  },
  {
    title: 'Creative & Visual Arts Recognition',
    context: 'College Competitions',
    description:
      'Earned second place in both photography and short film competitions during undergraduate studies.',
  },
  {
    title: 'Kabaddi Silver Medal',
    context: 'Constituency Level Competition',
    description:
      'Awarded a silver medal at the Adudam Andhra constituency-level Kabaddi tournament.',
  },
];

export const CONTENT_CREATION = {
  brand: 'NSTechLife',
  heading: 'BEYOND TECHNOLOGY — CONTENT CREATION',
  description:
    'Alongside my academic and professional journey, I create technology-focused content to help students explore AI tools, programming, career opportunities and emerging technologies.',
  categories: [
    'AI Tools for Students',
    'Programming and Technology',
    'Career Guidance',
    'Data Analytics',
    'Educational Tutorials',
  ],
  youtubeUrl: 'https://www.youtube.com/@NSTechLife1',
  instagramUrl: 'https://www.instagram.com/nstechlife/',
};
