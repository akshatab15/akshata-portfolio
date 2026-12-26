import React, { useState, useMemo, useRef } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Download,
  ExternalLink,
  Code2,
  Database,
  Brain,
  BarChart3,
  Server,
  Layers,
  Award,
  BookOpen,
  GraduationCap,
  CheckCircle2,
  X,
  Menu,
  Upload,
  Send,
  ChevronRight,
  Sparkles,
  Terminal,
  ShieldCheck,
  Calendar,
  FileText,
  Trophy,
  Lock,
  Trash2,
  Plus,
  LogOut,
  Eye,
  MessageSquare,
  LayoutDashboard
} from 'lucide-react';

// Inline SVG brand icons (removed from latest lucide-react)
const Github = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const Linkedin = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

// --- VERIFIED DATA FROM AKSHATA BHOJE'S RESUMES & CERTIFICATES ---

const PROFILE = {
  name: "AKSHATA BHOJE",
  shortName: "Akshata Bhoje",
  slogan: "Building Ideas. Creating Solutions. Exploring Technology.",
  headline: "Python Developer | Backend Developer | Data Science Enthusiast",
  intro:
    "I am a Computer Science and Engineering (Data Science) student passionate about building practical software solutions, multi-agent AI systems, scalable backend applications, and data-driven analytics dashboards.",
  location: "Kolhapur, Maharashtra, India",
  email: "apbhoje1512@gmail.com",
  phone: "+91 7058382824",
  github: "https://github.com/akshatab15",
  linkedin: "https://www.linkedin.com/in/akshata-bhoje12/",
  collegeId: "DSE24127851",
  batch: "2024 – 2027 (Expected)",
  cgpa: "8.0 CGPA",
};

const SKILL_CATEGORIES = [
  {
    title: "Programming",
    icon: Terminal,
    color: "from-blue-500 to-cyan-400",
    skills: ["Python", "JavaScript", "SQL", "Java (Basic)"],
  },
  {
    title: "Python & Data Science",
    icon: BarChart3,
    color: "from-emerald-500 to-teal-400",
    skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Scikit-learn", "OpenPyXL", "Pydantic", "Power BI", "Excel"],
  },
  {
    title: "Backend",
    icon: Server,
    color: "from-violet-500 to-purple-400",
    skills: ["FastAPI", "Django", "Django REST Framework", "REST APIs", "WebSockets", "Node.js"],
  },
  {
    title: "Frontend",
    icon: Layers,
    color: "from-amber-500 to-orange-400",
    skills: ["HTML", "CSS", "JavaScript", "React", "React Native"],
  },
  {
    title: "Database",
    icon: Database,
    color: "from-sky-500 to-indigo-400",
    skills: ["MySQL", "PostgreSQL", "SQLite"],
  },
  {
    title: "AI & Machine Learning",
    icon: Brain,
    color: "from-fuchsia-500 to-pink-400",
    skills: ["Machine Learning", "Generative AI", "Multi-Agent Systems", "LLM Integration", "Transformers", "PyTorch", "NLTK", "TextBlob"],
  },
  {
    title: "Software Testing",
    icon: ShieldCheck,
    color: "from-green-500 to-emerald-400",
    skills: ["Selenium", "TestNG", "Maven", "Pytest", "Manual Testing", "Automation Testing"],
  },
  {
    title: "Tools",
    icon: Code2,
    color: "from-slate-400 to-zinc-300",
    skills: ["Git", "GitHub", "VS Code", "Postman", "MySQL Workbench", "Docker"],
  },
];

