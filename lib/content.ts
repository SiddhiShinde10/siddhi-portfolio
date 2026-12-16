/**
 * Single source of truth for all portfolio content.
 * Edit values here. Any optional field or link left empty is hidden automatically,
 * so nothing is shown until you supply a real asset or URL.
 */

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

/** A skill is either a plain name or a name with a short note (e.g. "Learning"). */
export type Skill = string | { name: string; note: string }

export type SkillGroup = { title: string; skills: Skill[] }

export type Project = {
  title: string
  subtitle: string
  tag: string
  /** Shows a small "Featured" badge on the card. */
  featured?: boolean
  /** Conceptual cover image in /public. Not an actual application screenshot. */
  cover: { src: string; alt: string }
  icon: 'stethoscope' | 'shopping-cart' | 'radio-tower'
  description: string
  features: string[]
  technologies: string[]
  /** Only fill in for projects where your individual work is confirmed. */
  contribution?: string
  /** Real screenshot in /public, e.g. { src: '/images/dermavision.png', alt: 'Dashboard view' }. */
  screenshot?: { src: string; alt: string }
  githubUrl?: string
  liveUrl?: string
  detailsUrl?: string
}

export type Certification = {
  title: string
  issuer?: string
  platform: string
  /** e.g. "Professional Certificate · 15 courses" */
  type?: string
  instructor?: string
  /** e.g. "9 hours" */
  duration?: string
  /** Exact date when known, otherwise a year. Leave empty to hide. */
  completed?: string
  skills: string[]
  /** Leave empty to hide the "View credential" link. */
  credentialUrl?: string
  /** Optional real logo in /public, e.g. '/logos/ibm.svg'. Leave empty to hide. */
  logo?: string
  /**
   * Optional certificate PDF/image path in /public (e.g. '/certificates/name.pdf').
   * The link only appears once the file actually exists in /public.
   */
  previewUrl?: string
}

export type Conference = {
  title: string
  conference: string
  organizer: string
  dates: string
  status: string
  domains: string[]
  relatedProject: string
  /** Add once you have the real file or link. Leave empty to hide the button. */
  certificateUrl?: string
  paperUrl?: string
}

/* -------------------------------------------------------------------------- */
/* Profile and contact                                                        */
/* -------------------------------------------------------------------------- */

export const profile = {
  name: 'Siddhi Shinde',
  initials: 'SS',
  role: 'Aspiring Software Engineer | AI & ML Developer',
  siteUrl: 'https://siddhishinde.vercel.app',
  intro:
    'Computer engineering student building software and AI/ML solutions, with hands-on research experience and a focus on solving real-world problems.',
  about: [
    'I am Siddhi Shinde, a Computer Engineering student at Vishwakarma Institute of Technology, Pune, graduating in 2028. I am passionate about software engineering, artificial intelligence, machine learning and solving real-world problems through technology.',
    'My hands-on experience includes developing AI-powered healthcare applications, IoT-based safety systems and intelligent e-commerce platforms. I have also presented research at two international conferences.',
    'I actively strengthen my problem-solving skills through Data Structures and Algorithms while exploring full-stack development, cloud computing and DevOps. I am committed to continuous learning, innovation and building reliable software solutions.',
  ],
  /** Path inside /public, e.g. '/images/siddhi.jpg'. Leave empty to show a monogram frame. */
  photo: '/images/siddhi-shinde.png',
  /** Path to the resume PDF inside /public. Leave empty to hide the resume buttons. */
  resumeUrl: '/resume/Siddhi_Shinde_Resume.pdf',
  resumeFileName: 'Siddhi_Shinde_Resume.pdf',
  /** Professional email. Leave empty to hide. */
  email: 'siddhishinde1023@gmail.com',
  location: 'Pune, Maharashtra, India',
  github: 'https://github.com/SiddhiShinde10',
  githubHandle: 'SiddhiShinde10',
  linkedin: 'https://www.linkedin.com/in/siddhi-shinde-559ab0315/',
  linkedinHandle: 'Siddhi Shinde',
  /** Leave empty to hide. */
  leetcode: 'https://leetcode.com/u/siddhi_parmeshwar_shinde/',
  leetcodeHandle: 'siddhi_parmeshwar_shinde',
}

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Research', href: '#research' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

/* -------------------------------------------------------------------------- */
/* Skills                                                                     */
/* -------------------------------------------------------------------------- */

