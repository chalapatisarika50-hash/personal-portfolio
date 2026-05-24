export interface Skill {
  name: string;
  level: number; // 0-100
  color: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Frontend Skills",
    skills: [
      { name: "React.js & Vite", level: 93, color: "bg-indigo-500" },
      { name: "HTML5 & CSS3 (Flex/Grid)", level: 95, color: "bg-orange-500" },
      { name: "JavaScript (ES6+)", level: 92, color: "bg-yellow-500" },
      { name: "Tailwind CSS", level: 95, color: "bg-teal-500" },
      { name: "TypeScript", level: 86, color: "bg-blue-600" }
    ]
  },
  {
    category: "Backend Skills",
    skills: [
      { name: "Node.js", level: 88, color: "bg-green-600" },
      { name: "Express.js", level: 90, color: "bg-gray-700" },
      { name: "REST APIs Proxying", level: 91, color: "bg-violet-605" },
      { name: "JWT Token Access Security", level: 85, color: "bg-red-500" }
    ]
  },
  {
    category: "Database Skills",
    skills: [
      { name: "MongoDB", level: 88, color: "bg-emerald-600" },
      { name: "MySQL / SQL Server", level: 84, color: "bg-blue-500" },
      { name: "Redis Cache Store", level: 75, color: "bg-rose-500" }
    ]
  },
  {
    category: "Programming Languages",
    skills: [
      { name: "Java Language Core", level: 82, color: "bg-red-650" },
      { name: "Python Scripting", level: 87, color: "bg-sky-500" },
      { name: "C++ Programming", level: 70, color: "bg-slate-500" }
    ]
  },
  {
    category: "Tools & Platforms",
    skills: [
      { name: "Git & GitHub Versioning", level: 92, color: "bg-zinc-800 dark:bg-zinc-200" },
      { name: "VS Code Editor Studio", level: 95, color: "bg-blue-505" },
      { name: "Dockerized Containers", level: 78, color: "bg-cyan-500" }
    ]
  }
];

export interface Experience {
  role: string;
  company: string;
  duration: string;
  description: string;
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
  details: string;
}

export const EDUCATION_HISTORY: Education[] = [
  {
    degree: "B.Tech / B.S. in Computer Science & Engineering",
    institution: "Stanford University",
    duration: "2020 - 2024",
    details: "Specialization in Distributed Systems and Artificial Intelligence. Graduated with Honors (Summa Cum Laude, GPA 3.9/4.0). Completed research on fast distributed packet sync workflows."
  },
  {
    degree: "Intermediate Education (Class XII)",
    institution: "Heights Senior Residency College",
    duration: "2018 - 2020",
    details: "Specialized in Mathematics, Physics, and Chemistry. Graduated with Top Honors distinction status (98.2% aggregate score) and Merit list ranking."
  },
  {
    degree: "SSC (Secondary School Certificate)",
    institution: "Stanford Global Public School",
    duration: "2016 - 2018",
    details: "Core standard studies focusing on mathematics, physical sciences, computer logic, and language. Graduated with a flawless 10/10 Cumulative GPA."
  }
];

export const EXPERIENCE_TIMELINE: Experience[] = [
  {
    role: "Senior Full-Stack Cloud Architect",
    company: "InnovateTech Labs",
    duration: "2025 - Present",
    description: "Design low-latency API proxy layers using Express and Node to streamline Gemini cognitive model responses. Lead migration of standard databases into localized high-volume Mongo backplanes. Key skills: Node.js, TypeScript, Cloud Security."
  },
  {
    role: "Full-Stack Software Engineer",
    company: "Stellar Web Solutions",
    duration: "2024 - 2025",
    description: "Built and maintained React web applications with sub-second paint times. Developed microservices to orchestrate complex ledger synchronization. Key skills: React, Redux, Performance Tuning."
  },
  {
    role: "Software Engineering Intern",
    company: "Google Chrome Core Team",
    duration: "Summer 2023 (3 Months)",
    description: "Optimized network request pre-render strategies on the sandboxed iframe render systems. Developed clean automated test layouts. Learned key skills: Blazing fast performance optimization, unit testing suite design, complex browser sandbox mechanics."
  },
  {
    role: "Full-Stack Developer Intern",
    company: "Salesforce Platform Cloud",
    duration: "Summer 2022 (3 Months)",
    description: "Modified and scaled persistent database microservices by streamlining recursive MySQL join maps. Handled dynamic table schemas. Learned key skills: Relational database optimizations, REST endpoint design, secure JWT cookies filter strategies."
  }
];

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: "Layout" | "Database" | "Cpu" | "Globe" | "Layers";
}

