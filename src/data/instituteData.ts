import type { Course, Facility, GalleryItem, Testimonial, StatItem, WhyChooseItem } from '../types';

export const instituteInfo = {
  name: "Gupta Computer Class",
  shortName: "GCC",
  logoUrl: "/logo.png",
  director: "Vikas Kumar Gupta",
  tagline: "Delhi's Most Trusted & Affordable Computer Institute",
  subTagline: "Get quality computer education with 100% practical lab training, experienced faculty, and career-focused certificate courses.",
  aboutText: "Gupta Computer Class is a premier computer education institute in New Delhi dedicated to providing practical and career-oriented computer training to students, beginners and professionals. Directed by Vikas Kumar Gupta, our focus is on developing strong technical skills through simple explanations, hands-on lab practice, and personalized guidance.",
  
  // EXACT USER ADDRESS WITH SUNDAY MARKET LANDMARK
  address: "C-1/37, Gali No. 7, Mange Ram Park, Budh Vihar Phase 2, Near By Sunday Market, New Delhi - 110086",
  phonePrimary: "+91 93109 72925",
  phoneSecondary: "+91 93109 72925",
  whatsappNumber: "+919310972925",
  rawPhone: "9310972925",
  
  // UPDATED EMAIL ID
  email: "guptacomputerclass@gmail.com",
  admissionEmail: "guptacomputerclass@gmail.com",
  
  // UPDATED OPENING HOURS: 8:00 AM - 10:00 PM
  openingHours: "Monday - Saturday: 8:00 AM - 10:00 PM",
  sundayHours: "Sunday: 9:00 AM - 2:00 PM (Special Doubt & Practical Sessions)",
  
  establishedYear: 2023,
  certificateAuthority: "ISO 9001:2015 Certified Institute & Govt. Recognized Certification",
};

export const heroBanners = [
  {
    id: 1,
    badge: "HIGH DEMAND COURSE 2026/2027",
    title: "DATA ANALYTICS MASTERCLASS",
    subtitle: "Power BI, SQL Queries, Advanced Excel & Python Basics",
    highlight: "1:1 Live Practical Lab & Doubt Support",
    timing: "Daily Batches Available | 8:00 AM - 10:00 PM",
    buttonText: "Explore Data Analytics",
    tag: "MOST POPULAR",
    bgColor: "from-blue-700 via-indigo-600 to-violet-900",
    btnColor: "bg-cyan-400 hover:bg-cyan-300 text-slate-900 shadow-cyan-500/20"
  },
  {
    id: 2,
    badge: "GOVT RECOGNIZED CERTIFICATION",
    title: "1-YEAR ADCA FLAGGSHIP DIPLOMA",
    subtitle: "Master MS Office, Tally Prime, Photoshop & Programming",
    highlight: "Complete Job-Ready Computer Diploma",
    timing: "Admission Open | Limited Seats",
    buttonText: "Apply Now",
    tag: "BESTSELLER",
    bgColor: "from-purple-700 via-fuchsia-600 to-purple-900",
    btnColor: "bg-fuchsia-400 hover:bg-fuchsia-300 text-slate-900 shadow-fuchsia-500/20"
  },
  {
    id: 3,
    badge: "100% PRACTICAL LAB BATCHES",
    title: "TALLY PRIME + GST ACCOUNTING",
    subtitle: "Complete GST Accounting, Inventory Management & Invoicing",
    highlight: "Hands-on Practical Accounting Projects",
    timing: "Flexible Batches | 8:00 AM - 10:00 PM",
    buttonText: "View Syllabus",
    tag: "JOB ORIENTED",
    bgColor: "from-emerald-700 via-teal-600 to-emerald-900",
    btnColor: "bg-emerald-400 hover:bg-emerald-300 text-slate-900 shadow-emerald-500/20"
  }
];

export const statsData: StatItem[] = [
  {
    number: 500,
    suffix: "+",
    label: "Students Trained",
    sublabel: "Successful alumni working across industries",
    iconName: "Users"
  },
  {
    number: 10,
    suffix: "+",
    label: "Professional Courses",
    sublabel: "Basic to advanced computer certification programs",
    iconName: "BookOpen"
  },
  {
    // EDITED FACULTY COUNT FROM 8+ TO 5+
    number: 5,
    suffix: "+",
    label: "Experienced Faculty",
    sublabel: "Expert instructors with industry expertise",
    iconName: "Award"
  },
  {
    number: 100,
    suffix: "%",
    label: "Practical Training",
    sublabel: "Dedicated PC for every single student",
    iconName: "Laptop"
  }
];

