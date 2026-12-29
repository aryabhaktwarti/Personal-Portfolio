export const profile = {
  name: 'Arya Bhaktwarti',
  shortRole: 'B.Tech IT Student · Aspiring Software Engineer',
  headline:
    'Building thoughtful software across Java, Python, machine learning, and quantum computing.',
  objective:
    'Aspiring software engineer with a B.Tech in Information Technology, skilled in Java, SQL, DSA and Python-based ML. Seeking an entry-level role to contribute to impactful projects, continuously upskill, and deliver quality solutions.',
  email: 'bhaktwartiarya@gmail.com',
  linkedinLabel: 'linkedin.com/in/arya',
  linkedinUrl: 'https://linkedin.com/in/arya',
  resumeUrl: `${import.meta.env.BASE_URL}Arya_Bhaktwarti_Resume.txt`,
  resumeFileName: 'Arya_Bhaktwarti_Resume.txt',
  initials: 'AB',
};

export const education = {
  institution: 'G H Raisoni College of Engineering, Nagpur',
  degree: 'B.Tech, Information Technology',
  expected: 'Expected 2027',
  cgpa: '7.78 / 10',
};

export const skillGroups = [
  {
    category: 'Programming',
    items: ['Java', 'Python (basic)', 'SQL'],
  },
  {
    category: 'Web',
    items: ['HTML5', 'CSS3'],
  },
  {
    category: 'Core Concepts',
    items: ['OOPS', 'DBMS', 'OS', 'Computer Networks'],
  },
  {
    category: 'Tools',
    items: ['Streamlit', 'VS Code', 'MySQL (basic)'],
  },
  {
    category: 'Soft Skills',
    items: ['Communication', 'Leadership', 'Problem-Solving', 'Adaptability'],
  },
];

export const projects = [
  {
    id: 'qml-ids',
    title: 'Quantum Machine Learning Based Intrusion Detection System (QML-IDS)',
    shortTitle: 'QML-IDS',
    meta: 'B.Tech Major Project · 2026',
    status: null,
    featured: true,
    tech: ['Python', 'Qiskit', 'scikit-learn', 'Streamlit', 'CICIDS2017 dataset'],
    summary:
      'End-to-end intrusion detection pipeline comparing a classical SVM with a 4-qubit Qiskit Quantum SVM, paired with an interactive Streamlit dashboard.',
    metrics: [
      { label: 'Classical SVM (live, 5,000 records)', value: '95.56%' },
      { label: 'Attack Precision', value: '98.98%' },
      { label: 'Attack Recall', value: '86.70%' },
      { label: 'Quantum Kernel Time', value: '860.6 s' },
    ],
    highlights: [
      'Built an end-to-end pipeline: data cleaning, label conversion, StandardScaler and PCA feeding a classical SVM and a Qiskit Quantum SVM (4 qubits).',
      'Compared both models: classical SVM 90% vs QSVM 72% accuracy on a balanced 100-record test; identified quantum kernel computation (860.6 s) as the main bottleneck.',
      'Live detection with the classical SVM on 5,000 records: 95.56% accuracy, 98.98% attack precision, 86.70% attack recall.',
      'Developed an interactive Streamlit dashboard showing predictions, accuracy and processing time of both models.',
    ],
  },
  {
    id: 'qkd-guard',
    title: 'QKD-Guard: ML Detection of Eavesdropping on BB84 QKD Links',
    shortTitle: 'QKD-Guard',
    meta: 'Personal project (extends QML-IDS) · 2026',
    status: 'In progress',
    featured: false,
    hasDemo: true,
    tech: ['Python', 'Qiskit', 'scikit-learn'],
    summary:
      'BB84 quantum key distribution simulator with partial eavesdropping and ML-based detection that catches subtle attacks missed by a standard QBER > 11% threshold.',
    highlights: [
      'Personal project (extends QML-IDS), 2026.',
      'Built a BB84 simulator with partial eavesdropping and generated a 4,000-session simulated dataset; an SVM caught 94% of small attacks (15–30% of photons) that a QBER > 11% threshold caught only 20% of.',
      'Benchmarked a 6-qubit quantum-kernel SVM against a classical SVM (95.3% vs 96.0% accuracy) and used cross-validation to select the kernel scale.',
    ],
  },
  {
    id: 'skill-archive',
    title: 'Skill Archive: Skill Decay and Knowledge Retention Tracker',
    shortTitle: 'Skill Archive',
    meta: 'Research Paper · GHRCE',
    status: 'In progress',
    featured: false,
    hasDemo: false,
    tech: ['IEEE Style', 'Research Paper'],
    summary:
      'Ongoing research paper focused on tracking skill decay and knowledge retention, formatted in IEEE style.',
    highlights: [
      'Working on a research paper on tracking skill decay and knowledge retention, formatted in IEEE style.',
    ],
  },
];

export const internship = {
  role: 'Web Development Intern (Virtual)',
  company: 'CodSoft',
  period: 'Jan – Feb 2026',
  description:
    'Completed a 4-week virtual internship in web development using HTML5 and CSS3.',
  tags: ['HTML5', 'CSS3', '4-week virtual internship'],
};

export const certifications = [
  {
    type: 'Participation',
    text: "Participated in India’s Largest Speckathon, recognized by the Limca Book of Records",
    badge: 'Certificate',
  },
  {
    type: 'Participation',
    text: 'Participated in “HACKRONYX 2.0” at St. Vincent Pallotti College of Engineering and Technology, Nagpur',
    badge: 'Certificate',
  },
  {
    type: 'Completion',
    text: 'Completion of Python 3.4.3 Training conducted by Spoken Tutorial Project, IIT Bombay by Shrikant Solanke at G H Raisoni College of Engineering, Nagpur',
    badge: 'Certificate',
  },
  {
    type: 'Participation',
    text: 'Participated in the public event “The Quantum Era” organized by TECH-NXT Association, Nagpur',
    badge: 'Certificate',
  },
];

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'internship', label: 'Internship' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];
