export const profile = {
  name: 'Celsia Juvanitta J',
  eyebrow: 'SOFTWARE DEVELOPER · ML & DL ENTHUSIAST · SERVICENOW CSA CERTIFIED',
  role: 'Building Intelligent, Scalable, User-focused applications',
  pitch:
    'Aspiring AI and Software Developer with a solid foundation in Artificial Intelligence, software development, and problem-solving. Passionate about developing intelligent, scalable, and user-focused applications. Seeking opportunities to contribute to innovative projects, learn from experienced professionals, and deliver high-quality software solutions.',
  meta: [
    { label: 'CGPA', value: '8.73/10' },
    { label: 'HSC', value: '96.5%' },
    { label: 'Salem, Tamil Nadu', value: null },
  ],
  contact: {
    email: 'celsiajames2005@gmail.com',
    phone: '7010051120',
    leetcode: 'https://www.linkedin.com/in/celsia-juvanitta-j-950044289/',
    linkedin: 'https://www.linkedin.com/in/celsia-juvanitta-j-950044289/',
    github: 'https://github.com/CELSIAJUVANITTA10',
  },
}

export const education = [
  {
    tag: '2023–2027',
    school: 'Bannari Amman Institute of Technology',
    course: 'B.E. Electronics and Communication (currently pursuing) — Tamil Nadu, India',
    score: 'CGPA 8.73 / 10 — up to 6th semester',
  },
  {
    tag: 'HSC',
    school: "St. Mary's Matriculation Higher Secondary School",
    course: 'Tamil Nadu, India',
    score: '96.5%',
  },
]

export const skills = [
  {
    label: 'Languages',
    tags: ['C', 'Java — Intermediate', 'Python — Basics'],
  },
  {
    label: 'Web Development',
    tags: [
      'HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js',
      'Express.js', 'Bootstrap', 'Tailwind CSS', 'Figma',
    ],
  },
  {
    label: 'Data & APIs',
    tags: ['MySQL', 'MongoDB'],
  },
  {
    label: 'Core CS',
    tags: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'OS Basics', 'Networking'],
  },
  {
    label: 'AI / ML',
    tags: [
      'Machine Learning', 'Deep Learning', 'YOLO Object Detection',
      'Feature Engineering', 'Data Preprocessing', 'Prompt Engineering',
    ],
  },
  {
    label: 'Tools',
    tags: ['VS Code', 'Git', 'GitHub', 'Google Colab', 'MATLAB', 'Arduino', 'Raspberry Pi'],
  },
]

export const projects = [
  {
    id: '01',
    title: 'Wi-Fi Intelligent Band Switching System',
    role: 'Team Leader / ML Developer',
    points: [
      'Developed a hybrid ML-based optimization model for intelligent Wi-Fi band selection across 2.4/5/6 GHz.',
      'Improved network performance using real-time data analysis and enhanced switching reliability.',
    ],
    stack: ['Python', 'MATLAB', 'PSO', 'WaHO', 'GWO Optimisation'],
  },
  {
    id: '02',
    title: 'AI-Based Motorised Solar Scarecrow',
    role: 'Team Leader / Product Developer',
    points: [
      'Built an AI-based, solar-powered crop protection system with real-time animal/bird detection.',
      'Automated response system using sensor data, improving efficiency in agricultural monitoring.',
    ],
    stack: ['YOLO Object Detection', 'Raspberry Pi', 'PIR', 'Solar Panel'],
  },
  {
    id: '03',
    title: 'Invoice Data Extraction & Classification System',
    role: 'Individual',
    points: [
      'Built an AI-based system to extract and classify invoice data from PDFs and images.',
      'Used the Gemini API to convert unstructured data into structured format for real-time processing and automation.',
    ],
    stack: ['Python', 'Flask', 'Gemini LLM'],
  },
  {
    id: '04',
    title: 'AI-Powered Staff Attendance, Shift Scheduling & Payroll System',
    role: 'Individual — In Progress',
    points: [
      'Building a full-stack workforce management system for Bannari Amman Institute of Technology to automate attendance tracking, intelligent shift scheduling, payroll processing, and employee management.',
      'Integrating AI-driven analytics for attendance prediction, workforce insights, and decision support.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Python', 'FastAPI'],
  },
]

export const achievements = [
  {
    tag: "DevsHouse '25",
    text: 'Hackathon Finalist (National) — Motorised Solar Scarecrow using YOLO algorithm — Top 65 of 5000+ teams.',
  },
  {
    tag: "Ideathon '24",
    text: 'Winner at BIT — Motorised Solar Scarecrow using YOLO algorithm.',
  },
  {
    tag: "RASET '24",
    text: 'Research Presenter — IoT-based soil nutrient prediction & fertilizer recommendation (ML).',
  },
]

export const certifications = [
  {
    text:
      'ServiceNow Certified System Administrator (CSA) — Certified in ServiceNow administration, with practical experience in incident management, Service Catalog, ACLs, Business Rules, Client Scripts, UI Policies, and platform customization. Currently pursuing the ServiceNow Certified Application Developer (CAD) certification.',
  },
  {
    text:
      'Cisco — Basic Networking — Trained in core networking concepts; hands-on understanding of network configuration, protocols, and basic troubleshooting.',
  },
]

export const terminalLines = [
  '> optimizing_wifi_band(2.4GHz -> 6GHz)',
  '> detecting_object... [YOLO]',
  '> extracting_invoice_data.pdf',
  '> scheduling_shift() // in_progress',
]