// REARRANGED COURSES DATA
export const coursesData: Course[] = [
  {
    id: "adca",
    name: "ADCA Diploma",
    category: "basic",
    badge: "Flagship Diploma",
    iconName: "GraduationCap",
    shortDesc: "Our complete 1-year master diploma covering Basic Computers, Tally Prime, Graphic Design, and Programming basics.",
    fullDescription: "The Advance Diploma in Computer Application is an extensive 1-year flagship program. It takes you from a beginner to an advanced professional, covering basic computers, accounting with Tally, graphic designing, and coding fundamentals. This is a complete job-ready package.",
    duration: "1 Year",
    eligibility: "10th / 12th Pass / Any Graduate",
    popular: true,
    keyFeatures: [
      "Interview Preparation & Soft Skills Included",
      "Basic Computers & MS Office",
      "Tally Prime with GST",
      "Graphic Designing (Photoshop)",
      "Programming Fundamentals",
      "100% Practical Training"
    ],
    modules: [
      {
        title: "Semester 1: Basics & Accounting",
        topics: [
          "Computer Fundamentals & MS Office",
          "Internet & Emailing",
          "Tally Prime + GST Accounting"
        ]
      },
      {
        title: "Semester 2: Design & Programming",
        topics: [
          "Graphic Designing (Photoshop)",
          "HTML/CSS Basics",
          "Programming Logic (Python/C)"
        ]
      }
    ],
    careerOpportunities: [
      "Office Executive",
      "Accountant Assistant",
      "Graphic Designer",
      "IT Assistant"
    ]
  },
  {
    id: "dca",
    name: "DCA (Diploma in Computer Application)",
    category: "basic",
    badge: "Govt Recognized",
    iconName: "Laptop",
    shortDesc: "Comprehensive diploma covering computer fundamentals, MS Office, internet, and basic accounting.",
    fullDescription: "The Diploma in Computer Application is a complete 6-month program designed to make you proficient in essential computer skills. Covering everything from basic operations to MS Office mastery and internet navigation.",
    duration: "6 Months",
    eligibility: "10th Pass / Students / Open for all",
    popular: true,
    keyFeatures: [
      "Interview Preparation & Soft Skills Included",
      "Computer Fundamentals & OS",
      "MS Office (Word, Excel, PowerPoint)",
      "Internet & Emailing",
      "Typing Skills"
    ],
    modules: [
      {
        title: "Module 1: Fundamentals & OS",
        topics: [
          "Computer Basics",
          "Windows Operating System",
          "File Management"
        ]
      },
      {
        title: "Module 2: MS Office Suite",
        topics: [
          "MS Word Formatting",
          "MS Excel Basics & Formulas",
          "MS PowerPoint Presentations"
        ]
      },
      {
        title: "Module 3: Internet & Typing",
        topics: [
          "Web Browsing & Emails",
          "English & Hindi Typing",
          "Cyber Security Basics"
        ]
      }
    ],
    careerOpportunities: [
      "Computer Operator",
      "Data Entry Executive",
      "Office Assistant"
    ]
  },
  {
    id: "basic-computer",
    name: "Basic Computer (CCA)",
    category: "basic",
    badge: "Beginner Friendly",
    iconName: "Monitor",
    shortDesc: "Certificate in Computer Application. Essential computer fundamentals, Windows operations, MS Office suite, and internet essentials for beginners and students.",
    fullDescription: "Designed for beginners, students, and job seekers to gain strong foundational confidence on computers. Learn everything from desktop operations, typing mastery, document creation, data handling, and online navigation.",
    duration: "6 Months",
    eligibility: "Open for all (Students, Job Seekers, House wives, Professionals)",
    popular: true,
    keyFeatures: [
      "Interview Preparation & Soft Skills Included",
      "Computer Fundamentals & Hardware Intro",
      "Windows OS & Desktop Management",
      "MS Word - Document Formatting & Design",
      "MS Excel - Spreadsheets & Basic Formulas",
      "MS PowerPoint - Professional Slides",
      "Internet, Emailing & Cyber Safety"
    ],
    modules: [
      {
        title: "Module 1: Computer Fundamentals & Windows",
        topics: [
          "Introduction to Hardware & Software",
          "Understanding CPU, RAM, Storage & Peripherals",
          "Windows OS Operations, File & Folder Management",
          "Touch Typing Skills & Shortcut Keys"
        ]
      },
      {
        title: "Module 2: MS Office Essentials (Word & PowerPoint)",
        topics: [
          "MS Word: Formatting, Resume Creation, Tables, Page Layout",
          "MS PowerPoint: Slide Animations, Transitions, Presenting",
          "Printing & Exporting PDF Documents"
        ]
      },
      {
        title: "Module 3: MS Excel & Internet Applications",
        topics: [
          "MS Excel Basics: Rows, Columns, SUM, AVERAGE, IF formulas",
          "Data Sorting, Filtering & Cell Styling",
          "Web Browsing, Google Search, Email Writing & Attachments",
          "Online Form Filling, Digital Payments & Cyber Hygiene"
        ]
      }
    ],
    careerOpportunities: [
      "Office Assistant",
      "Data Entry Operator",
      "Computer Operator",
      "Front Desk Executive"
    ]
  },
  {
    id: "advanced-excel",
    name: "Basic to Advance Excel",
    category: "excel",
    badge: "Corporate Demand",
    iconName: "FileSpreadsheet",
    shortDesc: "Master advanced formulas, VLOOKUP/XLOOKUP, Pivot Tables, dynamic dashboards, and automated data analysis.",
    fullDescription: "Supercharge your analytical skills for modern corporate roles. Learn complex nested formulas, dynamic data modeling, automated reporting, interactive dashboards, and business data visualization.",
    duration: "6 Months",
    eligibility: "Basic knowledge of MS Excel",
    popular: true,
    keyFeatures: [
      "Interview Preparation & Soft Skills Included",
      "Google Sheets & Power Query Mastery",
      "Advanced Formulas & Logic",
      "Functions (VLOOKUP, XLOOKUP, INDEX-MATCH)",
      "Charts & Sparklines",
      "Data Analysis & Data Validation",
      "Pivot Tables & Dynamic Dashboards"
    ],
    modules: [
      {
        title: "Module 1: Advanced Functions & Data Cleaning",
        topics: [
          "VLOOKUP, HLOOKUP, XLOOKUP & INDEX-MATCH Formulas",
          "Logical Functions: IF, AND, OR, SUMIFS, COUNTIFS, AVERAGEIFS",
          "Text Functions: CONCAT, TEXTJOIN, LEFT, RIGHT, MID, TRIM"
        ]
      },
      {
        title: "Module 2: Data Analysis & Pivot Tools",
        topics: [
          "Pivot Tables & Pivot Charts with Slicers",
          "Conditional Formatting & Heatmaps",
          "Data Validation, Dropdowns & Goal Seek",
          "Removing Duplicates & Flash Fill"
        ]
      },
      {
        title: "Module 3: Business Dashboards & Automation Intro",
        topics: [
          "Building Interactive Executive Dashboards",
          "Importing External Data & Power Query Basics",
          "Introduction to Macro Recording"
        ]
      }
    ],
    careerOpportunities: [
      "MIS Executive",
      "Data Analyst Assistant",
      "Business Reporting Specialist",
      "Operations Analyst"
    ]
  },
  {
    id: "tally-gst",
    name: "Tally Prime + GST",
    category: "accounting",
    badge: "Job Oriented",
    iconName: "Calculator",
    shortDesc: "Complete computerized accounting, voucher entry, inventory management, billing, and GST return filing with Tally Prime.",
    fullDescription: "Master real-world computerized accounting with Tally Prime and Indian GST regulations. Learn practical voucher entry, ledger management, inventory tracking, e-way bill generation, and GST tax computation.",
    duration: "4 Months",
    eligibility: "10th / 12th / Commerce & Non-Commerce Students",
    popular: true,
    keyFeatures: [
      "Tally Prime Installation & Setup",
      "Accounting & Ledger Concepts",
      "GST Taxation & Invoice Creation",
      "Billing & Inventory Management",
      "Practical Accounting Projects"
    ],
    modules: [
      {
        title: "Module 1: Accounting Principles & Tally Basics",
        topics: [
          "Rules of Accounting & Golden Rules",
          "Company Creation, Alteration & Grouping in Tally Prime",
          "Voucher Types: Payment, Receipt, Sales, Purchase, Contra, Journal"
        ]
      },
      {
        title: "Module 2: Inventory & Billing Management",
        topics: [
          "Stock Groups, Categories, Units of Measure",
          "Purchase & Sales Orders, Delivery Notes",
          "Discount Structures, Price Lists & Batch Management"
        ]
      },
      {
        title: "Module 3: GST Taxation & Reporting",
        topics: [
          "GST Basics: CGST, SGST, IGST Setup",
          "Taxable Invoicing & Debit/Credit Notes",
          "GSTR-1, GSTR-3B Computation & E-Way Bill Creation",
          "Bank Reconciliation & Profit-Loss Statements"
        ]
      }
    ],
    careerOpportunities: [
      "Tally Accountant",
      "Accounts Executive",
      "Billing Clerk",
      "GST Practitioner Assistant"
    ]
  },
  {
    id: "mysql",
    name: "MySQL",
    category: "data",
    badge: "Database Mastery",
    iconName: "Database",
    shortDesc: "Learn Relational Database Management Systems, writing complex queries, and data manipulation using MySQL.",
    fullDescription: "Master Database Management with MySQL. Understand how to design, create, and manage relational databases, writing optimized queries to handle large datasets effectively.",
    duration: "3 Months",
    eligibility: "Basic Computer Knowledge",
    popular: false,
    keyFeatures: [
      "Interview Preparation & Soft Skills Included",
      "RDBMS Concepts & Architecture",
      "SQL Syntax & Commands (DDL, DML, DCL)",
      "Joins, Subqueries & Views",
      "Stored Procedures & Triggers",
      "Database Optimization & Security"
    ],
    modules: [
      {
        title: "Module 1: SQL Fundamentals",
        topics: [
          "Introduction to RDBMS",
          "Creating Databases & Tables",
          "CRUD Operations (Insert, Select, Update, Delete)"
        ]
      },
      {
        title: "Module 2: Advanced Queries",
        topics: [
          "Filtering & Sorting Data",
          "Joins (Inner, Left, Right, Full)",
          "Aggregations & Group By"
        ]
      }
    ],
    careerOpportunities: [
      "Database Administrator",
      "Backend Developer",
      "Data Analyst"
    ]
  },
  {
    id: "power-bi",
    name: "Power BI",
    category: "data",
    badge: "Business Intelligence",
    iconName: "BarChart3",
    shortDesc: "Transform raw data into meaningful insights using Microsoft Power BI for interactive dashboards.",
    fullDescription: "Become an expert in Business Intelligence by mastering Power BI. Learn data modeling, DAX functions, and how to create visually appealing interactive reports.",
    duration: "3 Months",
    eligibility: "Knowledge of Excel & Basic Data Concepts",
    popular: true,
    keyFeatures: [
      "Interview Preparation & Soft Skills Included",
      "Data Connection & Transformation",
      "Power Query Editor",
      "Data Modeling & Relationships",
      "DAX (Data Analysis Expressions)",
      "Interactive Dashboards & Reports"
    ],
    modules: [
      {
        title: "Module 1: Power BI Basics",
        topics: [
          "Getting Started with Power BI Desktop",
          "Connecting to Data Sources",
          "Transforming Data with Power Query"
        ]
      },
      {
        title: "Module 2: DAX & Visualizations",
        topics: [
          "Introduction to DAX",
          "Creating Charts, Graphs, and Maps",
          "Publishing and Sharing Reports"
        ]
      }
    ],
    careerOpportunities: [
      "Power BI Developer",
      "BI Analyst",
      "Data Visualization Expert"
    ]
  },
  {
    id: "data-analytics",
    name: "Data Analyst",
    category: "data",
    badge: "High Demand",
    iconName: "PieChart",
    shortDesc: "Comprehensive Data Analytics program covering Excel, SQL, Power BI, and Python basics.",
    fullDescription: "Our flagship Data Analytics program turns raw data into powerful business insights. Learn advanced data modeling, SQL queries, Power BI interactive reports, automated dashboard building, and decision-making techniques.",
    duration: "1 Year",
    eligibility: "12th Pass / Graduates / Professionals",
    popular: true,
    keyFeatures: [
      "Interview Preparation & Soft Skills Included",
      "Advanced Excel Formulas",
      "Power BI Desktop & Dynamic Dashboards",
      "SQL Database Basics",
      "Data Cleaning & Transformation",
      "Python Data Analytics Fundamentals",
      "Business Analytics Projects"
    ],
    modules: [
      {
        title: "Module 1: Data Foundations",
        topics: [
          "Advanced Excel & Data Modeling",
          "Statistics for Data Analysis",
          "SQL Queries & Database Management"
        ]
      },
      {
        title: "Module 2: Advanced Analytics",
        topics: [
          "Business Intelligence with Power BI",
          "Introduction to Python (Pandas, Matplotlib)",
          "Real-World Data Analytics Capstone Project"
        ]
      }
    ],
    careerOpportunities: [
      "Data Analyst",
      "Business Intelligence Specialist",
      "Reporting Analyst"
    ]
  },
  {
    id: "mis-executive",
    name: "MIS Executive",
    category: "excel",
    badge: "Job Oriented",
    iconName: "ClipboardList",
    shortDesc: "Specialized training for Management Information Systems, focusing on Excel and reporting tools.",
    fullDescription: "Prepare for a career as an MIS Executive. Learn how to manage daily business reports, automate repetitive tasks using Macros, and present data effectively to management.",
    duration: "6 Months",
    eligibility: "Basic Excel Knowledge",
    popular: true,
    keyFeatures: [
      "Advanced Excel for MIS",
      "Data Consolidation & Validation",
      "Automated Reporting",
      "Introduction to VBA & Macros",
      "Dashboard Creation"
    ],
    modules: [
      {
        title: "Module 1: MIS Fundamentals",
        topics: [
          "Role of an MIS Executive",
          "Data Collection & Structuring",
          "Advanced Pivot Tables"
        ]
      },
      {
        title: "Module 2: Automation & Reporting",
        topics: [
          "Daily/Weekly/Monthly Reporting",
          "Recording & Running Macros",
          "Creating Interactive Dashboards"
        ]
      }
    ],
    careerOpportunities: [
      "MIS Executive",
      "MIS Coordinator",
      "Operations Executive"
    ]
  },
  {
    id: "mis-analysis",
    name: "MIS Analysis",
    category: "excel",
    badge: "Advanced Analysis",
    iconName: "LineChart",
    shortDesc: "Deep dive into Management Information Systems data analysis for strategic decision making.",
    fullDescription: "Elevate your MIS skills to the next level. Focus on in-depth analysis of management information, forecasting, trend analysis, and providing strategic insights to stakeholders.",
    duration: "6 Months",
    eligibility: "Working Knowledge of MIS / Advanced Excel",
    popular: false,
    keyFeatures: [
      "Interview Preparation & Soft Skills Included",
      "Advanced Data Analysis Techniques",
      "Trend Analysis & Forecasting",
      "Strategic Reporting",
      "Integration of Multiple Data Sources",
      "Complex Scenario Analysis"
    ],
    modules: [
      {
        title: "Module 1: Analytical Techniques",
        topics: [
          "Data Interpretation",
          "What-If Analysis & Goal Seek",
          "Statistical Functions in Excel"
        ]
      },
      {
        title: "Module 2: Strategic Insights",
        topics: [
          "Building Predictive Models",
          "Executive Presentations",
          "Case Studies in MIS Analysis"
        ]
      }
    ],
    careerOpportunities: [
      "MIS Analyst",
      "Business Analyst",
      "Strategic Planner"
    ]
  },
  {
    id: "python-programming",
    name: "Python Programming",
    category: "programming",
    badge: "High Tech",
    iconName: "Code2",
    shortDesc: "Learn Python programming from scratch with hands-on coding exercises and logic development.",
    fullDescription: "Master Python software development. Build strong algorithmic thinking, problem-solving skills, and object-oriented concepts through modular coding lessons.",
    duration: "1 Year",
    eligibility: "Students (Class 9th+), Tech Aspirants",
    popular: true,
    keyFeatures: [
      "Python Programming Logic",
      "Data Structures (Lists, Tuples, Dictionaries)",
      "Object-Oriented Concepts",
      "File Handling & Error Management",
      "Hands-On Coding & Project Work"
    ],
    modules: [
      {
        title: "Module 1: Core Python",
        topics: [
          "Variables, Data Types, Operators",
          "Control Structures (If/Else, Loops)",
          "Functions & Modules"
        ]
      },
      {
        title: "Module 2: Advanced Concepts",
        topics: [
          "Object-Oriented Programming (OOPs)",
          "Exception Handling",
          "Introduction to Libraries (NumPy, Pandas)"
        ]
      }
    ],
    careerOpportunities: [
      "Python Developer",
      "Software Engineer",
      "Backend Developer"
    ]
  },
  {
    id: "graphic-designing",
    name: "Graphic Designing",
    category: "design",
    badge: "Creative",
    iconName: "Palette",
    shortDesc: "Master industry-standard design tools like Adobe Photoshop, Illustrator, and CorelDRAW.",
    fullDescription: "Unleash your creativity with our Graphic Designing course. Learn to create stunning visual content, logos, brochures, social media graphics, and UI mockups using professional design software.",
    duration: "6 Months",
    eligibility: "Open for all with a creative mindset",
    popular: true,
    keyFeatures: [
      "Design Theory & Color Psychology",
      "Adobe Photoshop Mastery",
      "Adobe Illustrator (Vector Graphics)",
      "CorelDRAW Basics",
      "Portfolio Creation"
    ],
    modules: [
      {
        title: "Module 1: Raster Graphics",
        topics: [
          "Introduction to Design Principles",
          "Adobe Photoshop: Tools & Techniques",
          "Photo Editing & Manipulation"
        ]
      },
      {
        title: "Module 2: Vector Graphics & Layouts",
        topics: [
          "Adobe Illustrator: Logo & Icon Design",
          "Typography & Layout Design",
          "Creating a Professional Portfolio"
        ]
      }
    ],
    careerOpportunities: [
      "Graphic Designer",
      "UI/UX Designer",
      "Social Media Creative"
    ]
  },
  {
    id: "interview-prep",
    name: "Interview Preparation",
    category: "interview",
    badge: "Career Ready",
    iconName: "Briefcase",
    shortDesc: "Comprehensive coaching for cracking job interviews, including resume building and communication skills.",
    fullDescription: "Get ready to ace your job interviews. This course focuses on building your confidence, improving communication, crafting a winning resume, and participating in mock interviews.",
    duration: "2 Months",
    eligibility: "Job Seekers, Final Year Students",
    popular: false,
    keyFeatures: [
      "Resume & Cover Letter Writing",
      "Effective Communication Skills",
      "Body Language & Etiquette",
      "Common Interview Questions",
      "Mock Interview Sessions"
    ],
    modules: [
      {
        title: "Module 1: Pre-Interview Prep",
        topics: [
          "Crafting ATS-Friendly Resumes",
          "Building a LinkedIn Profile",
          "Researching Companies"
        ]
      },
      {
        title: "Module 2: The Interview",
        topics: [
          "Answering Behavioral Questions",
          "Technical & HR Round Strategies",
          "Handling Rejections Positively"
        ]
      }
    ],
    careerOpportunities: [
      "Enhances employability across all sectors",
      "Corporate Readiness"
    ]
  },
  {
    id: "typing",
    name: "Hindi English Typing",
    category: "basic",
    badge: "Essential Skill",
    iconName: "Keyboard",
    shortDesc: "Master touch typing in both Hindi and English to improve speed and accuracy for data entry roles.",
    fullDescription: "Learn professional touch typing techniques for both Hindi and English. Improve your words-per-minute (WPM) speed and accuracy, an essential skill for various government and private sector jobs.",
    duration: "3 Months",
    eligibility: "Open for all",
    popular: false,
    keyFeatures: [
      "Ergonomics & Finger Placement",
      "English Touch Typing",
      "Hindi Typing (Kruti Dev / Mangal)",
      "Speed Building Exercises",
      "Accuracy Tests"
    ],
    modules: [
      {
        title: "Module 1: Basics of Typing",
        topics: [
          "Keyboard Familiarization",
          "Home Row, Top Row, Bottom Row Practice",
          "Typing without looking at the keyboard"
        ]
      },
      {
        title: "Module 2: Speed and Accuracy",
        topics: [
          "Advanced Typing Drills",
          "Typing Numbers and Symbols",
          "Timed Typing Tests"
        ]
      }
    ],
    careerOpportunities: [
      "Data Entry Operator",
      "Typist (Govt & Private)",
      "Content Writer"
    ]
  }
];