const PROJECTS = [
  // --- FEATURED PROJECTS (6) ---
  {
    id: "marketmind",
    title: "MarketMindAI",
    subtitle: "Multi-Agent AI Social Media Strategy System",
    categories: ["Python", "Backend", "Full Stack", "AI/ML"],
    description:
      "A full-stack AI marketing system in which six specialized AI agents collaborate to evaluate marketing strategies, debate ideas, assess risks, and generate platform-specific content.",
    problem:
      "Marketing teams spend significant time researching trends, checking brand safety, and drafting campaign content across fragmented tools.",
    solution:
      "Built an orchestrated multi-agent workflow powered by Groq LLM and Cloudflare Workers AI with live debate, human approval, and automated publishing.",
    features: [
      "Six specialized AI agents collaborating on campaign strategy",
      "Live AI debate via WebSockets & task orchestration",
      "AI-generated images via Cloudflare Workers AI",
      "Multi-platform content generation & human approval workflow",
      "Automated publishing through Bluesky using AT Protocol",
    ],
    tech: ["Python", "FastAPI", "React", "Groq LLM", "Cloudflare Workers AI", "SQLite", "SQLAlchemy", "WebSockets", "Bluesky AT Protocol"],
    contribution: "Full-stack architecture, multi-agent orchestration, WebSocket communication, and API integration.",
    github: "https://github.com/akshatab15/MarketMindAI",
    highlight: true,
  },
  {
    id: "cityflow",
    title: "CityFlow",
    subtitle: "Smart Municipal Issue Management Platform",
    categories: ["Python", "Backend", "Full Stack", "AI/ML"],
    description:
      "A civic technology platform that enables citizens to report municipal issues and helps administrators manage and monitor their resolution using AI.",
    problem:
      "Manual civic complaint tracking often leads to misrouted issues, slow resolutions, and lack of verification.",
    solution:
      "Developed a digital workflow with Google Gemini AI for issue detection and completion verification across mobile and web apps.",
    features: [
      "GPS-based issue reporting & AI issue detection",
      "Citizen and worker mobile applications (React Native & Expo)",
      "Admin dashboard with issue tracking & analytics",
      "AI completion verification & JWT authentication",
    ],
    tech: ["Python", "Django REST Framework", "React Native", "Expo", "React", "Google Gemini AI", "SQLite", "JWT"],
    contribution: "Backend REST APIs, Gemini AI integration, worker assignment workflow, and dashboard features.",
    github: "https://github.com/akshatab15/CityFlow",
    highlight: true,
  },
  {
    id: "bulk-cert-gen",
    title: "MyBulkCertificateGenerator",
    subtitle: "Bulk Certificate Generation & Verification API",
    categories: ["Python", "Backend", "Testing"],
    description:
      "A backend REST API that generates certificates in bulk, tracks background processing, and provides certificate verification using unique IDs and QR codes.",
    problem:
      "Organizations issuing hundreds of event or course certificates manually face formatting errors, slow workflows, and no easy verification.",
    solution:
      "Built a FastAPI service supporting CSV uploads, automated PDF/ZIP generation, background job tracking, and QR verification backed by 58 passing tests.",
    features: [
      "Bulk certificate generation from CSV upload",
      "Automated PDF rendering (ReportLab) & ZIP downloads",
      "QR-based certificate verification with unique IDs",
      "Background job tracking & 58 documented passing tests (Pytest)",
    ],
    tech: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "ReportLab", "Pydantic", "Pytest"],
    contribution: "Backend API design, PDF/QR generation pipeline, job tracking, and automated testing.",
    github: "https://github.com/akshatab15/MyBulkCertificateGenerator",
    highlight: true,
  },
  {
    id: "insightify",
    title: "Insightify",
    subtitle: "YouTube Comment Sentiment Analysis Platform (Collaborative)",
    categories: ["Python", "Backend", "Full Stack", "AI/ML", "Data Science"],
    description:
      "A collaborative analytics platform that analyzes YouTube comments and provides sentiment insights through web and mobile applications.",
    problem:
      "Content creators receive hundreds or thousands of comments and cannot manually gauge overall audience sentiment or feedback themes.",
    solution:
      "Engineered a Django, React, and React Native platform leveraging NLTK, TextBlob, PyTorch, and Transformers for automated sentiment analysis. (Team attribution preserved in README.)",
    features: [
      "YouTube comment analysis & sentiment classification",
      "NLP pipeline using NLTK, TextBlob, PyTorch & Transformers",
      "Interactive visualizations on web dashboard",
      "Companion mobile application (React Native)",
    ],
    tech: ["Python", "Django", "React", "React Native", "NLTK", "TextBlob", "PyTorch", "Transformers"],
    contribution: "Collaborative project — NLP sentiment analysis, Django APIs, and web/mobile integration.",
    github: "https://github.com/akshatab15/Insightify",
    highlight: true,
  },
  {
    id: "formulamates",
    title: "FormulaMate",
    subtitle: "Excel Formula Assistant (Rule-Based Matching Engine)",
    categories: ["Python", "Backend", "Full Stack", "Data Science", "Testing"],
    description:
      "A web application that helps users understand and discover Excel formulas through natural-language queries using a rule-based matching engine.",
    problem:
      "Non-technical and multilingual spreadsheet users struggle to find the right Excel formula syntax for their tasks.",
    solution:
      "Built a rule-based keyword matching engine (not LLM-based AI) with 79 predefined formulas across English, Hindi, and Marathi, backed by 33 passing tests.",
    features: [
      "79 predefined formulas with syntax & examples",
      "Rule-based English, Hindi & Marathi keyword matching",
      "Excel file analysis via OpenPyXL",
      "Formula comparison, playground & 33 documented passing tests",
    ],
    tech: ["Python", "FastAPI", "JavaScript", "HTML", "CSS", "OpenPyXL"],
    contribution: "End-to-end backend API, multilingual rule-based engine, and Excel analysis.",
    github: "https://github.com/akshatab15/FormulaMate",
    highlight: true,
  },
  {
    id: "iris-classification",
    title: "Iris Flower Classification",
    subtitle: "Machine Learning Based Iris Flower Classification",
    categories: ["Python", "AI/ML", "Data Science"],
    description:
      "A machine learning project that predicts Iris flower species using flower measurements with Logistic Regression.",
    problem:
      "Accurate botanical classification requires separating species cleanly from quantitative petal and sepal measurements.",
    solution:
      "Cleaned the dataset (150 original records → 149 after duplicate removal) and trained a Logistic Regression classifier achieving 93.33% accuracy.",
    features: [
      "Data cleaning: 150 original → 149 records after deduplication",
      "Exploratory visualization with Matplotlib & Seaborn",
      "Logistic Regression model achieving 93.33% accuracy",
    ],
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-learn", "Logistic Regression"],
    contribution: "Data preprocessing, visualization, model training, and evaluation.",
    github: "https://github.com/akshatab15/ATG_Iris-Flower-Classification",
    highlight: true,
  },
  // --- ADDITIONAL PROJECTS (5) ---
  {
    id: "stockpilot",
    title: "StockPilot",
    subtitle: "Inventory Management System (Rebranding & Docs)",
    categories: ["Full Stack"],
    description:
      "An inventory management system repository. Note: This repository documents a rebranding and documentation customization of an existing codebase.",
    problem:
      "Needed clear documentation and branding tailored for StockPilot deployment.",
    solution:
      "Customized branding and documentation for the existing .NET 10, Angular 20, PostgreSQL, and Docker codebase. Original application implementation is not claimed as my own.",
    features: [
      "Rebranding & documentation customization of existing codebase",
      "Modern stack: .NET 10, Angular 20, PostgreSQL, Docker",
      "Transparent attribution disclosed in repository README",
    ],
    tech: [".NET 10", "Angular 20", "PostgreSQL", "Docker"],
    contribution: "Rebranding and documentation customization only (existing codebase).",
    github: "https://github.com/akshatab15/StockPilot",
    highlight: false,
  },
  {
    id: "notesflow",
    title: "NotesFlow",
    subtitle: "Personal Notes Management System",
    categories: ["Full Stack", "Backend"],
    description:
      "A web-based personal notes management system with user authentication, full CRUD operations, search, and PDF attachments.",
    problem:
      "Users need a lightweight, searchable workspace to organize notes alongside supporting PDF documents.",
    solution:
      "Built a PHP and MySQL application styled with Tailwind CSS supporting authenticated note management and file attachments.",
    features: [
      "User authentication & session handling",
      "Notes CRUD operations & keyword search",
      "PDF attachment upload and management",
    ],
    tech: ["PHP", "MySQL", "HTML", "Tailwind CSS", "JavaScript"],
    contribution: "Full-stack implementation, database schema, and Tailwind UI.",
    github: "https://github.com/akshatab15/NotesFlow",
    highlight: false,
  },
  {
    id: "login-testing-automation",
    title: "Login Page Testing Automation",
    subtitle: "Selenium & TestNG Automation Suite",
    categories: ["Testing"],
    description:
      "Automated testing framework covering login page validation using Java 17, Selenium, TestNG, Maven, and the Page Object Model.",
    problem:
      "Manual regression testing of authentication flows is repetitive and prone to oversight.",
    solution:
      "Authored 15 manual test cases and 8 automated tests using Page Object Model with screenshots and test reports.",
    features: [
      "15 manual test cases & 8 automated TestNG tests",
      "Page Object Model (POM) architecture",
      "Automated screenshots and HTML test reports",
    ],
    tech: ["Java 17", "Selenium", "TestNG", "Maven"],
    contribution: "Test case design, Selenium automation scripts, and reporting.",
    github: "https://github.com/akshatab15/Login-Page-Testing-Automation",
    highlight: false,
  },
  {
    id: "unemployment-analysis",
    title: "Unemployment Analysis with Python",
    subtitle: "State-Wise & COVID-19 Impact Data Analysis",
    categories: ["Python", "Data Science"],
    description:
      "Exploratory data analysis examining unemployment trends across Indian states, rural vs. urban splits, and the impact of COVID-19.",
    problem:
      "Understanding regional and pandemic-era unemployment shifts requires structured visual analysis.",
    solution:
      "Analyzed historical unemployment records with Pandas and NumPy, visualizing trends via Matplotlib and Seaborn.",
    features: [
      "State-wise unemployment trend analysis",
      "Rural vs. Urban comparison",
      "COVID-19 impact analysis & visualizations",
    ],
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    contribution: "Data cleaning, EDA, and comparative visualizations.",
    github: "https://github.com/akshatab15/ATG_Unemployment-Analysis-with-Python",
    highlight: false,
  },
];

