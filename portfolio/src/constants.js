import {
    Code, Layout, Database, Server, Smartphone, Layers,
    Linkedin, Github, Award, Terminal
} from "lucide-react";

export const PROFILE = {
    name: "Vinit Kumar Gupta",
    role: "SOFTWARE DEVELOPER | FULL STACK DEVELOPER",
    email: "officialvinit1176@gmail.com",
    phone: "+919621030649",
    location: "India",
    resume: {
        path: "/VINIT_RESUME.pdf",
        fileName: "VINIT_KUMAR_GUPTA_SDE_RESUME.pdf"
    },
    education: {
        degree: "B.Tech. in Information Technology — Honors in Full Stack Development",
        college: "KPR Institute of Engineering and Technology, Coimbatore",
        cgpa: "8.42/10",
        additional: "Higher Secondary (12th): 78% • Secondary (10th): 85%"
    }
};

export const PLATFORMS = [
    { name: "LeetCode", subtext: "Problem Solving", stat: "300+ Solved", url: "https://leetcode.com/u/Vinit_Gupta7/", icon: Code, color: "group-hover:text-orange-400", border: "group-hover:border-orange-500/50" },
    { name: "HackerRank", subtext: "Competency", stat: "5 Star Gold", url: "https://www.hackerrank.com/profile/23IT066_KPRIET", icon: Terminal, color: "group-hover:text-green-400", border: "group-hover:border-green-500/50" },
    { name: "GitHub", subtext: "Source Code", stat: "All Major Projects", url: "https://github.com/Official-Vinit", icon: Github, color: "group-hover:text-white", border: "group-hover:border-white/50" },
    { name: "Credly", subtext: "Certifications", stat: "Verified Badges", url: "https://www.credly.com/users/vinit-gupta.0e985388/badges#credly", icon: Award, color: "group-hover:text-yellow-500", border: "group-hover:border-yellow-500/50" },
    { name: "LinkedIn", subtext: "Professional", stat: "Connect", url: "https://www.linkedin.com/in/vinit-gupta-kumar/", icon: Linkedin, color: "group-hover:text-blue-400", border: "group-hover:border-blue-500/50" }
];

export const SKILLS = [
    { category: "Languages", items: ["Java", "JavaScript", "TypeScript"], icon: Code },
    { category: "Frontend", items: ["React.js", "HTML", "CSS", "Tailwind CSS"], icon: Layout },
    { category: "Backend", items: ["Node.js", "Express.js", "REST APIs"], icon: Server },
    { category: "Databases", items: ["MongoDB", "MySQL", "PostgreSQL"], icon: Database },
    { category: "Cloud & DevOps", items: ["Docker", "AWS", "Vercel", "Render"], icon: Layers },
    { category: "AI & LLMs", items: ["LLMs", "LangChain", "Agentic AI", "RAG", "MCP"], icon: Code },
    { category: "Data & Machine Learning", items: ["Supervised Learning", "Unsupervised Learning", "Apache SeaTunnel", "Google DVT", "Debezium", "PostgreSQL WAL"], icon: Smartphone }
];

export const ACHIEVEMENTS = [
    { title: "300+ Problems Solved", issuer: "LeetCode", type: "Achievement", url: "https://leetcode.com/u/Vinit_Gupta7/", image: "/certificates/leetcode-275.png" },
    { title: "5-Star Problem Solving", issuer: "HackerRank", type: "Achievement", url: "https://www.hackerrank.com/profile/23IT066_KPRIET", image: "/certificates/hackerrank-5-star.png" },
    { title: "MongoDB Certified Associate Developer", issuer: "MongoDB", type: "Certification", url: "https://drive.google.com/file/d/1FV11ERwVGcfB6pBqoNplZu1GNk_azoTi/view", image: "/certificates/mongodb.png" },
    { title: "AWS Academy Cloud Foundations", issuer: "AWS", type: "Certification", url: "https://drive.google.com/file/d/1zobdHmOzHmFCFdmYJVf6onaI4nJPy9N2/view", image: "/certificates/aws.png" },
    { title: "JavaScript Algorithms and Data Structures", issuer: "freeCodeCamp", type: "Certification", url: "https://www.freecodecamp.org/certification/vinit_gupta/javascript-algorithms-and-data-structures", image: "/certificates/JavaScriptFreeCodeCamp.png" },
    { title: "Deloitte Australia Data Analytics Job Simulation", issuer: "Forage", type: "Achievement", url: "https://drive.google.com/file/d/1_vbI70aclZYX3yy8eUFwD0WHGyUfEd-Z/view", image: "/certificates/DataAnalytics.png" },
    { title: "Microsoft & EY AI Skills Passport", issuer: "Microsoft and EY", type: "Achievement", url: "https://drive.google.com/file/d/1t8GXLaGnrKwe4wWMUoNLGoFhqJLTvRaQ/view", image: "/certificates/Microsoft&EY.png" },
    { title: "Problem Solving in C", issuer: "CodeChef", type: "Certification", url: "https://www.codechef.com/certificates/public/7ded4b5", image: "/certificates/CProgramming.png" }
];

export const EXPERIENCE = [
    {
        company: "Lingaasys Technologies",
        role: "Product Engineer Intern",
        duration: "18th September 2026 - 30th November 2026",
        description: "Contributing to a database migration platform for Oracle-to-PostgreSQL data transfer. Working with Apache SeaTunnel and Google Data Validation Tool (DVT), while exploring database internals, Debezium change data capture, and PostgreSQL write-ahead logging (WAL).",
        links: [],
        tech: ["Oracle", "PostgreSQL", "Apache SeaTunnel", "Google DVT", "Debezium", "WAL"]
    }
];

export const PROJECTS = [
    {
        title: "ThoughtCamp",
        role: "E-learning platform",
        description: "A platform to buy and sell courses, helping learners discover new subjects and educators earn from their courses.",
        points: ["Learners can buy courses and learn online.", "Educators can publish and sell their courses.", "Docker images are available for the frontend and backend."],
        tech: ["React.js", "Vite", "Tailwind CSS", "Redux Toolkit", "Node.js", "Express.js", "MongoDB", "Firebase", "Cloudinary", "Docker"],
        Githublink: "https://github.com/Official-Vinit/ThoughtCamp",
        DeploymentLink: "https://thoughtcamp.vinme.in"
    },
    {
        title: "BhindiOnline",
        role: "Real-time chat app",
        description: "A chat app for creating an account and sharing messages and media with friends.",
        points: ["Create an account and chat with friends.", "Share text and media files.", "Docker images are available for the frontend and backend."],
        tech: ["React.js", "Vite", "Tailwind CSS", "Redux Toolkit", "Node.js", "Express.js", "MongoDB", "Socket.IO", "JWT", "Cloudinary", "Docker"],
        Githublink: "https://github.com/Official-Vinit/bhindiOnline",
        DeploymentLink: "https://bhindionline.vinme.in"
    },
    {
        title: "Placementor",
        role: "Placement cell management system",
        description: "A college placement management app for live alerts, records, statistics, and recruitment activity.",
        points: ["Manage placement information and records.", "Share live alerts and updates.", "Docker images are available for the frontend and backend."],
        tech: ["React.js", "Vite", "Tailwind CSS", "shadcn/Radix UI", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Cloudinary", "Brevo API"],
        Githublink: "https://github.com/Official-Vinit/CDCWork",
        DeploymentLink: "https://placementor.vinme.in"
    }
];
