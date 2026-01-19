// Portfolio Data - Oussama Boutira
export const personalInfo = {
  name: "Oussama Boutira",
  firstName: "Oussama",
  lastName: "Boutira",
  title: "Full-Stack Developer",
  tagline: "Building immersive digital experiences with modern technologies",
  bio: "I'm a passionate Full-Stack Developer specializing in React and Node.js. Currently pursuing my education at ISTA NTUC SYBA Marrakech, I love creating elegant solutions that combine beautiful design with powerful functionality.",
  email: "oussamaboutira@gmail.com",
  phone: "+212 616150329",
  location: "Marrakech, Morocco",
  resumeUrl: "#",
};

export const socialLinks = {
  github: "https://github.com/oussama-boutira",
  linkedin: "https://www.linkedin.com/in/oussama-boutira-04333739a/",
  twitter: "",
  email: "mailto:oussamaboutira@gmail.com",
  whatsapp: "https://wa.me/212616150329",
};

export const education = [
  {
    period: "2023 - 2025",
    degree: "Specialist Technician in Full-Stack Web Development",
    institution: "ISTA NTUC SYBA Marrakech",
  },
  {
    period: "2022 - 2023",
    degree: "Baccalaureate in Physical and Chemical Sciences",
    institution: "Lycée Sidi Youssef Ben Ali Marrakech",
  },
];

export const skills = {
  frontend: [
    { name: "React", icon: "SiReact" },
    { name: "Redux", icon: "SiRedux" },
    { name: "JavaScript", icon: "SiJavascript" },
    { name: "Tailwind CSS", icon: "SiTailwindcss" },
    { name: "HTML5", icon: "SiHtml5" },
    { name: "CSS3", icon: "SiCss3" },
  ],
  backend: [
    { name: "Node.js", icon: "SiNodedotjs" },
    { name: "Express", icon: "SiExpress" },
    { name: "MongoDB", icon: "SiMongodb" },
    { name: "MySQL", icon: "SiMysql" },
    { name: "Firebase", icon: "SiFirebase" },
  ],
  tools: [
    { name: "Git", icon: "SiGit" },
    { name: "VS Code", icon: "SiVisualstudiocode" },
    { name: "Figma", icon: "SiFigma" },
    { name: "Postman", icon: "SiPostman" },
  ],
};

export const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description:
      "A fully functional online store with product filtering, user authentication, shopping cart, and secure checkout process.",
    image: "/projects/ecommerce.jpg",
    technologies: ["React", "Node.js", "MongoDB", "Express"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 2,
    title: "Portfolio V1",
    description:
      "My first personal portfolio showcasing early works and skills. Built with vanilla technologies to understand the fundamentals.",
    image: "/projects/portfolio.jpg",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://oussama-boutira.netlify.app/",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 3,
    title: "Task Management App",
    description:
      "A collaborative task management application with real-time updates, team features, and progress tracking.",
    image: "/projects/taskapp.jpg",
    technologies: ["React", "Firebase", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
];

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];