const CERTIFICATIONS = [
  {
    id: "oracle-ai",
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle University",
    date: "September 16, 2025",
    validUntil: "September 16, 2027",
    credentialId: "102657612OCI25AICFA",
    category: "AI/ML",
    badge: "Oracle Certified",
    color: "from-red-500/20 to-orange-500/20 border-red-500/30",
    accent: "text-red-400",
    verifyUrl: null,
  },
  {
    id: "aws-data-eng",
    title: "AWS Academy Graduate – AWS Academy Data Engineering",
    issuer: "AWS Academy",
    date: "September 10, 2025",
    duration: "40 Hours",
    category: "Cloud Computing",
    badge: "Digital Badge",
    color: "from-amber-500/20 to-orange-500/20 border-amber-500/30",
    accent: "text-amber-400",
    verifyUrl: "https://www.credly.com/go/u8Qw1gB5",
  },
  {
    id: "aws-cloud",
    title: "AWS Academy Graduate – AWS Academy Cloud Foundations",
    issuer: "AWS Academy",
    date: "August 30, 2025",
    duration: "20 Hours",
    category: "Cloud Computing",
    badge: "Digital Badge",
    color: "from-cyan-500/20 to-blue-500/20 border-cyan-500/30",
    accent: "text-cyan-400",
    verifyUrl: "https://www.credly.com/go/ueG7K3CS",
  },
  {
    id: "aicte-data-eng",
    title: "Data Engineering Virtual Internship (10 Weeks)",
    issuer: "AICTE – EduSkills (AWS Academy Curriculum)",
    date: "July – September 2025",
    credentialId: "fc9338bcf83816127004f5579a47c3a2",
    category: "Data Science",
    badge: "Virtual Internship",
    color: "from-blue-500/20 to-indigo-500/20 border-blue-500/30",
    accent: "text-blue-400",
    verifyUrl: null,
  },
  {
    id: "aicte-aiml",
    title: "AI-ML Virtual Internship (10 Weeks)",
    issuer: "AICTE – EduSkills (Supported by Google for Developers)",
    date: "Oct – Dec 2024",
    credentialId: "631281e84ddaa290805d108afc0c08b3",
    category: "AI/ML",
    badge: "Virtual Internship",
    color: "from-violet-500/20 to-purple-500/20 border-violet-500/30",
    accent: "text-violet-400",
    verifyUrl: null,
  },
  {
    id: "cisco-python",
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy & OpenEDG Python Institute",
    date: "November 9, 2024",
    category: "Programming",
    badge: "Verified Badge",
    color: "from-sky-500/20 to-blue-500/20 border-sky-500/30",
    accent: "text-sky-400",
    verifyUrl: null,
  },
  {
    id: "simplilearn-dsa",
    title: "Become Job-Ready in Coding: Basics of Data Structures & Algorithms",
    issuer: "Simplilearn SkillUp",
    date: "November 6, 2024",
    credentialId: "7528482",
    category: "Programming",
    badge: "Certificate",
    color: "from-emerald-500/20 to-teal-500/20 border-emerald-500/30",
    accent: "text-emerald-400",
    verifyUrl: null,
  },
  {
    id: "prarambha-2nd",
    title: "Prarambha Mini Hackathon – 2nd Rank (CleanConnect)",
    issuer: "DKTE Society's Textile & Engineering Institute (DSSA)",
    date: "August 30, 2025",
    category: "Other",
    badge: "2nd Place Winner",
    color: "from-yellow-500/20 to-amber-500/20 border-yellow-500/30",
    accent: "text-yellow-400",
    verifyUrl: null,
  },
  {
    id: "ijircce-notiflex",
    title: "Research Paper Publication: \"Notiflex\"",
    issuer: "IJIRCCE (Vol. 12, Issue 2 | Impact Factor: 8.379)",
    date: "February 2024",
    credentialId: "e-ISSN: 2320-9801",
    category: "Other",
    badge: "Publication",
    color: "from-indigo-500/20 to-violet-500/20 border-indigo-500/30",
    accent: "text-indigo-400",
    verifyUrl: null,
  },
  {
    id: "sheinspires-2",
    title: "SheInspires 2.0 AI Hackathon",
    issuer: "RPG Foundation & Zensar Learning Academy",
    date: "March 16, 2026",
    category: "AI/ML",
    badge: "Hackathon",
    color: "from-pink-500/20 to-rose-500/20 border-pink-500/30",
    accent: "text-pink-400",
    verifyUrl: null,
  },
  {
    id: "codekshetra-2k26",
    title: "Tech-Symposium 2K26 – Codekshetra",
    issuer: "DKTE Society's Textile & Engineering Institute (IEEE)",
    date: "March 7, 2026",
    category: "Programming",
    badge: "National Event",
    color: "from-blue-500/20 to-cyan-500/20 border-blue-500/30",
    accent: "text-blue-400",
    verifyUrl: null,
  },
  {
    id: "gtt-hackathon",
    title: "Hackathon 2025 – Active Participation",
    issuer: "GTT Data Intelligence",
    date: "April 17, 2025",
    category: "Data Science",
    badge: "Hackathon",
    color: "from-teal-500/20 to-emerald-500/20 border-teal-500/30",
    accent: "text-teal-400",
    verifyUrl: null,
  },
  {
    id: "qts-fullstack",
    title: "Industrial Training: Full Stack Development (36 Days)",
    issuer: "Qualitas Techno Solutions",
    date: "June 7 – July 22, 2023",
    category: "Programming",
    badge: "Industrial Training",
    color: "from-blue-600/20 to-indigo-600/20 border-blue-500/30",
    accent: "text-blue-300",
    verifyUrl: null,
  },
  {
    id: "simplilearn-selenium",
    title: "Introduction to Selenium",
    issuer: "Simplilearn SkillUp",
    date: "October 23, 2023",
    credentialId: "4596532",
    category: "Programming",
    badge: "Testing",
    color: "from-green-500/20 to-emerald-500/20 border-green-500/30",
    accent: "text-green-400",
    verifyUrl: null,
  },
  {
    id: "devtown-aws",
    title: "Python & Artificial Intelligence Bootcamp (7 Days)",
    issuer: "DevTown & AWS Community Builders",
    date: "2023",
    credentialId: "1T5MAW",
    category: "AI/ML",
    badge: "Bootcamp",
    color: "from-orange-500/20 to-amber-500/20 border-orange-500/30",
    accent: "text-orange-400",
    verifyUrl: "https://cert.devtown.in.tech/verify/1T5MAW",
  },
  {
    id: "devtown-gdsc",
    title: "Python & Artificial Intelligence Bootcamp (GDSC KIIT)",
    issuer: "DevTown & GDSC KIIT Chapter",
    date: "2023",
    credentialId: "Z1FDzLY",
    category: "AI/ML",
    badge: "Bootcamp",
    color: "from-sky-500/20 to-cyan-500/20 border-sky-500/30",
    accent: "text-sky-400",
    verifyUrl: "https://cert.devtown.in.tech/verify/Z1FDzLY",
  },
  {
    id: "devtown-mlsa",
    title: "Python & Artificial Intelligence Bootcamp (MLSA & GDSC KIIT)",
    issuer: "DevTown, MLSA KIIT & GDSC KIIT",
    date: "July 2023",
    credentialId: "117Jyh",
    category: "AI/ML",
    badge: "Bootcamp",
    color: "from-violet-500/20 to-indigo-500/20 border-violet-500/30",
    accent: "text-violet-400",
    verifyUrl: "https://cert.devtown.in.tech/verify/117Jyh",
  },
  {
    id: "msme-android",
    title: "Android App Development Workshop",
    issuer: "MSME-Technology Development Centre (PPDC), Agra",
    date: "March 23–25, 2023",
    credentialId: "Reg No: 165935",
    category: "Other",
    badge: "Govt. Workshop",
    color: "from-slate-500/20 to-zinc-500/20 border-slate-500/30",
    accent: "text-slate-300",
    verifyUrl: null,
  },
  {
    id: "svl-iot",
    title: "Introduction to Internet of Things (IoT)",
    issuer: "SVL Automations (at DKTE's YCP)",
    date: "August 28, 2023",
    category: "Other",
    badge: "Hands-on Training",
    color: "from-cyan-600/20 to-teal-600/20 border-cyan-500/30",
    accent: "text-cyan-300",
    verifyUrl: null,
  },
];