export const whyChooseData: WhyChooseItem[] = [
  {
    title: "5+ Experienced Teachers",
    description: "Learn directly under the guidance of Vikas Kumar Gupta & certified faculty team members with years of dedicated computer teaching experience.",
    iconName: "UserCheck"
  },
  {
    title: "Practical Computer Training",
    description: "100% lab-based practical learning where every student gets their own individual high-speed computer during class.",
    iconName: "Cpu"
  },
  {
    title: "Affordable Fees Structure",
    description: "Highest quality computer education at student-friendly installment options with zero hidden extra costs.",
    iconName: "BadgeIndianRupee"
  },
  {
    title: "Modern Computer Lab",
    description: "Air-conditioned modern computer lab equipped with updated dual-core/i5 PCs, SSD storage, and LED displays.",
    iconName: "Server"
  },
  {
    title: "Small Batch Size",
    description: "Limited students per batch ensuring personalized 1-on-1 attention, quick doubt clearing, and comfortable learning.",
    iconName: "Users2"
  },
  {
    title: "Career & Placement Guidance",
    description: "Resume preparation, mock interview training, and local job placement support for accounting & computer roles.",
    iconName: "Briefcase"
  },
  {
    title: "Regular Tests & Assessments",
    description: "Weekly practical lab tests and monthly exams to track student progress and build examination confidence.",
    iconName: "ClipboardCheck"
  },
  {
    title: "Certificate on Completion",
    description: "Receive a Govt. recognized ISO certified course completion certificate valuable for jobs and government applications.",
    iconName: "Award"
  },
  {
    title: "Govt. Recognized Institute",
    description: "Registered under MSME, Govt of India, ensuring your certification is fully valid for all private and government sector jobs.",
    iconName: "ShieldCheck"
  }
];

