export const profile = {
  name: 'Arya Bhaktwarti',
  displayName: 'ARYA BHAKTWARTI',
  tagline: 'Building Intelligent Solutions Through Code & Innovation.',
  rotatingRoles: [
    'Software Engineer',
    'Machine Learning Enthusiast',
    'Quantum Computing Explorer',
  ],
  intro:
    'Aspiring software engineer with a B.Tech in Information Technology, focused on Java, SQL, DSA, Python-based machine learning, and quantum computing applications.',
  highlightQuote:
    'Exploring the intersection of software engineering, machine learning and quantum technologies.',
  email: 'bhaktwartiarya@gmail.com',
  phone: '+91 9075749081',
  phoneHref: 'tel:+919075749081',
  linkedinLabel: 'linkedin.com/in/arya',
  linkedinUrl: 'https://linkedin.com/in/arya',
  githubLabel: 'github.com/aryabhaktwarti',
  githubUrl: 'https://github.com/aryabhaktwarti',
  resumeUrl: `${import.meta.env.BASE_URL}Arya_Bhaktwarti_Resume.txt`,
  resumeFileName: 'Arya_Bhaktwarti_Resume.txt',
};

export const education = {
  degree: 'B.Tech – Information Technology',
  institution: 'G H Raisoni College of Engineering, Nagpur',
  graduation: 'Expected Graduation: 2027',
  cgpa: '7.78 / 10',
};

export const skillCategories = [
  {
    id: 'programming',
    title: 'Programming',
    skills: ['Java', 'Python', 'SQL'],
    accent: 'blue',
  },
  {
    id: 'web',
    title: 'Web Development',
    skills: ['HTML5', 'CSS3'],
    accent: 'purple',
  },
  {
    id: 'core',
    title: 'Core Computer Science',
    skills: ['OOPS', 'DBMS', 'Operating Systems', 'Computer Networks'],
    accent: 'blue',
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    skills: ['Scikit-learn', 'SVM', 'PCA'],
    accent: 'purple',
  },
  {
    id: 'quantum',
    title: 'Quantum Computing',
    skills: ['Qiskit', 'Quantum SVM'],
    accent: 'blue',
  },
  {
    id: 'tools',
    title: 'Tools',
    skills: ['Streamlit', 'VS Code', 'MySQL'],
    accent: 'purple',
  },
];

export const qmlIds = {
  name: 'Quantum Machine Learning Based Intrusion Detection System (QML-IDS)',
  shortName: 'QML-IDS',
  category: 'B.Tech Major Project · 2026',
  description:
    'An end-to-end intrusion detection system combining classical and quantum machine learning approaches to identify malicious network activities.',
  techStack: ['Python', 'Qiskit', 'Scikit-learn', 'Streamlit', 'CICIDS2017'],
  pipelineSteps: [
    'Data Cleaning & Label Conversion',
    'StandardScaler & PCA',
    'Classical SVM & 4-Qubit QSVM',
    'Interactive Streamlit Dashboard',
  ],
  liveDetection: {
    label: '5,000-Record Live Detection Experiment',
    model: 'Classical SVM',
    metrics: [
      { label: 'Live Detection Accuracy', value: '95.56%', numeric: 95.56 },
      { label: 'Attack Precision', value: '98.98%', numeric: 98.98 },
      { label: 'Attack Recall', value: '86.70%', numeric: 86.7 },
    ],
  },
  balancedBenchmark: {
    label: '100-Record Balanced Test Benchmark',
    bottleneck: 'Quantum kernel computation: 860.6 s',
    models: [
      { name: 'Classical SVM', accuracy: 90, color: '#38BDF8', note: 'Baseline classical model' },
      { name: 'Quantum SVM (4 qubits)', accuracy: 72, color: '#8B5CF6', note: 'Qiskit quantum kernel' },
    ],
  },
  highlights: [
    'Built an end-to-end pipeline: data cleaning, label conversion, StandardScaler and PCA feeding a classical SVM and a Qiskit Quantum SVM (4 qubits).',
    'Compared both models on a balanced 100-record test (Classical SVM 90% vs QSVM 72% accuracy) and identified quantum kernel computation (860.6 s) as the main bottleneck.',
    'Evaluated live detection with the classical SVM on 5,000 records: 95.56% accuracy, 98.98% attack precision, and 86.70% attack recall.',
    'Developed an interactive Streamlit dashboard displaying predictions, accuracy, and processing time of both models.',
  ],
};

