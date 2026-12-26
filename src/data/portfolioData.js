export const PERSONAL_INFO = {
  name: 'SAIF UR REHMAN',
  displayName: 'Saif Ur Rehman',
  shortRole: 'ADP CS · LAHORE',
  cardRole: 'REACT DEVELOPER',
  degreeTag: 'ADP CS (2023 - 2025)',
  location: 'Lahore, Pakistan',
  fullLocation: 'Rachna Town, Shahdrah, Lahore, Pakistan',
  email: 'saifibr2004@gmail.com',
  phone: '+923094840711',
  phoneDisplay: '+92 309 4840711',
  whatsappUrl: 'https://wa.me/923094840711',
  githubUrl: 'https://github.com/angry-bird-2004',
  githubHandle: 'angry-bird-2004',
  linkedinUrl: 'https://www.linkedin.com/in/saif-ur-rehman2004',
  linkedinHandle: 'saif-ur-rehman2004',
  languages: 'Urdu (Native) | English (Average/Professional)',
  profileSummary:
    'Frontend Developer specializing in building interactive, visually polished web interfaces with advanced proficiency in JavaScript, React.js, Tailwind CSS, Bootstrap, and Django backend integration.',
  roles: [
    'Frontend Web Developer & React Specialist',
    'React.js Specialist',
    'Tailwind CSS Expert',
    'Full-Stack Django Developer',
  ],
};

export const KPI_STATS = [
  {
    value: '100%',
    valueColor: 'text-[#E85D3F]',
    label: 'CODE QUALITY',
    detail: 'Strict ESLint, Modular Architecture, Clean State Hooks',
  },
  {
    value: '15+',
    valueColor: 'text-[#38BDF8]',
    label: 'COMPLETED VIEWS',
    detail: 'Highly Interactive & Fully Responsive Frontend Pages',
  },
  {
    value: '24-HR',
    valueColor: 'text-[#F6F5F0]',
    label: 'RAPID MVP DELIVERY',
    detail: 'Fast Turnaround, Clean Handoff, Client Satisfaction',
  },
];

export const SKILL_CATEGORIES = [
  {
    title: 'FRONTEND CORE',
    subtitle: 'React & Modern JS',
    iconName: 'Layout',
    color: 'blue',
    barColor: 'bg-[#2563EB]',
    skills: [
      { name: 'React.js', level: 90 },
      { name: 'JavaScript (ES6+)', level: 88 },
      { name: 'HTML5 & CSS3', level: 95 },
    ],
  },
  {
    title: 'STYLING & UI',
    subtitle: 'Modern Frameworks',
    iconName: 'Palette',
    color: 'coral',
    barColor: 'bg-[#E85D3F]',
    skills: [
      { name: 'Tailwind CSS', level: 92 },
      { name: 'Bootstrap', level: 85 },
      { name: 'Responsive Layouts', level: 95 },
    ],
  },
  {
    title: 'BACKEND & APIS',
    subtitle: 'Django & REST',
    iconName: 'Server',
    color: 'blue',
    barColor: 'bg-[#2563EB]',
    skills: [
      { name: 'Django Framework', level: 78 },
      { name: 'REST APIs', level: 85 },
      { name: 'Node.js Basics', level: 72 },
    ],
  },
  {
    title: 'WORKFLOW & TOOLS',
    subtitle: 'Git & Deployment',
    iconName: 'Wrench',
    color: 'emerald',
    barColor: 'bg-[#10B981]',
    skills: [
      { name: 'Git & GitHub', level: 88 },
      { name: 'VS Code / DevTools', level: 92 },
      { name: 'Vercel Deploy', level: 85 },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'budget-tracker',
    title: 'SMART BUDGET TRACKER',
    navLabel: 'Smart Budget Tracker',
    subtitle: 'React + LocalStorage',
    category: ['react', 'utility'],
    description:
      'Practical financial management app supporting income/expense tracking, visual balance breakdown, multi-currency USD/PKR display, and persistent storage.',
    tech: ['React.js', 'Tailwind CSS', 'State Hooks'],
    iconName: 'Layout',
    hasDemo: 'budget',
    repoUrl: '',
  },
  {
    id: 'edu-sys',
    title: 'EDU-SYS MANAGEMENT PORTAL',
    navLabel: 'EDU-SYS Portal',
    subtitle: 'Full-Stack / Django',
    category: ['fullstack'],
    description:
      'Comprehensive educational management portal facilitating student registration, course tracking, grade evaluation, and role-based administrative controls.',
    tech: ['Django', 'Python', 'Bootstrap 5', 'REST API'],
    iconName: 'GraduationCap',
    hasDemo: '',
    repoUrl: '',
  },
  {
    id: 'cctv-stream',
    title: 'SMART CCTV STREAMING PORTAL',
    navLabel: 'CCTV Streaming',
    subtitle: 'Django + OpenCV',
    category: ['fullstack'],
    description:
      'Web-based surveillance system rendering real-time video feed processing, basic movement detection triggers, and multi-camera browser monitoring.',
    tech: ['Python', 'Django', 'OpenCV', 'WebSockets'],
    iconName: 'Server',
    hasDemo: '',
    repoUrl: '',
  },
  {
    id: 'arcade-game',
    title: 'NUMBER CHALLENGE ARCADE',
    navLabel: 'Number Arcade',
    subtitle: 'Interactive Game',
    category: ['react', 'utility'],
    description:
      'Engaging web game demonstrating state management, attempt tracking, score calculation, dynamic hint feedback, and smooth UI animations.',
    tech: ['React.js', 'Tailwind CSS', 'State Logic'],
    iconName: 'Zap',
    hasDemo: 'game',
    repoUrl: '',
  },
];

export const EDUCATION = [
  {
    period: '2023 - 2025',
    degree: 'Associate Degree Program in Computer Science (ADP CS)',
    institution: 'Riphah International College, Lahore',
    status: 'Enrolled / In Progress',
    accent: 'blue',
    statusStyle: 'bg-[#DBEAFE] text-[#1D4ED8] border-[#2563EB]/40',
  },
  {
    period: '2020 - 2022',
    degree: 'Intermediate (Higher Secondary Education)',
    institution: 'Govt Islamia College Civil Line, Lahore',
    status: 'Completed',
    accent: 'coral',
    statusStyle: 'bg-[#D1FAE5] text-[#047857] border-[#10B981]/40',
  },
];