export const skillGroups: SkillGroup[] = [
  {
    title: 'Programming',
    skills: ['C', 'C++', 'Python', 'Java', 'JavaScript', 'TypeScript', 'Go (Golang)', 'PHP'],
  },
  { title: 'Frontend', skills: ['HTML5', 'CSS3', 'React.js'] },
  { title: 'Backend', skills: ['Flask', 'REST APIs'] },
  { title: 'Databases', skills: ['SQL', 'MySQL', 'SQLite', 'MongoDB', 'PostgreSQL'] },
  {
    title: 'AI / ML',
    skills: [
      'Artificial Intelligence',
      'Machine Learning',
      'Deep Learning',
      'NLP',
      'Computer Vision',
      'Transfer Learning',
    ],
  },
  { title: 'AI / ML Libraries', skills: ['PyTorch', 'Scikit-learn', 'OpenCV', 'Torchvision'] },
  {
    title: 'Data Science',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'EDA', 'Data Visualization'],
  },
  {
    title: 'Cloud & DevOps',
    skills: [
      { name: 'AWS', note: 'Fundamentals' },
      'Docker',
      'Kubernetes',
      'CI/CD',
      'Linux',
      'Microservices',
    ],
  },
  { title: 'Tools', skills: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook'] },
  {
    title: 'Core CS',
    skills: ['DSA', 'OOP', 'DBMS', 'Computer Networks', 'Operating Systems'],
  },
]

// Featured technologies are editable independently of the complete skills list.
export const featuredSkills = ['Python', 'Java', 'C++', 'React.js', 'TypeScript', 'PyTorch', 'AWS', 'Git']

/* -------------------------------------------------------------------------- */
/* Projects (exactly three)                                                   */
/* -------------------------------------------------------------------------- */

export const projects: Project[] = [
  {
    title: 'DermaVision AI',
    subtitle: 'Multimodal Skin Disease Detection and Clinical Decision Support System',
    tag: 'Flagship research prototype',
    featured: true,
    cover: {
      src: '/images/projects/dermavision-ai.png',
      alt: 'Concept illustration of a clinician inspecting skin with a dermatoscope and an AI analysis display',
    },
    icon: 'stethoscope',
    description:
      'An AI-powered research platform for skin lesion classification, infection detection and normal skin identification, supported by explainable AI and quantitative lesion analysis. It is a research prototype and not a clinically validated diagnostic tool.',
    features: [
      'EfficientNet-B0 models',
      'Grad-CAM explainability',
      'Lesion segmentation',
      'Quantitative lesion analysis',
      'Multilingual voice assistance',
      'Chatbot',
      'Patient and doctor dashboards',
    ],
    technologies: ['Python', 'PyTorch', 'EfficientNet-B0', 'OpenCV', 'Flask', 'React.js'],
    contribution:
      'Normal skin model training, lesion model performance improvement, explainable AI and quantitative lesion analysis.',
  },
  {
    title: 'AI-Powered E-Commerce Sentiment & Price Negotiation System',
    subtitle: 'E-commerce decision-support platform',
    tag: 'Research project',
    cover: {
      src: '/images/projects/ecommerce-sentiment.png',
      alt: 'Concept illustration of online shopping with a review sentiment analysis and price negotiation display',
    },
    icon: 'shopping-cart',
    description:
      'An intelligent decision-support platform that uses customer review analysis to support purchasing and price negotiation decisions.',
    features: [
      'DistilBERT-based sentiment analysis',
      'Five sentiment categories',
      'Aspect-based review analysis',
      'Suspicious and duplicate review flagging',
      'Buy / Don\u2019t Buy recommendations',
      'Rule-based price negotiation support',
      'Analytical insights',
    ],
    technologies: ['Python', 'NLP', 'DistilBERT', 'Transformers', 'Machine Learning', 'Flask'],
  },
  {
    title: 'Smart Pole Monitoring System',
    subtitle: 'IoT and AI-based public safety project',
    tag: 'Research project',
    featured: true,
    cover: {
      src: '/images/projects/smart-pole-monitoring.png',
      alt: 'Concept illustration of a smart streetlight with monitoring equipment on a sunny urban road',
    },
    icon: 'radio-tower',
    description:
      'An IoT and AI-based public safety research project for electrical current leakage monitoring and hazard alerts.',
    features: [
      'Electrical leakage monitoring',
      'Sensor integration',
      'Human and animal detection',
      'Real-time monitoring',
      'Automated safety alerts',
    ],
    technologies: ['ESP32', 'INA219', 'Python', 'OpenCV', 'YOLOv8', 'ThingSpeak'],
  },
]

/* -------------------------------------------------------------------------- */
/* Research and conference presentations                                      */
/* -------------------------------------------------------------------------- */

export const conferences: Conference[] = [
  {
    title: 'Smart Pole Monitoring and Electric Current Leakage Detection',
    conference:
      'International Conference on Computational Science and Data Intelligence (ICCSDI 2026)',
    organizer:
      'Nilkamal School of Mathematics, Applied Statistics and Analytics (NSoMASA), NMIMS Deemed to be University, Mumbai, India',
    dates: 'December 11\u201312, 2026',
    status: 'Paper Presented',
    domains: ['IoT', 'AI', 'Computer Vision', 'Electrical Safety', 'Smart Infrastructure'],
    relatedProject: 'Smart Pole Monitoring System',
  },
  {
    title:
      'Sentiment Drive Adaptive E-commerce Platform with Real Time Price Negotiation and Analytical Insights',
    conference:
      '2nd IEEE International Conference on Computing, Communication and Green Engineering (CCGE-2026)',
    organizer:
      'JSPM\u2019s Rajarshi Shahu College of Engineering, Pune, India, in association with IEEE Pune Section',
    dates: 'May 7\u20138, 2026',
    status: 'Paper Presented',
    domains: ['NLP', 'Machine Learning', 'Sentiment Analysis', 'E-commerce'],
    relatedProject: 'AI-Powered E-Commerce Sentiment & Price Negotiation System',
  },
]