const EXPERIENCE = [
  {
    role: "Training and Placement Coordinator",
    organization: "D.Y. Patil College of Engineering & Technology, Kolhapur",
    duration: "2 Years",
    type: "Leadership",
    points: [
      "Coordinated training and placement activities for 100+ students.",
      "Facilitated seamless communication between students and corporate recruiters.",
      "Supported execution of placement drives, mock interviews, and readiness initiatives.",
    ],
  },
  {
    role: "Data Engineering Virtual Intern",
    organization: "AICTE – EduSkills (AWS Academy)",
    duration: "Jul 2025 – Sep 2025",
    type: "Virtual Internship",
    points: [
      "Completed a 10-week structured internship curriculum powered by AWS Academy.",
      "Gained practical exposure to cloud data engineering pipelines and storage architectures.",
    ],
  },
  {
    role: "AI-ML Virtual Intern",
    organization: "AICTE – EduSkills (Google for Developers)",
    duration: "Oct 2024 – Dec 2024",
    type: "Virtual Internship",
    points: [
      "Completed a 10-week AI-ML program supported by the India Edu Program.",
      "Strengthened foundational machine learning, Python, and applied AI concepts.",
    ],
  },
  {
    role: "Web Development Intern",
    organization: "Qualitas Techno Solutions, Kolhapur",
    duration: "Jun 2023 – Jul 2023",
    type: "Internship",
    points: [
      "Developed responsive web applications using HTML, CSS, JavaScript, and Node.js.",
      "Performed application testing, debugging, and issue resolution.",
      "Collaborated with team members using Git version control.",
    ],
  },
  {
    role: "Technical & Event Management Team Member",
    organization: "College Technical Committees",
    duration: "Ongoing",
    type: "Campus Leadership",
    points: [
      "Contributed to planning and execution of 10+ technical events and coding competitions.",
      "Supported coordination, communication, and logistics for 10+ college events.",
    ],
  },
];

const EDUCATION = [
  {
    degree: "B.Tech in Computer Science and Engineering (Data Science)",
    institution: "D.Y. Patil College of Engineering and Technology, Kolhapur",
    period: "2024 – 2027 (Expected)",
    score: "8.0 CGPA",
    details: "Autonomous Institute | Focus: Data Science, Generative AI, Backend Systems, DBMS, DSA",
  },
  {
    degree: "Diploma in Computer Science and Engineering",
    institution: "DKTE's Yashwantrao Chavan Polytechnic, Ichalkaranji",
    period: "2021 – 2024",
    score: "79.83%",
    details: "Strong foundation in programming, software engineering, SQL, and web technologies.",
  },
];

const NAV_ITEMS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Achievements", id: "achievements" },
  { label: "Certifications", id: "certifications" },
  { label: "Education", id: "education" },
  { label: "Resumes", id: "resumes" },
  { label: "Contact", id: "contact" },
];

const RESUME_TRACKS = [
  {
    title: "Full Stack Developer Resume",
    filename: "Akshata_Full_Stack_Developer_Resume.pdf",
    focus: "End-to-end web development with Python, FastAPI, Django REST Framework, React, and AI API integrations.",
    highlights: ["FastAPI", "Django REST", "React", "WebSockets", "MySQL"],
  },
  {
    title: "AI Engineer Resume",
    filename: "Akshata_AI_Resume.pdf",
    focus: "Generative AI, multi-agent systems, LLM orchestration, NLP, and sentiment analysis.",
    highlights: ["Groq API", "Gemini API", "AI Agents", "PyTorch", "Transformers"],
  },
  {
    title: "Software Developer Resume",
    filename: "Akshata_Bhoje_Software_Developer_Resume.pdf",
    focus: "Core software engineering, Python, JavaScript, REST APIs, OOP, DSA, and DBMS.",
    highlights: ["Python", "JavaScript", "REST APIs", "DSA", "SQL"],
  },
  {
    title: "Data Analyst Resume",
    filename: "Akshata_Bhoje_Data_Analyst_Resume.pdf",
    focus: "Data cleaning, exploratory data analysis, SQL querying, and interactive Power BI dashboards.",
    highlights: ["Python", "SQL", "Power BI", "Pandas", "Excel"],
  },
];

const ACHIEVEMENTS = [
  {
    title: "2nd Place – Prarambha Mini Hackathon",
    org: "DKTE Society's Textile & Engineering Institute (DSSA)",
    date: "August 30, 2025",
    description:
      "Secured 2nd Rank for developing CleanConnect, recognized for teamwork, innovation, and impactful problem-solving.",
    badge: "Hackathon Winner",
    icon: Trophy,
    accent: "text-yellow-400",
    border: "border-yellow-500/30 bg-yellow-500/5",
  },
  {
    title: 'Published Research Paper: "Notiflex"',
    org: "IJIRCCE — Vol. 12, Issue 2 (Impact Factor: 8.379)",
    date: "February 2024",
    description:
      "Published peer-reviewed research on a customized notification management system built with Visual Basic .NET and SQL (e-ISSN: 2320-9801).",
    badge: "Publication",
    icon: BookOpen,
    accent: "text-indigo-400",
    border: "border-indigo-500/30 bg-indigo-500/5",
  },
  {
    title: "Training and Placement Coordinator",
    org: "D.Y. Patil College of Engineering & Technology, Kolhapur",
    date: "2 Years",
    description:
      "Coordinated training and placement activities for 100+ students and facilitated communication between students and recruiters.",
    badge: "Leadership",
    icon: Award,
    accent: "text-emerald-400",
    border: "border-emerald-500/30 bg-emerald-500/5",
  },
  {
    title: "Oracle Certified AI Foundations Associate",
    org: "Oracle Cloud Infrastructure 2025",
    date: "September 16, 2025",
    description:
      "Earned industry-recognized certification (Credential ID: 102657612OCI25AICFA), valid through September 2027.",
    badge: "Global Certification",
    icon: ShieldCheck,
    accent: "text-red-400",
    border: "border-red-500/30 bg-red-500/5",
  },
];

