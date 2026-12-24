export interface AcademicBatch {
  id: string;
  title: string;
  shortTitle: string;
  category: 'primary' | 'middle' | 'highschool' | 'senior_arts' | 'ba_hons' | 'ba_prog';
  gradeRange: string;
  badge: string;
  mode: string; // "Online + Offline"
  tagline: string;
  description: string;
  subjects: string[];
  features: string[];
  timing: string;
  mentor: string;
  mentorImage: string;
  themeGradient: string;
  accentColor: string;
  btnGradient: string;
  syllabusModules: {
    title: string;
    topics: string[];
  }[];
}

export const academicBatchesData: AcademicBatch[] = [
  {
    id: 'nursery-to-5',
    title: 'Nursery to Class 5th (Primary Foundation Batch)',
    shortTitle: 'Nursery to Class 5',
    category: 'primary',
    gradeRange: 'Nursery - Class 5th',
    badge: 'FOUNDATIONAL CARE',
    mode: 'Online + Offline',
    tagline: 'Strong Basics, Handwriting Care & Fun-Learning Foundation',
    description: 'Specialized early childhood and primary coaching focused on building strong fundamentals in Maths, English, Science, and Hindi with personalized 1-on-1 attention.',
    subjects: ['Mathematics', 'English & Grammar', 'Environmental Studies (EVS)', 'Hindi', 'General Science', 'Handwriting & Activity Learning'],
    features: [
      'Personalized 1-on-1 Guidance for every child',
      'Daily Homework Assistance & School Project Care',
      'Handwriting Improvement & Phonics Practice',
      'Weekly Progress Reports & Regular Parent-Teacher Interaction',
      'Fun & Interactive Visual Learning Methods'
    ],
    timing: 'Flexible Morning & Evening Batches | Online + Offline',
    mentor: 'Vikas Kumar Gupta & Expert Faculty',
    mentorImage: '/new.jpeg',
    themeGradient: 'from-amber-600 via-orange-600 to-rose-700',
    accentColor: '#f97316',
    btnGradient: 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-black',
    syllabusModules: [
      {
        title: 'Mathematics Foundation',
        topics: ['Basic Operations & Mental Math', 'Number System & Tables', 'Word Problems', 'Shapes, Measurements & Geometry Basics']
      },
      {
        title: 'English Language & Grammar',
        topics: ['Phonics & Pronunciation', 'Vocabulary Building', 'Basic Grammar & Sentence Structure', 'Reading Comprehension & Handwriting']
      },
      {
        title: 'General Science & EVS',
        topics: ['Our Body & Health', 'Plants & Animals', 'Our Environment', 'Basic Experiments & Concepts']
      }
    ]
  },
  {
    id: 'class-5-to-8',
    title: 'Class 5th to 8th (Middle School Excellence Batch)',
    shortTitle: 'Class 5 to 8',
    category: 'middle',
    gradeRange: 'Class 5th - Class 8th',
    badge: 'CONCEPT MASTER',
    mode: 'Online + Offline',
    tagline: 'Deep Concept Clarity & Comprehensive School Exam Preparation',
    description: 'Empowering middle school students with clear conceptual understanding, analytical thinking, and structured study habits for top academic results.',
    subjects: ['Mathematics', 'Science (Physics, Chem, Bio)', 'Social Studies (SST)', 'English Grammar & Lit.', 'Hindi', 'Sanskrit'],
    features: [
      'Comprehensive Coverage of NCERT & School Syllabi',
      'Regular Chapter-Wise Written & MCQ Tests',
      'Doubt Clearing Sessions after Every Class',
      'Mental Ability & Olympiad Level Guidance',
      'Study Notes & Revision Formula Sheets'
    ],
    timing: 'Daily Morning & Evening Batches | Online + Offline',
    mentor: 'Vikas Kumar Gupta & Team',
    mentorImage: '/new.jpeg',
    themeGradient: 'from-blue-600 via-indigo-600 to-purple-800',
    accentColor: '#3b82f6',
    btnGradient: 'bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-black',
    syllabusModules: [
      {
        title: 'Advanced Mathematics',
        topics: ['Algebraic Expressions', 'Linear Equations', 'Ratio, Proportion & Commercial Math', 'Geometry & Mensuration']
      },
      {
        title: 'Integrated Science',
        topics: ['Physics Basics (Light, Motion, Force)', 'Chemistry (Matter, Acids & Bases)', 'Biology (Living Organisms & Ecosystem)']
      },
      {
        title: 'Social Science & Humanities',
        topics: ['History & Civilizations', 'Geography & Maps', 'Civics & Indian Constitution Basics']
      }
    ]
  },
  {
    id: 'class-8-to-10',
    title: 'Class 8th to 10th (High School & Board Special Batch)',
    shortTitle: 'Class 8 to 10',
    category: 'highschool',
    gradeRange: 'Class 8th - Class 10th Board',
    badge: 'TARGET 95%+ BOARD',
    mode: 'Online + Offline',
    tagline: 'Target 95%+ in Board Exams with Expert Mentorship & PYQ Practice',
    description: 'Rigorous preparation for Class 10th Board Exams and 8th-9th foundation with chapter-wise tests, previous year papers, and proven exam techniques.',
    subjects: ['Mathematics (Basic & Standard)', 'Science (Phy, Chem, Bio)', 'Social Science (Hist, Geog, Civ, Eco)', 'English Language', 'Hindi'],
    features: [
      'Target 95%+ Board Exam Strategy by Vikas Sir',
      'Solving 10-Years Previous Year Question (PYQ) Papers',
      'Strict Board Pattern Mock Tests & Answer Evaluation',
      'Chapter-Wise Formulas, Diagrams & NCERT Solutions',
      'Dedicated Doubt Classes & Individual Attention'
    ],
    timing: 'Special Board Batches | Online + Offline',
    mentor: 'Vikas Kumar Gupta',
    mentorImage: '/new.jpeg',
    themeGradient: 'from-emerald-600 via-teal-600 to-cyan-800',
    accentColor: '#10b981',
    btnGradient: 'bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-500 hover:to-teal-500 text-black',
    syllabusModules: [
      {
        title: 'Class 10th Mathematics Board Mastery',
        topics: ['Real Numbers & Polynomials', 'Quadratic Equations & AP', 'Coordinate Geometry & Trigonometry', 'Circles, Surface Areas & Statistics']
      },
      {
        title: 'Science (Physics, Chemistry, Biology)',
        topics: ['Chemical Reactions & Electricity', 'Light Reflection & Human Eye', 'Life Processes & Reproduction', 'Carbon & Periodic Classification']
      },
      {
        title: 'Social Science & Board Answer Writing',
        topics: ['Rise of Nationalism & India', 'Resources & Water Development', 'Political Parties & Outcomes', 'Development & Money/Credit']
      }
    ]
  },
  {
    id: 'class-10-to-12-arts',
    title: 'Class 10th to 12th (Only for Arts Stream Specialist)',
    shortTitle: 'Class 10 to 12 (Arts)',
    category: 'senior_arts',
    gradeRange: 'Class 11th & 12th Arts Stream',
    badge: 'ARTS SPECIALIST BATCH',
    mode: 'Online + Offline',
    tagline: 'Master Humanities, NCERT Deep Dive & High-Scoring Board Techniques',
    description: 'Dedicated Arts Stream coaching for Class 11th & 12th Board Exams. Specialized in History, Political Science, Geography, Economics, and Humanities.',
    subjects: ['Political Science', 'History', 'Geography & Map Work', 'Sociology', 'Economics', 'Psychology', 'English Core/Elective'],
    features: [
      'Exclusive Arts Stream Focus with In-Depth NCERT Explanations',
      'High-Scoring Long Answer & Map Work Training',
      'Board Exam PYQ Solutions & Practice Worksheets',
      'CUET Entrance Foundation & General Test Prep',
      'Personal Mentorship by Subject Specialists'
    ],
    timing: 'Morning & Evening Batches | Online + Offline',
    mentor: 'Vikas Kumar Gupta & Arts Experts',
    mentorImage: '/new.jpeg',
    themeGradient: 'from-rose-600 via-pink-600 to-purple-800',
    accentColor: '#ec4899',
    btnGradient: 'bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-black',
    syllabusModules: [
      {
        title: 'Political Science (Class 11 & 12)',
        topics: ['Contemporary World Politics', 'Politics in India Since Independence', 'Indian Constitution & Political Theory']
      },
      {
        title: 'History & Geography Specialization',
        topics: ['Themes in Indian & World History', 'Human Geography & Indian Economy', 'Map Marking & Diagram Mastery']
      },
      {
        title: 'Sociology, Economics & Writing Skills',
        topics: ['Indian Society & Social Change', 'Introductory Micro & Macro Economics', 'Board Style Descriptive Answer Crafting']
      }
    ]
  },
  {
    id: 'ba-honours',
    title: 'BA (Honours) - Graduation Degree Batch',
    shortTitle: 'BA (Honours)',
    category: 'ba_hons',
    gradeRange: 'Undergraduate BA (Hons)',
    badge: 'UNIVERSITY DEGREE BATCH',
    mode: 'Online + Offline',
    tagline: 'University Syllabus Coverage (DU, SOL, IGNOU) & Exam-Oriented Prep',
    description: 'Professional guidance for BA (Honours) students across Political Science, History, Economics, English, and Hindi honours programs with exam notes & assignments.',
    subjects: ['Political Science (Hons)', 'History (Hons)', 'Economics (Hons)', 'English (Hons)', 'Hindi (Hons)', 'Generic Electives (GE)'],
    features: [
      'Complete Coverage for DU Regular, DU SOL, IGNOU & State Universities',
      'University Exam Oriented Handcrafted Notes & Assignments',
      'Deep Analytical & Essay-Style Answer Writing Coaching',
      'Previous 10-Year Question Paper Solutions',
      'Competitive Exams (UPSC, State PSC, SSC) Groundwork'
    ],
    timing: 'Flexible Batches for College Students | Online + Offline',
    mentor: 'Vikas Kumar Gupta & Senior Scholars',
    mentorImage: '/new.jpeg',
    themeGradient: 'from-purple-700 via-violet-700 to-indigo-900',
    accentColor: '#a855f7',
    btnGradient: 'bg-gradient-to-r from-purple-400 to-violet-400 hover:from-purple-500 hover:to-violet-500 text-black',
    syllabusModules: [
      {
        title: 'Core Discipline Honours Papers',
        topics: ['Classical & Modern Political Philosophy', 'Ancient, Medieval & Modern History', 'Macroeconomic Theory & International Trade']
      },
      {
        title: 'University Examination Preparation',
        topics: ['Structure of 15 & 20 Marks Essay Answers', 'Assignment Solution Guidance', 'Critical Thinking & Historiography']
      }
    ]
  },
  {
    id: 'ba-program',
    title: 'BA (Program) - Graduation General Degree Batch',
    shortTitle: 'BA (Program)',
    category: 'ba_prog',
    gradeRange: 'Undergraduate BA (Program / General)',
    badge: 'GRADUATION SUCCESS BATCH',
    mode: 'Online + Offline',
    tagline: 'Comprehensive Coaching for DU SOL, Regular & IGNOU BA Program',
    description: 'Complete coaching for BA Program / General degree students covering all discipline courses, SEC, AEC, and GE subjects with high pass guarantee.',
    subjects: ['Discipline Courses (Pol Sci, History, Eco, Soc)', 'Ability Enhancement (AEC)', 'Skill Enhancement (SEC)', 'Value Addition (VAC)'],
    features: [
      'Tailored Syllabus for DU SOL, NCWEB, IGNOU & Regular Colleges',
      'Simple Explanation in Hindi & English Medium',
      'Important Expected Questions & Ready-to-Memorize Notes',
      'Flexible Timings for Working Professionals & Distance Learners',
      'Online + Offline Live Classes & Recorded Lectures'
    ],
    timing: 'Weekend & Weekday Flexible Batches | Online + Offline',
    mentor: 'Vikas Kumar Gupta & Faculty',
    mentorImage: '/new.jpeg',
    themeGradient: 'from-violet-700 via-indigo-700 to-slate-900',
    accentColor: '#8b5cf6',
    btnGradient: 'bg-gradient-to-r from-indigo-400 to-purple-400 hover:from-indigo-500 hover:to-purple-500 text-black',
    syllabusModules: [
      {
        title: 'BA Program Discipline Papers',
        topics: ['Introduction to Political Theory & International Relations', 'History of India from Earliest Times to Modern', 'Principles of Microeconomics & Public Finance']
      },
      {
        title: 'Ability & Skill Enhancement Papers',
        topics: ['Environmental Studies & English Communication', 'Digital Empowerment & General Studies', 'Solved 10-Year Question Bank']
      }
    ]
  }
];