export const facilitiesData: Facility[] = [
  {
    id: "lab",
    title: "Modern Computer Lab",
    description: "Spacious computer lab room equipped with modern high-speed desktop PCs, monitors, and individual seating.",
    iconName: "Monitor",
    badge: "1 Student : 1 Computer",
    image: "/computer-lab-1.jpg"
  },
  {
    id: "internet",
    title: "High-Speed Wi-Fi Internet",
    description: "Uninterrupted fiber optic broadband connectivity for seamless online practice, project research, and email training.",
    iconName: "Wifi",
    badge: "100 Mbps Speed",
    image: "/computer-lab-2.jpg"
  },
  {
    id: "practical",
    title: "1-on-1 Practical Training",
    description: "Hands-on learning emphasis where theory is immediately followed by step-by-step practical implementation.",
    iconName: "MousePointerClick",
    badge: "Hands-On Focus",
    image: "/classroom-setup.jpg"
  },
  {
    id: "projects",
    title: "Project-Based Learning",
    description: "Work on real-world accounting vouchers, company balance sheets, design projects, and software programs.",
    iconName: "Layers",
    badge: "Real World Exposure",
    image: "/computer-lab-2.jpg"
  },
  {
    id: "study-materials",
    title: "Printed Study Materials",
    description: "Comprehensive printed notes, formula books, keyboard shortcut guides, and practice exercise worksheets provided.",
    iconName: "BookOpen",
    badge: "Free Booklets",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "classroom",
    title: "Comfortable Classrooms",
    description: "Ergonomic seating, whiteboard presentation setup, clean atmosphere, and peaceful environment for maximum focus.",
    iconName: "Sparkles",
    badge: "Air-Conditioned",
    image: "/classroom-setup.jpg"
  }
];