export const SERVICES_CATALOG: Service[] = [
  {
    id: "s-1",
    title: "Web Application Design",
    description: "Crafting beautiful, high-conversion responsive web interfaces using modern glassmorphism aesthetic styling guidelines.",
    iconName: "Globe"
  },
  {
    id: "s-2",
    title: "Frontend Development",
    description: "Optimizing Vite and React applications for lightning fast load times, semantic components, and modular state management.",
    iconName: "Layout"
  },
  {
    id: "s-3",
    title: "Backend Development",
    description: "Architecting secure, bulletproof Express/Node API structures with custom analytical dashboards and JWT shield integrations.",
    iconName: "Cpu"
  },
  {
    id: "s-4",
    title: "Database Engineering",
    description: "Designing high-scale database query workflows using optimized MongoDB pipelines, Redis setups, and MySQL structures.",
    iconName: "Database"
  },
  {
    id: "s-5",
    title: "API Design & Scaling",
    description: "Creating developer-friendly, rate-limited and documented REST APIs suited to scale up dynamically across multiple cloud run instances.",
    iconName: "Layers"
  }
];

export interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  company: string;
  rating: number;
  review: string;
  avatar: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    clientName: "Eleanor Vance",
    role: "Vice President of Tech",
    company: "Aether Grid Solutions",
    rating: 5,
    review: "Alex built our modern analytic cloud workspace under budget and ahead of timeline. His deep masterclass of React rendering engines led to an 80% reduction in rendering lag on active telemetry packages.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80"
  },
  {
    id: "t-2",
    clientName: "Gregory Cho",
    role: "Product Principal",
    company: "Sovereign Web Core",
    rating: 5,
    review: "The secure admin dashboard of our dreams! Alex integrates absolute precision into our data schemas and API endpoints. The JWT authentication setup is robust and secure, with beautiful animated visuals.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
  },
  {
    id: "t-3",
    clientName: "Miriam Leslie",
    role: "Engineering Director",
    company: "Nova Glider Co",
    rating: 5,
    review: "Working with Alex was a masterclass in collaboration. He took down our requirements and implemented a gorgeous fluid vector interface that looks spectacular on mobile! Can highly recommend.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80"
  }
];

export interface Achievement {
  id: string;
  title: string;
  host: string;
  year: string;
  rewardDetails: string;
  description: string;
}

export const ACHIEVEMENTS_LIST: Achievement[] = [
  {
    id: "ac-1",
    title: "1st Place Winner - Autonomous Glider Trajectory",
    host: "Stanford Aeronautic Hackathon",
    year: "2024",
    rewardDetails: "$10,000 Grand Prize",
    description: "Programmed real-time vector matrix trajectory prediction algorithms that scored best flight stabilization scores."
  },
  {
    id: "ac-2",
    title: "Fintech Innovation Award",
    host: "Silicon Valley Startup Expo",
    year: "2025",
    rewardDetails: "Top Engineering Excellence Recognition",
    description: "Lauded for the design of the Sovereign Ledger Dashboard which demonstrated high throughput data querying."
  },
  {
    id: "ac-3",
    title: "Academic Honor Roll",
    host: "Stanford Computer Science Department",
    year: "2024",
    rewardDetails: "Summa Cum Laude Graduate",
    description: "Completed graduate-level research in high-throughput node synchronization and cryptographic ledgers."
  }
];