export const secondaryProjects = [
  {
    id: 'qkd-guard',
    title: 'QKD-Guard',
    subtitle: 'ML Detection of Eavesdropping on BB84 QKD Links',
    category: 'Personal Project · Extends QML-IDS · 2026',
    status: 'In Progress',
    description:
      'A BB84 quantum key distribution simulator with partial eavesdropping detection powered by classical and quantum-kernel SVMs.',
    achievement: '94% detection of small eavesdropping attacks (15–30% photons) vs 20% for QBER > 11%',
    tech: ['Python', 'Qiskit', 'Scikit-learn'],
    highlights: [
      'Developed a BB84 quantum key distribution simulator with partial eavesdropping.',
      'Generated a 4,000-session simulated dataset.',
      'SVM detected 94% of small eavesdropping attacks (15–30% of photons) that a QBER > 11% threshold caught only 20% of.',
      'Benchmarked a 6-qubit quantum-kernel SVM against a classical SVM (95.3% vs 96.0% accuracy) using cross-validation.',
    ],
  },
  {
    id: 'skill-archive',
    title: 'Skill Archive',
    subtitle: 'Skill Decay and Knowledge Retention Tracker',
    category: 'Research Project · GHRCE',
    status: 'In Progress',
    description:
      'Research project focused on understanding skill decay and tracking long-term knowledge retention, formatted as an IEEE-style paper.',
    achievement: 'IEEE-formatted research paper currently in progress',
    tech: ['Research Paper', 'IEEE Style'],
    highlights: [
      'Focused on tracking skill decay and modeling knowledge retention over time.',
      'Currently authoring an IEEE-formatted research paper at GHRCE.',
    ],
  },
];

export const experience = [
  {
    id: 'ankhub',
    role: 'JR. SOFTWARE ENGINEER (INTERN)',
    company: 'AnkHub Technology Services',
    location: 'Nagpur, Maharashtra',
    type: 'Internship · 6 Months',
    period: '17 December 2026 – Present',
    current: true,
    description:
      'Currently gaining practical exposure to software and application development, ERP workflows, database operations, and technology-driven business processes.',
    exposure: [
      'Exploring software and application development workflows.',
      'Understanding ERP modules and business process management.',
      'Working with internal teams on application-related activities.',
      'Gaining exposure to product functionality, debugging and process optimization.',
      'Understanding database operations and reporting.',
      'Developing practical technical and problem-solving skills.',
    ],
    tags: ['Software Development', 'ERP Workflows', 'Database Operations', '6 Months'],
  },
  {
    id: 'codsoft',
    role: 'Web Development Intern',
    company: 'CodSoft',
    location: 'Virtual',
    type: 'Previous Internship · 4 Weeks',
    period: 'January – February 2026',
    current: false,
    description:
      'Completed a four-week virtual internship in web development using HTML5 and CSS3.',
    exposure: [],
    tags: ['HTML5', 'CSS3', '4 Weeks'],
  },
];

export const certifications = [
  {
    title: "India's Largest Speckathon",
    detail: 'Recognized by Limca Book of Records',
    kind: 'Participation',
  },
  {
    title: 'HACKRONYX 2.0',
    detail: 'St. Vincent Pallotti College of Engineering and Technology',
    kind: 'Participation',
  },
  {
    title: 'Python Training',
    detail: 'Spoken Tutorial Project, IIT Bombay (Python 3.4.3)',
    kind: 'Completion',
  },
  {
    title: 'The Quantum Era',
    detail: 'Public event organized by TECH-NXT Association',
    kind: 'Participation',
  },
];

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'qml-ids', label: 'QML-IDS' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];
