import { motion } from "framer-motion";
import {
  SiReact,
  SiRedux,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiCss3,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiFirebase,
  SiGit,
  SiFigma,
  SiPostman,
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";
import "./Skills.css";

const iconMap = {
  SiReact,
  SiRedux,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiCss3,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiFirebase,
  SiGit,
  VscCode,
  SiFigma,
  SiPostman,
};

const skillCategories = [
  {
    title: "Frontend",
    description: "Building responsive and interactive user interfaces",
    skills: [
      { name: "React", icon: "SiReact", color: "#61DAFB" },
      { name: "Redux", icon: "SiRedux", color: "#764ABC" },
      { name: "JavaScript", icon: "SiJavascript", color: "#efd81d" },
      { name: "Tailwind CSS", icon: "SiTailwindcss", color: "#06B6D4" },
      { name: "HTML5", icon: "SiHtml5", color: "#E34F26" },
      { name: "CSS3", icon: "SiCss3", color: "#1572B6" },
    ],
  },
  {
    title: "Backend",
    description: "Creating robust server-side applications and APIs",
    skills: [
      { name: "Node.js", icon: "SiNodedotjs", color: "#339933" },
      { name: "Express", icon: "SiExpress", color: "#ffffff" },
      { name: "MongoDB", icon: "SiMongodb", color: "#47A248" },
      { name: "MySQL", icon: "SiMysql", color: "#4479A1" },
      { name: "Firebase", icon: "SiFirebase", color: "#FFCA28" },
    ],
  },
  {
    title: "Tools & Others",
    description: "Productivity and development tools I use daily",
    skills: [
      { name: "Git", icon: "SiGit", color: "#F05032" },
      { name: "VS Code", icon: "VscCode", color: "#007ACC" },
      { name: "Figma", icon: "SiFigma", color: "#F24E1E" },
      { name: "Postman", icon: "SiPostman", color: "#FF6C37" },
    ],
  },
];

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <motion.div
          className="skills__content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div className="skills__header" variants={itemVariants}>
            <span className="skills__label">What I Do</span>
            <h2 className="section-title">Tech Stack</h2>
            <p className="section-subtitle">
              Technologies I work with to bring ideas to life
            </p>
          </motion.div>

          <div className="skills__categories">
            {skillCategories.map((category, catIndex) => (
              <motion.div
                key={catIndex}
                className="skills__category"
                variants={itemVariants}
              >
                <h3 className="skills__category-title">{category.title}</h3>
                <p className="skills__category-desc">{category.description}</p>

                <div className="skills__grid">
                  {category.skills.map((skill, skillIndex) => {
                    const IconComponent = iconMap[skill.icon];
                    return (
                      <motion.div
                        key={skillIndex}
                        className="skills__item"
                        whileHover={{ scale: 1.05, y: -5 }}
                        transition={{ Java: "spring", stiffness: 300 }}
                      >
                        <div
                          className="skills__icon"
                          style={{ color: skill.color }}
                        >
                          {IconComponent && <IconComponent />}
                        </div>
                        <span className="skills__name">{skill.name}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
