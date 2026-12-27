// Single source of truth for all portfolio content.
// Edit this file to update the site — no component changes needed.
// Content matches the resume served at /resume.pdf.

export const personalInfo = {
  name: "Ritesh Kumar Singh",
  role: "Data Analyst",
  phone: "+91-9026420457",
  email: "ariteshkumarsingh1000@gmail.com",
  github: "https://github.com/Ritesh9140",
  githubHandle: "github.com/Ritesh9140",
  linkedin: "https://linkedin.com/in/ritesh-singh-377b95255",
  linkedinHandle: "linkedin.com/in/ritesh-singh-377b95255",
  portraitUrl: "/portrait-round.jpg",
  avatarUrl: "/profile-avatar.jpg",
  intro:
    "I turn raw operational and video data into structured datasets, evaluation metrics and insights a team can act on.",
  resumeUrl: "/resume.pdf",
  resumeFileName: "Ritesh_Kumar_Singh_Resume.pdf",
  // Create a free form at https://formspree.io (sign up → New Form → verify your
  // email), then replace "YOUR_FORM_ID" below with the ID from your form's endpoint
  // URL (https://formspree.io/f/xxxxxxxx). Until then, the Contact form falls back
  // to opening a pre-filled mailto draft instead of delivering straight to your inbox.
  formEndpoint: "https://formspree.io/f/YOUR_FORM_ID",
};

export const about = {
  lead: "I work in SQL, Python, Pandas and Power BI, and I use statistics and machine learning when a question needs them.",
  body: "I hold a BTech in Computer Science, specialised in AI and Data Science, from IIIT Senapati, Manipur. At K2 Analytics I build the pipeline that turns warehouse CCTV footage into event logs people can query, and I measure how far each model version can be trusted.",
};

export interface ExperienceItem {
  role: string;
  org: string;
  /** Heading above the organisation on the label. Defaults to "Company". */
  orgLabel?: string;
  period: string;
  points: string[];
  tech: string[];
  /** Drawn as a truckload in TruckFigure, which is built for 98 of 99. */
  accuracy?: { exact: number; total: number; title: string; note: string };
}

export const experience: ExperienceItem[] = [
  {
    role: "Data Analyst",
    org: "K2 Analytics Finishing School Pvt. Ltd.",
    period: "Jan 2026 – Present",
    points: [
      "Built a data pipeline that converts warehouse CCTV footage into structured event logs: truck IDs, package counts and timestamps.",
      "Tracked 15 model versions in the MLflow Model Registry with custom metrics: exact-match rate, mean absolute count error and worst-case error.",
      "Analysed per-sample counting errors to find the main failure causes, duplicate IDs and occlusion, then fixed them with ReID-based duplicate suppression and logical ID management.",
    ],
    tech: ["Python", "YOLO", "ByteTrack", "MLflow", "Pandas", "EDA"],
    accuracy: {
      exact: 98,
      total: 99,
      title: "test samples counted exactly by the best model version",
      note: "One box per test sample. The mean error is 0.04 packages.",
    },
  },
  {
    role: "Project Lead, Real-Time AI Surveillance System",
    org: "Indian Army and Assam Rifles",
    orgLabel: "Sponsored by",
    period: "Jun 2025 – Dec 2025",
    points: [
      "Led an AI/ML project, funded with over ₹50 lakh, under Dr. K. Nongmeikapam to build a real-time, multi-camera system for video stream processing and facial recognition.",
      "Developed high-priority suspect tracking with visual and remote notification alerts to speed up security response.",
    ],
    tech: ["Computer vision", "Facial recognition", "Multi-camera video"],
  },
  {
    role: "Summer Intern",
    org: "Zidio Development",
    period: "Apr 2025 – May 2025",
    points: [
      "Built a MERN e-commerce platform, designing the MongoDB data models and REST APIs for orders, products and payments.",
    ],
    tech: ["MongoDB", "Express", "React", "Node.js", "REST APIs"],
  },
];

export interface Finding {
  title: string;
  note: string;
  /** Full length of the bar track, in the same unit as the values. */
  max: number;
  bars: { label: string; value: number; display: string; detail: string; emphasis?: boolean }[];
}

