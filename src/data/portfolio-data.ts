// Single source of truth for all portfolio content.
// Edit this file to update the site — no component changes needed.

export const personalInfo = {
  name: "Ritesh Kumar Singh",
  initials: "RKS",
  phone: "+91-9026420457",
  email: "ariteshkumarsingh1000@gmail.com",
  github: "https://github.com/Ritesh9140",
  githubHandle: "github.com/Ritesh9140",
  linkedin: "https://linkedin.com/in/ritesh-singh-377b95255",
  linkedinHandle: "linkedin.com/in/ritesh-singh-377b95255",
  location: "Senapati, Manipur, India",
  photoUrl: "/profile.jpg",
  avatarUrl: "/profile-avatar.jpg",
  tagline: "AI & Data Science Engineer | Data Analyst",
  typingWords: [
    "AI/ML Engineer",
    "Data Analyst",
    "Computer Vision Enthusiast",
  ],
  intro:
    "I build real-time, intelligent systems — from computer-vision pipelines that track objects across camera feeds to full-stack products people actually use.",
  resumeUrl: "/resume.pdf",
  // Create a free form at https://formspree.io (sign up → New Form → verify your
  // email), then replace "YOUR_FORM_ID" below with the ID from your form's endpoint
  // URL (https://formspree.io/f/xxxxxxxx). Until then, the Contact form falls back
  // to opening a pre-filled mailto draft instead of delivering straight to your inbox.
  formEndpoint: "https://formspree.io/f/YOUR_FORM_ID",
};

export const about = {
  paragraphs: [
    "I'm a BTech Computer Science student specializing in AI & Data Science at the Indian Institute of Information Technology, Senapati, Manipur (2022–2026), currently holding a CGPA of 7.28.",
    "My work sits at the intersection of computer vision, real-time systems, and full-stack development — I like building things that see, track, and respond to the world, and shipping them as products people can actually click on.",
    "Outside coursework and projects, I've solved 250+ DSA problems on LeetCode and GeeksforGeeks, and I'm currently leading an AI/ML surveillance project sponsored by the Indian Army and Assam Rifles.",
  ],
  stats: [
    { label: "DSA Problems Solved", value: "250+" },
    { label: "CGPA", value: "7.28" },
    { label: "Funded Project", value: "₹50L+" },
    { label: "Graduating", value: "2026" },
  ],
};

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  points: string[];
  highlight?: boolean;
}

export const experience: ExperienceItem[] = [
  {
    role: "Data Analyst",
    org: "K2 Analytics Finishing School Pvt. Ltd.",
    period: "Jun 2026 – Present",
    points: [
      "Developed a real-time AI inventory monitoring system using YOLOv11, OpenCV, and ByteTrack for truck and package tracking.",
      "Built a ReID-based object tracking pipeline with duplicate suppression and logical ID management for accurate counting.",
      "Optimized real-time video processing through asynchronous streaming, event logging, and performance tuning.",
    ],
  },
  {
    role: "Real-Time AI Surveillance System — Indian Army & Assam Rifles Sponsored Project",
    org: "Under Dr. K. Nongmeikapam",
    period: "Jun 2025 – Dec 2025",
    points: [
      "Leading an AI/ML project for the Indian Army & Assam Rifles, funded with over ₹50 lakhs, under Dr. K. Nongmeikapam.",
      "Engineered a real-time, multi-camera security system for simultaneous video stream processing and facial recognition.",
      "Developed a high-priority suspect tracking system with distinct visual and remote notification alerts.",
    ],
    highlight: true,
  },
  {
    role: "Summer Intern",
    org: "Zidio Development",
    period: "Apr 2025 – May 2025",
    points: [
      "Architected a full-stack e-commerce platform using the MERN stack, building RESTful APIs and optimizing MongoDB schemas.",
      "Engineered a secure, responsive UI with React.js and Redux, integrating a payment gateway with robust error handling.",
    ],
  },
];

export interface ProjectItem {
  title: string;
  description: string;
  bullets: string[];
  tech: string[];
  github?: string;
  demo?: string;
}

export const projects: ProjectItem[] = [
  {
    title: "DevKutumbh — Collaborative Developer Platform",
    description:
      "A real-time collaborative IDE for remote pair programming, with live code sync and built-in video calling.",
    bullets: [
      "Real-time collaborative IDE using React 19 and Node.js, integrating Monaco Editor with WebSockets for multi-language syntax highlighting and live code sync.",
      "Secure backend with Express + MongoDB + JWT auth; HD video calling and in-app chat via Stream SDK for remote pair programming.",
    ],
    tech: ["React", "Node.js", "MongoDB", "Stream SDK", "Monaco Editor"],
    github: "https://github.com/Ritesh9140",
  },
  {
    title: "Smart Attendance System with Liveness Detection",
    description:
      "An anti-spoofing attendance system that verifies a live human presence before marking attendance.",
    bullets: [
      "Anti-spoofing liveness check with real-time blink detection using dlib's Eye Aspect Ratio (EAR) to reject static images.",
      "Session-based reappearance logic for continuous presence verification; automated daily CSV audit reports with snapshots.",
    ],
    tech: ["Python", "OpenCV", "dlib", "face_recognition", "NumPy"],
    github: "https://github.com/Ritesh9140",
  },
];

export interface SkillGroup {
  category: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    items: ["C++", "C", "Python", "JavaScript", "TypeScript", "HTML", "CSS", "R", "PHP"],
  },
  {
    category: "Technologies",
    items: [
      "React",
      "Node.js",
      "REST APIs",
      "TensorFlow",
      "NumPy",
      "LLMs",
      "Pandas",
      "Power BI",
      "Tableau",
    ],
  },
  {
    category: "Dev Tools",
    items: ["VS Code", "Git", "GitHub", "GitHub Copilot", "Excel", "Statistics"],
  },
  {
    category: "Databases",
    items: ["MySQL", "MongoDB"],
  },
];

export const achievements: string[] = [
  "Leading an AI & ML project for Indian Army & Assam Rifles, funded with over ₹50 lakhs, under Dr. K. Nongmeikapam.",
  "Selected for Smart India Hackathon (SIH) 2024 Internal Hackathon at IIIT Manipur.",
  "Secured 2nd Prize at Ideathon (MTU Manipur).",
  'NPTEL certifications: "The Joy of Computing using Python" and "Data Analysis with Python."',
  "Solved 250+ DSA problems on LeetCode and GeeksforGeeks.",
];

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  detail: string;
}

export const education: EducationItem[] = [
  {
    school: "Indian Institute of Information Technology, Senapati, Manipur",
    degree: "BTech, Computer Science (AI & Data Science)",
    period: "2022 – 2026",
    detail: "CGPA: 7.28",
  },
  {
    school: "Central Hindu School",
    degree: "AISSCE (Class XII)",
    period: "2020 – 2021",
    detail: "87.8%",
  },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "achievements", label: "Achievements" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