export default function App() {
  const [viewMode, setViewMode] = useState("portfolio"); // "portfolio" | "admin"
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminCreds, setAdminCreds] = useState({ username: "", password: "" });
  const [adminError, setAdminError] = useState("");
  const [adminTab, setAdminTab] = useState("messages"); // "messages" | "projects" | "certificates"

  const [projects, setProjects] = useState(PROJECTS);
  const [certificates, setCertificates] = useState(CERTIFICATIONS);
  const [messages, setMessages] = useState([
    {
      id: "msg-1",
      name: "Sample Recruiter",
      email: "recruiter@example.com",
      subject: "Backend Developer Opportunity",
      message: "Hi Akshata, we reviewed your MarketMind AI and CityFlow projects and would love to schedule an interview.",
      date: "Dec 26, 2026",
    },
  ]);
  const [newProject, setNewProject] = useState({ title: "", subtitle: "", description: "", tech: "" });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState("All");
  const [certFilter, setCertFilter] = useState("All");
  const [selectedCert, setSelectedCert] = useState(null);
  const [profileImage, setProfileImage] = useState(null);
  const [formState, setFormState] = useState({ name: "", email: "", subject: "", message: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const fileInputRef = useRef(null);

  const projectCategories = ["All", "Python", "Backend", "Full Stack", "AI/ML", "Data Science", "Testing"];
  const certCategories = ["All", "AI/ML", "Cloud Computing", "Data Science", "Programming", "Other"];

  const filteredProjects = useMemo(() => {
    if (projectFilter === "All") return projects;
    return projects.filter((p) => p.categories.includes(projectFilter));
  }, [projectFilter, projects]);

  const filteredCerts = useMemo(() => {
    if (certFilter === "All") return certificates;
    return certificates.filter((c) => c.category === certFilter);
  }, [certFilter, certificates]);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setProfileImage(ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const entry = {
      id: `msg-${Date.now()}`,
      name: formState.name,
      email: formState.email,
      subject: formState.subject,
      message: formState.message,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    };
    setMessages((prev) => [entry, ...prev]);
    setFormState({ name: "", email: "", subject: "", message: "" });
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminCreds.username.trim() && adminCreds.password.trim()) {
      setIsAdminLoggedIn(true);
      setAdminError("");
    } else {
      setAdminError("Enter any non-empty username & password for the local preview.");
    }
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!newProject.title.trim()) return;
    setProjects((prev) => [
      {
        id: `proj-${Date.now()}`,
        title: newProject.title,
        subtitle: newProject.subtitle || "Full-Stack Project",
        categories: ["Python", "Backend"],
        description: newProject.description || "Added via Admin Dashboard.",
        problem: "Defined in project specification.",
        solution: "Implemented with scalable architecture.",
        features: ["Created via Admin Panel"],
        tech: newProject.tech ? newProject.tech.split(",").map((s) => s.trim()) : ["Python", "FastAPI"],
        contribution: "Full-Stack Development",
        github: PROFILE.github,
        highlight: false,
      },
      ...prev,
    ]);
    setNewProject({ title: "", subtitle: "", description: "", tech: "" });
  };

  const scrollTo = (id) => {
    setViewMode("portfolio");
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 50);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#0B1020] text-[#F5F7FA] font-sans selection:bg-[#9B8CFF]/30 selection:text-white">
      {/* Background decorative glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-[34rem] h-[34rem] bg-[#648CFF]/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-40 w-[32rem] h-[32rem] bg-[#9B8CFF]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-[28rem] h-[28rem] bg-indigo-600/10 rounded-full blur-3xl" />
      </div>

      {/* Navigation Bar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#0B1020]/85 border-b border-slate-800/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button
            onClick={() => scrollTo("home")}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#648CFF] to-[#9B8CFF] flex items-center justify-center shadow-lg shadow-[#648CFF]/20 font-bold text-white text-sm">
              AB
            </div>
            <span className="font-semibold tracking-wide text-white group-hover:text-[#648CFF] transition-colors">
              Akshata<span className="text-[#9B8CFF]">.dev</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="px-3.5 py-2 text-sm text-[#A6B0C3] hover:text-white rounded-lg hover:bg-[#121827] transition-all"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => setViewMode(viewMode === "admin" ? "portfolio" : "admin")}
              className={`px-3 py-2 text-xs font-medium rounded-lg border flex items-center gap-1.5 transition-all ${
                viewMode === "admin"
                  ? "bg-[#9B8CFF]/20 border-[#9B8CFF]/50 text-white"
                  : "bg-[#121827] border-slate-700/80 text-[#A6B0C3] hover:text-white"
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              {viewMode === "admin" ? "Portfolio" : "Admin"}
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="ml-1 px-4 py-2 text-sm font-medium rounded-lg bg-gradient-to-r from-[#648CFF] to-[#9B8CFF] text-white hover:opacity-90 transition-all shadow-lg shadow-[#648CFF]/20"
            >
              Hire Me
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-300 hover:bg-slate-800"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#121827] border-b border-slate-800 px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="block w-full text-left px-3 py-2.5 text-sm text-[#A6B0C3] hover:text-white hover:bg-slate-800/60 rounded-lg"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                setViewMode(viewMode === "admin" ? "portfolio" : "admin");
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-3 py-2.5 text-sm text-[#9B8CFF] hover:bg-slate-800/60 rounded-lg font-medium"
            >
              {viewMode === "admin" ? "← Back to Portfolio" : "Admin Dashboard"}
            </button>
          </div>
        )}
      </header>

      {viewMode === "admin" ? (
        <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {!isAdminLoggedIn ? (
            <div className="max-w-md mx-auto p-8 rounded-2xl bg-[#121827] border border-slate-800 shadow-2xl space-y-6">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 mx-auto rounded-2xl bg-[#648CFF]/15 border border-[#648CFF]/30 flex items-center justify-center">
                  <Lock className="w-6 h-6 text-[#648CFF]" />
                </div>
                <h2 className="text-2xl font-bold text-white">Admin Dashboard</h2>
                <p className="text-xs text-[#A6B0C3]">
                  Preview login — connected to FastAPI JWT auth in production.
                </p>
              </div>
              <form onSubmit={handleAdminLogin} className="space-y-4">
                <div>
                  <label className="block text-xs text-[#A6B0C3] mb-1">Username</label>
                  <input
                    type="text"
                    required
                    value={adminCreds.username}
                    onChange={(e) => setAdminCreds({ ...adminCreds, username: e.target.value })}
                    placeholder="admin"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0B1020] border border-slate-700 text-sm text-white focus:outline-none focus:border-[#648CFF]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A6B0C3] mb-1">Password</label>
                  <input
                    type="password"
                    required
                    value={adminCreds.password}
                    onChange={(e) => setAdminCreds({ ...adminCreds, password: e.target.value })}
                    placeholder="••••••••"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0B1020] border border-slate-700 text-sm text-white focus:outline-none focus:border-[#648CFF]"
                  />
                </div>
                {adminError && <p className="text-xs text-red-400">{adminError}</p>}
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#648CFF] to-[#9B8CFF] text-white font-semibold text-sm hover:opacity-90 transition-all"
                >
                  Sign In to Dashboard
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
                <div>
                  <h2 className="text-2xl font-bold text-white">Portfolio Admin Console</h2>
                  <p className="text-sm text-[#A6B0C3]">Manage contact messages, projects, and certificates.</p>
                </div>
                <button
                  onClick={() => setIsAdminLoggedIn(false)}
                  className="px-4 py-2 rounded-lg bg-[#121827] border border-slate-700 text-xs text-slate-300 hover:text-white flex items-center gap-2 self-start"
                >
                  <LogOut className="w-3.5 h-3.5" /> Sign Out
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { id: "messages", label: `Messages (${messages.length})`, icon: MessageSquare },
                  { id: "projects", label: `Projects (${projects.length})`, icon: Code2 },
                  { id: "certificates", label: `Certificates (${certificates.length})`, icon: Award },
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setAdminTab(tab.id)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-all ${
                        adminTab === tab.id
                          ? "bg-gradient-to-r from-[#648CFF] to-[#9B8CFF] text-white"
                          : "bg-[#121827] border border-slate-800 text-[#A6B0C3] hover:text-white"
                      }`}
                    >
                      <Icon className="w-4 h-4" /> {tab.label}
                    </button>
                  );
                })}
              </div>

              {adminTab === "messages" && (
                <div className="space-y-4">
                  {messages.length === 0 ? (
                    <div className="p-8 text-center rounded-2xl bg-[#121827] border border-slate-800 text-[#A6B0C3] text-sm">
                      No contact messages yet.
                    </div>
                  ) : (
                    messages.map((m) => (
                      <div key={m.id} className="p-5 rounded-2xl bg-[#121827] border border-slate-800 flex flex-col sm:flex-row justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-white">{m.name}</span>
                            <span className="text-xs text-[#648CFF]">{m.email}</span>
                            <span className="text-xs text-slate-500">• {m.date}</span>
                          </div>
                          <div className="text-sm font-medium text-[#9B8CFF]">{m.subject}</div>
                          <p className="text-sm text-[#A6B0C3]">{m.message}</p>
                        </div>
                        <button
                          onClick={() => setMessages((prev) => prev.filter((x) => x.id !== m.id))}
                          className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 self-start shrink-0"
                          aria-label="Delete message"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              )}

              {adminTab === "projects" && (
                <div className="space-y-6">
                  <form onSubmit={handleAddProject} className="p-5 rounded-2xl bg-[#121827] border border-slate-800 grid sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Project Title"
                      value={newProject.title}
                      onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                      className="px-4 py-2 rounded-xl bg-[#0B1020] border border-slate-700 text-sm text-white"
                    />
                    <input
                      type="text"
                      placeholder="Subtitle"
                      value={newProject.subtitle}
                      onChange={(e) => setNewProject({ ...newProject, subtitle: e.target.value })}
                      className="px-4 py-2 rounded-xl bg-[#0B1020] border border-slate-700 text-sm text-white"
                    />
                    <input
                      type="text"
                      placeholder="Tech stack (comma-separated)"
                      value={newProject.tech}
                      onChange={(e) => setNewProject({ ...newProject, tech: e.target.value })}
                      className="px-4 py-2 rounded-xl bg-[#0B1020] border border-slate-700 text-sm text-white"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#648CFF] to-[#9B8CFF] text-white text-sm font-semibold flex items-center justify-center gap-2"
                    >
                      <Plus className="w-4 h-4" /> Add Project
                    </button>
                  </form>
                  <div className="grid md:grid-cols-2 gap-4">
                    {projects.map((p) => (
                      <div key={p.id} className="p-4 rounded-xl bg-[#121827] border border-slate-800 flex items-center justify-between gap-3">
                        <div>
                          <div className="font-semibold text-white text-sm">{p.title}</div>
                          <div className="text-xs text-[#A6B0C3]">{p.subtitle}</div>
                        </div>
                        <button
                          onClick={() => setProjects((prev) => prev.filter((x) => x.id !== p.id))}
                          className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {adminTab === "certificates" && (
                <div className="grid sm:grid-cols-2 gap-4">
                  {certificates.map((c) => (
                    <div key={c.id} className="p-4 rounded-xl bg-[#121827] border border-slate-800 flex items-center justify-between gap-3">
                      <div>
                        <div className="font-semibold text-white text-sm">{c.title}</div>
                        <div className="text-xs text-[#A6B0C3]">{c.issuer} • {c.date}</div>
                      </div>
                      <button
                        onClick={() => setCertificates((prev) => prev.filter((x) => x.id !== c.id))}
                        className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      ) : (
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HERO SECTION */}
        <section id="home" className="pt-14 pb-20 lg:pt-20 lg:pb-28 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-xs font-medium text-blue-300">
              <Sparkles className="w-3.5 h-3.5 text-violet-400" />
              {PROFILE.slogan}
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
                {PROFILE.name}
              </h1>
              <p className="text-lg sm:text-xl font-medium bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent">
                {PROFILE.headline}
              </p>
            </div>

            <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl">
              {PROFILE.intro}
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 max-w-md pt-2">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <div className="text-xl font-bold text-white">8.0</div>
                <div className="text-xs text-slate-400">B.Tech CGPA</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <div className="text-xl font-bold text-white">6+</div>
                <div className="text-xs text-slate-400">Core Projects</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <div className="text-xl font-bold text-white">19</div>
                <div className="text-xs text-slate-400">Certifications</div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 pt-3">
              <button
                onClick={() => scrollTo("projects")}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-semibold text-sm flex items-center gap-2 shadow-lg shadow-blue-500/20 transition-all"
              >
                View My Projects <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-sm flex items-center gap-2 transition-all"
              >
                <Mail className="w-4 h-4 text-blue-400" /> Contact Me
              </button>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-300 hover:text-white text-sm flex items-center gap-2 transition-all"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-300 hover:text-blue-400 text-sm flex items-center gap-2 transition-all"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-300 hover:text-emerald-400 text-sm flex items-center gap-2 transition-all"
              >
                <Mail className="w-4 h-4" /> {PROFILE.email}
              </a>
            </div>
          </div>

          {/* Profile Photo Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group w-72 sm:w-80 lg:w-[22rem]">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-blue-500 via-indigo-500 to-violet-600 opacity-40 blur-lg group-hover:opacity-65 transition-opacity" />
              <div className="relative rounded-3xl bg-[#0d1323] border border-slate-700/70 p-4 shadow-2xl">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-slate-900/90 border border-slate-800 relative">
                  <img
                    src="/profile.jpg"
                    alt={PROFILE.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-slate-400 px-1">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-violet-400" /> Maharashtra, India
                  </span>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    2027 Batch
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-16 border-t border-slate-800/60">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-widest uppercase text-blue-400 mb-2">About Me</p>
              <h2 className="text-3xl font-bold text-white">Engineering Practical, Intelligent Solutions</h2>
            </div>
            <div className="lg:col-span-8 space-y-5 text-slate-300 leading-relaxed">
              <p>
                I am a final-year <strong className="text-white">B.Tech Computer Science and Engineering (Data Science)</strong> student
                at D.Y. Patil College of Engineering and Technology, Kolhapur (CGPA: 8.0), having previously completed my
                <strong className="text-white"> Diploma in CSE</strong> from DKTE's Yashwantrao Chavan Polytechnic with 79.83%.
              </p>
              <p>
                My technical journey bridges <strong className="text-blue-300">full-stack backend engineering</strong> (Python, FastAPI, Django REST Framework, React)
                with <strong className="text-violet-300">Generative AI, multi-agent systems, and data analytics</strong> (Groq API, Google Gemini API, PyTorch, Pandas, SQL, Power BI).
                I enjoy taking real-world problems—from civic issue management to multilingual spreadsheet assistance—and turning them into clean, reliable software.
              </p>
              <p>
                Beyond coding, I have served as a <strong className="text-white">Training and Placement Coordinator for 2 years</strong>,
                supporting placement initiatives for 100+ students while actively contributing to technical and event management teams across 10+ campus events.
              </p>
            </div>
          </div>
        </section>

        {/* TECHNICAL SKILLS SECTION */}
        <section id="skills" className="py-16 border-t border-slate-800/60">
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-violet-400 mb-2">Technical Stack</p>
            <h2 className="text-3xl font-bold text-white">Skills & Technologies</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILL_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.title}
                  className="p-6 rounded-2xl bg-[#0d1323]/80 border border-slate-800 hover:border-slate-700 transition-all group"
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} p-[1px] mb-4`}>
                    <div className="w-full h-full rounded-xl bg-[#0d1323] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-3">{cat.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 text-xs rounded-lg bg-slate-900/90 border border-slate-800 text-slate-300 group-hover:border-slate-700 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-16 border-t border-slate-800/60">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-blue-400 mb-2">Portfolio Showcase</p>
              <h2 className="text-3xl font-bold text-white">Featured Projects</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {projectCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setProjectFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    projectFilter === cat
                      ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-md shadow-blue-500/20"
                      : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="rounded-2xl bg-[#0d1323]/90 border border-slate-800 hover:border-violet-500/40 transition-all p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                          {project.title}
                        </h3>
                        {project.highlight && (
                          <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-violet-500/15 text-violet-300 border border-violet-500/30">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-blue-300/90 mt-0.5">{project.subtitle}</p>
                    </div>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600 transition-colors shrink-0"
                      aria-label={`${project.title} GitHub`}
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed mb-4">{project.description}</p>

                  <div className="space-y-2 mb-4 text-xs">
                    <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800/80">
                      <span className="text-slate-400 font-semibold">Problem: </span>
                      <span className="text-slate-300">{project.problem}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800/80">
                      <span className="text-blue-400 font-semibold">Solution: </span>
                      <span className="text-slate-300">{project.solution}</span>
                    </div>
                  </div>

                  <ul className="space-y-1.5 mb-5">
                    {project.features.map((feat, i) => (
                      <li key={i} className="text-xs text-slate-400 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-blue-500/10 text-blue-300 border border-blue-500/20"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 text-xs">
                    <span className="text-slate-500">Role: {project.contribution.split(",")[0]}</span>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1"
                    >
                      View Repo <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE & LEADERSHIP SECTION */}
        <section id="experience" className="py-16 border-t border-slate-800/60">
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-violet-400 mb-2">Career & Leadership</p>
            <h2 className="text-3xl font-bold text-white">Internships & Experience</h2>
          </div>

          <div className="relative space-y-6 before:absolute before:inset-y-0 before:left-4 sm:before:left-6 before:w-px before:bg-slate-800">
            {EXPERIENCE.map((exp, idx) => (
              <div key={idx} className="relative pl-12 sm:pl-16">
                <div className="absolute left-2 sm:left-4 top-1.5 w-4 h-4 rounded-full bg-[#070b14] border-2 border-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.5)]" />
                <div className="p-6 rounded-2xl bg-[#0d1323]/80 border border-slate-800 hover:border-slate-700 transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                      <p className="text-sm text-blue-300">{exp.organization}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="px-2.5 py-1 text-[11px] rounded-full bg-violet-500/15 text-violet-300 border border-violet-500/30">
                        {exp.type}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> {exp.duration}
                      </span>
                    </div>
                  </div>
                  <ul className="space-y-1.5">
                    {exp.points.map((pt, i) => (
                      <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                        <ChevronRight className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS & PUBLICATION SECTION */}
        <section id="achievements" className="py-16 border-t border-slate-800/60">
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-blue-400 mb-2">Recognition & Impact</p>
            <h2 className="text-3xl font-bold text-white">Achievements & Publications</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {ACHIEVEMENTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className={`p-6 rounded-2xl border ${item.border} backdrop-blur-sm hover:-translate-y-1 transition-all flex flex-col justify-between gap-4`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-950/70 ${item.accent}`}>
                        {item.badge}
                      </span>
                      <Icon className={`w-5 h-5 ${item.accent}`} />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                    <p className="text-xs text-blue-300 mb-2">{item.org}</p>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
                  </div>
                  <div className="pt-3 border-t border-white/10 text-xs text-slate-400 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> {item.date}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CERTIFICATIONS & ACHIEVEMENTS GALLERY */}
        <section id="certifications" className="py-16 border-t border-slate-800/60">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-blue-400 mb-2">
                Verified Credentials ({CERTIFICATIONS.length})
              </p>
              <h2 className="text-3xl font-bold text-white">Certifications, Hackathons & Publication</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {certCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCertFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    certFilter === cat
                      ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-md shadow-violet-500/20"
                      : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCerts.map((cert) => (
              <div
                key={cert.id}
                onClick={() => setSelectedCert(cert)}
                className={`cursor-pointer p-5 rounded-2xl bg-gradient-to-br ${cert.color} border backdrop-blur-sm hover:-translate-y-1 transition-all flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-950/60 ${cert.accent}`}>
                      {cert.badge}
                    </span>
                    <Award className={`w-4 h-4 ${cert.accent}`} />
                  </div>
                  <h3 className="text-base font-bold text-white leading-snug mb-1.5">{cert.title}</h3>
                  <p className="text-xs text-slate-300">{cert.issuer}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                  <span>{cert.date}</span>
                  <span className={`${cert.accent} font-medium flex items-center gap-1`}>
                    Details <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="py-16 border-t border-slate-800/60">
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-violet-400 mb-2">Academics</p>
            <h2 className="text-3xl font-bold text-white">Education</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {EDUCATION.map((edu, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#0d1323]/80 border border-slate-800 hover:border-blue-500/40 transition-all"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5 text-blue-400" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
                    {edu.score}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{edu.degree}</h3>
                <p className="text-sm text-blue-300 mb-2">{edu.institution}</p>
                <p className="text-xs text-slate-400 mb-3">{edu.period}</p>
                <p className="text-xs text-slate-300 leading-relaxed">{edu.details}</p>
              </div>
            ))}
          </div>
        </section>

        {/* RESUME CENTER SECTION */}
        <section id="resumes" className="py-16 border-t border-slate-800/60">
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-blue-400 mb-2">Role-Specific Resumes</p>
            <h2 className="text-3xl font-bold text-white">All Resume Tracks</h2>
            <p className="text-sm text-slate-400 mt-2">
              Place the PDF files inside <code className="text-blue-300">frontend/public/resumes/</code> to enable one-click downloads when deployed.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {RESUME_TRACKS.map((resume, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#0d1323]/80 border border-slate-800 hover:border-violet-500/40 transition-all flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-500/30 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-violet-400" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-400">{resume.filename}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mt-3">{resume.title}</h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{resume.focus}</p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {resume.highlights.map((h) => (
                      <span
                        key={h}
                        className="px-2.5 py-1 text-[11px] rounded-md bg-blue-500/10 text-blue-300 border border-blue-500/20"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2 pt-2">
                  <a
                    href={`/resumes/${resume.filename}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200 flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Eye className="w-3.5 h-3.5" /> View PDF
                  </a>
                  <a
                    href={`/resumes/${resume.filename}`}
                    download={resume.filename}
                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-[#648CFF] to-[#9B8CFF] hover:opacity-90 text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Download className="w-3.5 h-3.5" /> Download
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-16 border-t border-slate-800/60">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-blue-400 mb-2">Get In Touch</p>
                <h2 className="text-3xl font-bold text-white">Let's Build Something Impactful</h2>
                <p className="text-slate-400 text-sm mt-3 leading-relaxed">
                  I am actively looking for internship and full-time opportunities in Python Development,
                  Backend Engineering, Full-Stack Development, Data Analytics, and AI/ML.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 p-4 rounded-xl bg-[#0d1323] border border-slate-800 hover:border-blue-500/40 transition-colors"
                >
                  <Mail className="w-5 h-5 text-blue-400" />
                  <div>
                    <div className="text-xs text-slate-400">Email</div>
                    <div className="text-sm font-medium text-white">{PROFILE.email}</div>
                  </div>
                </a>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 p-4 rounded-xl bg-[#0d1323] border border-slate-800 hover:border-violet-500/40 transition-colors"
                >
                  <Phone className="w-5 h-5 text-violet-400" />
                  <div>
                    <div className="text-xs text-slate-400">Phone</div>
                    <div className="text-sm font-medium text-white">{PROFILE.phone}</div>
                  </div>
                </a>
                <div className="flex items-center gap-3 p-4 rounded-xl bg-[#0d1323] border border-slate-800">
                  <MapPin className="w-5 h-5 text-emerald-400" />
                  <div>
                    <div className="text-xs text-slate-400">Location</div>
                    <div className="text-sm font-medium text-white">{PROFILE.location}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                className="p-6 sm:p-8 rounded-2xl bg-[#0d1323]/90 border border-slate-800 space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1.5">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Recruiter / Hiring Manager"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1.5">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">Subject</label>
                  <input
                    type="text"
                    required
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    placeholder="Opportunity: Python / Backend / AI Developer"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">Message</label>
                  <textarea
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Hi Akshata, I'd love to connect regarding..."
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 transition-all"
                >
                  <Send className="w-4 h-4" /> Send Message via Email
                </button>
                {formSubmitted && (
                  <p className="text-xs text-emerald-400 text-center">
                    Message saved to the Admin Dashboard inbox! (In production, this sends via FastAPI + PostgreSQL.)
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-8 mt-12 text-center text-xs text-slate-500 space-y-3">
        <div className="flex items-center justify-center gap-5">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-white flex items-center gap-1.5 transition-colors">
            <Github className="w-4 h-4" /> GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-blue-400 flex items-center gap-1.5 transition-colors">
            <Linkedin className="w-4 h-4" /> LinkedIn
          </a>
          <a href={`mailto:${PROFILE.email}`} className="hover:text-emerald-400 flex items-center gap-1.5 transition-colors">
            <Mail className="w-4 h-4" /> {PROFILE.email}
          </a>
        </div>
        <p>© {new Date().getFullYear()} {PROFILE.name}. Built with React, Tailwind CSS & Lucide Icons.</p>
      </footer>

      {/* Certificate Detail Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-[#0d1323] border border-slate-700 p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-900 ${selectedCert.accent}`}>
                {selectedCert.badge}
              </span>
              <button
                onClick={() => setSelectedCert(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">{selectedCert.title}</h3>
              <p className="text-sm text-blue-300 mt-1">{selectedCert.issuer}</p>
            </div>

            <div className="space-y-2 text-sm bg-slate-950/60 p-4 rounded-xl border border-slate-800">
              <div className="flex justify-between">
                <span className="text-slate-400">Issued Date</span>
                <span className="text-white font-medium">{selectedCert.date}</span>
              </div>
              {selectedCert.validUntil && (
                <div className="flex justify-between">
                  <span className="text-slate-400">Valid Until</span>
                  <span className="text-white font-medium">{selectedCert.validUntil}</span>
                </div>
              )}
              {selectedCert.duration && (
                <div className="flex justify-between">
                  <span className="text-slate-400">Duration</span>
                  <span className="text-white font-medium">{selectedCert.duration}</span>
                </div>
              )}
              {selectedCert.credentialId && (
                <div className="flex justify-between gap-4">
                  <span className="text-slate-400 shrink-0">Credential ID</span>
                  <span className="text-white font-mono text-xs break-all text-right">
                    {selectedCert.credentialId}
                  </span>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setSelectedCert(null)}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm text-slate-200"
              >
                Close
              </button>
              {selectedCert.verifyUrl && (
                <a
                  href={selectedCert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-sm font-medium text-white flex items-center gap-1.5"
                >
                  Verify Credential <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}