export const featuredProject = {
  title: "E-Commerce Sales & Customer Analytics",
  summary:
    "I analysed 99K+ real orders across 9 MySQL tables with 15 SQL queries (joins, CTEs and window functions), then built a Power BI dashboard with DAX KPIs, slicers and a revenue trend up 138% year on year.",
  tech: ["SQL", "MySQL", "Python", "Pandas", "Power BI"],
  github: "https://github.com/Ritesh9140/E-Commerce-Sales-Customer-Analytics",
  findings: [
    {
      title: "Late deliveries drag down reviews",
      note: "Average stars out of 5. The gap is significant (t-test, p\u00a0<\u00a00.001).",
      max: 5,
      bars: [
        { label: "On time", value: 4.29, display: "4.29", detail: "On-time orders average 4.29 of 5 stars" },
        { label: "Late", value: 2.57, display: "2.57", detail: "Late orders average 2.57 of 5 stars", emphasis: true },
      ],
    },
    {
      title: "Over half of late orders get 1–2 stars",
      note: "Share of reviews at 1–2 stars. Northeast states had the worst delays, up to 23% late.",
      max: 100,
      bars: [
        { label: "On time", value: 9, display: "9%", detail: "9% of on-time orders were rated 1–2 stars" },
        { label: "Late", value: 54, display: "54%", detail: "54% of late orders were rated 1–2 stars", emphasis: true },
      ],
    },
    {
      title: "A small at-risk group is worth winning back",
      note: "The at-risk group in the RFM segmentation. Only 3% of all customers return.",
      max: 100,
      bars: [
        { label: "Of customers", value: 15, display: "15%", detail: "The at-risk group is 15% of customers" },
        { label: "Of revenue", value: 29, display: "29%", detail: "The at-risk group holds 29% of revenue", emphasis: true },
      ],
    },
  ] as Finding[],
};

export const attendanceProject = {
  title: "Smart Attendance System with Liveness Detection",
  bullets: [
    "Checks for a live person using Eye Aspect Ratio (EAR) blink detection, so holding up a photo does not work.",
    "Writes daily CSV audit reports with attendance KPIs and verification snapshots, replacing manual registers.",
  ],
  tech: ["Python", "OpenCV", "dlib", "Pandas"],
  github: "https://github.com/Ritesh9140/Face-Recognition",
};

export const otherProject = {
  title: "DevKutumbh, a collaborative coding platform",
  bullets: [
    "A real-time collaborative IDE with live code sync, syntax highlighting for multiple languages, HD video calls and in-app chat.",
  ],
  tech: ["React", "Node.js", "MongoDB", "Stream SDK", "Monaco Editor"],
  github: "https://github.com/Ritesh9140/Devkutumbh---A-developer-platform",
};

export interface SkillGroup {
  category: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  { category: "Languages", items: ["Python", "SQL", "R", "C++", "JavaScript"] },
  {
    category: "Data analysis",
    items: [
      "Pandas",
      "NumPy",
      "SciPy",
      "EDA",
      "Statistics",
      "Hypothesis testing",
      "RFM segmentation",
      "Data cleaning",
    ],
  },
  {
    category: "Visualization and BI",
    items: ["Power BI (DAX)", "Tableau", "Advanced Excel", "Matplotlib", "KPI reporting"],
  },
  {
    category: "Machine learning",
    items: [
      "Scikit-learn",
      "TensorFlow",
      "Regression",
      "Classification",
      "Clustering",
      "Model evaluation",
      "OpenCV",
    ],
  },
  {
    category: "Databases and tools",
    items: ["MySQL", "MongoDB", "MLflow", "Git", "GitHub", "REST APIs"],
  },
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
    degree: "BTech in Computer Science (AI and Data Science)",
    period: "2022 – 2026",
    detail: "CGPA 7.28",
  },
  {
    school: "Central Hindu School",
    degree: "AISSCE (Class XII)",
    period: "2020 – 2021",
    detail: "87.8%",
  },
];

export const achievements: { title: string; detail: string }[] = [
  { title: "2nd Prize, Ideathon", detail: "MTU Manipur" },
  { title: "Smart India Hackathon 2024", detail: "Selected for the internal hackathon at IIIT Manipur" },
  { title: "Data Analysis with Python", detail: "NPTEL certification" },
  { title: "The Joy of Computing using Python", detail: "NPTEL certification" },
  { title: "250+ data structures problems", detail: "Solved on LeetCode and GeeksforGeeks" },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