/** Kept separate from confirmed presentations. Do not mark as published or accepted unless confirmed. */
export const research = {
  title: 'Intelligent Multimodal Skin Disease Detection and Clinical Decision Support Using AI',
  statusLabel: 'Research Work',
  relatedProject: 'DermaVision AI',
  /** Optional link to a paper or preprint. Leave empty to hide. */
  paperUrl: '',
}

/* -------------------------------------------------------------------------- */
/* Education and achievements                                                 */
/* -------------------------------------------------------------------------- */

export const education = {
  institution: 'Vishwakarma Institute of Technology (VIT)',
  location: 'Pune, India',
  degree: 'B.Tech Computer Engineering',
  period: 'Expected graduation 2028',
  /** Fill in once confirmed. Leave empty to hide. */
  cgpa: '8.33',
  /** Fill in once confirmed, e.g. { institution, program, period, score }. Leave null to hide. */
  diploma: {
    institution: "SVPM’s Institute of Technology",
    program: 'Diploma in Computer Engineering',
    period: '2022 – 2025',
    score: '94.46%',
  } as null | {
    institution: string
    program: string
    period: string
    score?: string
  },
}

/** Add hackathons and other confirmed achievements here. */
export const achievements: { title: string; description: string }[] = [
  {
    title: 'Katalyst',
    description: 'Participated in the Katalyst Toastmasters event, Tech-Talk event,developing public speaking and communication skills.',
  },
  {
    title: 'Hackathons',
    description: 'Collaborative coding, rapid prototyping and real-world problem solving.',
  },
  {
    title: 'Technical Competitions',
    description: 'Participated in technical competitions and collaborative engineering activities.',
  },
  {
    title: 'Algorithmic Problem Solving',
    description: 'Practicing data structures and algorithms on LeetCode.',
  },
]

/* -------------------------------------------------------------------------- */
/* Certifications (five completed courses)                                    */
/* -------------------------------------------------------------------------- */

export const certifications: Certification[] = [
  {
    title: 'IBM DevOps and Software Engineering',
    issuer: 'IBM',
    platform: 'Coursera',
    type: 'Professional Certificate \u00b7 15 courses',
    completed: 'October 13, 2026',
    skills: [
      'DevOps',
      'Docker',
      'Kubernetes',
      'CI/CD',
      'Cloud Computing',
      'Microservices',
      'Linux',
      'Git',
      'Python',
      'Flask',
    ],
    credentialUrl: 'https://coursera.org/verify/professional-cert/NQZXB2QR9M7J',
  },
  {
    title: 'Blockchain Revolution in Financial Services',
    issuer: 'INSEAD',
    platform: 'Coursera',
    type: 'Specialization \u00b7 4 courses',
    completed: 'October 11, 2026',
    skills: [
      'Blockchain',
      'Distributed Ledger Technology',
      'Cryptoassets',
      'DeFi',
      'Financial Services',
    ],
    credentialUrl: 'https://coursera.org/verify/specialization/D7N0FVLZ9GGB',
  },
  {
    title: 'The Complete SQL Bootcamp: Go from Zero to Hero',
    platform: 'Udemy',
    instructor: 'Jose Portilla, Pierian Training',
    duration: '9 hours',
    completed: 'January 23, 2026',
    skills: ['SQL', 'Database Management', 'Data Querying'],
    credentialUrl: 'https://ude.my/UC-3712c386-ff83-4b5a-93e8-0bfd1155698a',
    previewUrl: '/certificates/udemy-sql-bootcamp.pdf',
  },
  {
    title: 'The Complete Data Structures and Algorithms Course in Python',
    platform: 'Udemy',
    instructor: 'Elshad Karimov',
    duration: '46.5 hours',
    completed: 'March 26, 2026',
    skills: ['Python', 'Data Structures', 'Algorithms', 'Problem Solving'],
    credentialUrl: 'https://ude.my/UC-bf4a5c80-1510-4ae7-9d88-34fac9a98059',
    previewUrl: '/certificates/udemy-dsa-python.pdf',
  },
  {
    title: 'Modern JavaScript from the Beginning 2.0',
    platform: 'Udemy',
    instructor: 'Brad Traversy',
    duration: '40 hours',
    completed: 'August 31, 2026',
    skills: ['JavaScript', 'Web Development'],
    credentialUrl: 'https://ude.my/UC-f844086e-b583-4bdd-8c5f-1645f7afac25',
  },
]
