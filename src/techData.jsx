

import {
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiMysql,
  SiReact,
  SiGit,
  SiGithub,
  SiPostman,
} from "react-icons/si";

import {
  FaCode,
  FaSitemap,
  FaShieldAlt,
  FaLock,
  FaCogs,
  FaCheckCircle,
  FaDatabase,
} from "react-icons/fa";

export const technologies = [
 { name: "React.js", description: "Frontend", icon: SiReact },
  { name: "Node.js", description: "Runtime", icon: SiNodedotjs },
  { name: "Express.js", description: "Backend", icon: SiExpress },
  { name: "MongoDB", description: "Database", icon: SiMongodb },
  { name: "TypeScript", description: "Typed", icon: SiTypescript },
  { name: "JavaScript", description: "Scripting", icon: SiJavascript },
  { name: "Tailwind CSS", description: "Styling", icon: SiTailwindcss },
  { name: "SQL", description: "Querying", icon: SiMysql },
  { name: "RESTful APIs", description: "Integration", icon: FaCode },
  { name: "System Design", description: "Planning", icon: FaSitemap },
  { name: "Architecture", description: "Structure", icon: FaCogs },
  { name: "Git", description: "Versioning", icon: SiGit },
  { name: "GitHub", description: "Hosting", icon: SiGithub },
  { name: "Version Control", description: "Tracking", icon: FaCode },
  { name: "JWT", description: "Tokens", icon: FaLock },
  { name: "Security", description: "Protection", icon: FaShieldAlt },
  { name: "Auth Middleware", description: "Authorization", icon: FaShieldAlt },
  { name: "Postman", description: "Testing", icon: SiPostman },
  { name: "API Validation", description: "Validation", icon: FaCheckCircle },
  { name: "Database Design", description: "Modeling", icon: FaDatabase },
];