export const galleryData: GalleryItem[] = [
  {
    id: "g7",
    title: "Proud Student Certification",
    category: "certificates",
    image: "/student-award.jpeg",
    caption: "Vikas Kumar Gupta sir presenting a course completion certificate to a proud student."
  },
  {
    id: "g1",
    title: "State-of-the-Art Computer Lab Room",
    category: "lab",
    image: "/computer-lab-1.jpg",
    caption: "Real photo of our Gupta Computer Class lab room with active desktop workstations & wall certificates."
  },
  {
    id: "g2",
    title: "Student Certificate Award Distribution",
    category: "certificates",
    image: "/certificate-distribution.jpg",
    caption: "Vikas Kumar Gupta sir awarding official ISO course completion certificate to a successful student."
  },
  {
    id: "g3",
    title: "Interactive Classroom & Whiteboard Setup",
    category: "classroom",
    image: "/classroom-setup.jpg",
    caption: "Our Budh Vihar classroom featuring whiteboard, teacher desk setup, and comfortable student seating."
  },
  {
    id: "g4",
    title: "Individual Desktop Workstations",
    category: "lab",
    image: "/computer-lab-2.jpg",
    caption: "Side view of student PC desks equipped with modern LED monitors, keyboards & comfortable chairs."
  },
  {
    id: "g6",
    title: "Practical Programming & Tally Workshop",
    category: "events",
    image: "/computer-lab-1.jpg",
    caption: "Students engaging in weekend practical lab test and doubt clearing sessions."
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: "t1",
    name: "Rahul Sharma",
    course: "Tally Prime + GST",
    role: "Accountant",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&h=200&q=80",
    feedback: "Bhai sach batau toh Tally mujhe pehle bilkul samajh nahi aata tha. Vikas sir ne ekdum basic se sikhaya. Ab main khud apni company ka GST return file karta hu. Lab facility best hai yaha ki.",
    year: "Batch of 2023"
  },
  {
    id: "t2",
    name: "Priya Verma",
    course: "ADCA Diploma (1 Year)",
    role: "Office Executive",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80",
    feedback: "Fees kaafi affordable hai aur sabse acchi baat ki 1 student 1 PC rule strictly follow hota hai. 1 saal ka diploma kiya aur abhi ek private firm me job lag gayi meri. Thank you GCC team!",
    year: "Batch of 2024"
  },
  {
    id: "t3",
    name: "Amit Kumar",
    course: "Advanced Excel",
    role: "MIS Executive",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80",
    feedback: "VLOOKUP, Pivot tables aur Macros me hamesha doubt rehta tha. Sir ne itne real-world examples diye ki ab Excel me kaam karna aasan lagta hai. Data analytics ke liye jarur join karein.",
    year: "Batch of 2024"
  },
  {
    id: "t4",
    name: "Neha Gupta",
    course: "Basic Computer Course",
    role: "Student",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200&q=80",
    feedback: "Main 12th ke baad aayi thi yaha, mujhe computer on karna bhi nahi aata tha thik se. Notes hindi aur english dono me milte hain, jo samajhne me kaafi help karte hain. Best institute in Budh Vihar.",
    year: "Batch of 2025"
  },
  {
    id: "t5",
    name: "Vikram Singh",
    course: "Programming Languages",
    role: "BCA Student",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80",
    feedback: "College me Python programming theek se nahi padhate the. Vikas sir ne logically har code ko dry run karke sikhaya. Lab me extra time bhi mil jata hai practice ke liye. Highly recommended.",
    year: "Batch of 2024"
  }
];

export const faqsData = [
  {
    q: "What are the timing options available for computer classes?",
    a: "We offer flexible morning, afternoon, and evening batches between 8:00 AM to 10:00 PM. Special weekend doubt clearing sessions are also arranged."
  },
  {
    q: "Will I get a separate computer to practice during lab hours?",
    a: "Yes! We strictly maintain a 1 Student : 1 PC ratio. Every student gets their own individual high-speed computer system."
  },
  {
    q: "Is the course completion certificate government recognized?",
    a: "Yes, Gupta Computer Class provides ISO 9001:2015 certified certificates valid for government job applications, private companies, and higher education."
  },
  {
    q: "Can I pay course fees in easy monthly installments?",
    a: "Absolutely. We offer student-friendly installment options for all our courses with zero extra interest charges."
  }
];
