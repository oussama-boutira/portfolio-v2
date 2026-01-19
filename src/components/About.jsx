import { motion } from "framer-motion";
import { HiAcademicCap, HiCode, HiLightningBolt } from "react-icons/hi";
import { personalInfo, education } from "../data/portfolio";
import "./About.css";

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const stats = [
    { icon: <HiCode />, value: "2+", label: "Years Coding" },
    { icon: <HiLightningBolt />, value: "10+", label: "Projects" },
    { icon: <HiAcademicCap />, value: "ISTA", label: "Education" },
  ];

  return (
    <section id="about" className="section about">
      <div className="container">
        <motion.div
          className="about__content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div className="about__header" variants={itemVariants}>
            <span className="about__label">About Me</span>
            <h2 className="section-title">Passionate Developer</h2>
            <p className="section-subtitle">
              Building the web, one component at a time
            </p>
          </motion.div>

          <div className="about__grid">
            <motion.div className="about__text" variants={itemVariants}>
              <p className="about__bio">{personalInfo.bio}</p>

              <p className="about__description">
                I'm currently pursuing my education at{" "}
                <strong>ISTA NTUC SYBA Marrakech</strong>, where I'm
                specializing in Full-Stack Web Development. My journey in tech
                started with a curiosity about how websites work, and it has
                evolved into a deep passion for creating seamless user
                experiences.
              </p>

              <div className="about__stats">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    className="about__stat"
                    variants={itemVariants}
                    whileHover={{ scale: 1.05 }}
                  >
                    <span className="about__stat-icon">{stat.icon}</span>
                    <span className="about__stat-value">{stat.value}</span>
                    <span className="about__stat-label">{stat.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div className="about__education" variants={itemVariants}>
              <h3 className="about__education-title">
                <HiAcademicCap />
                Education
              </h3>
              <div className="about__timeline">
                {education.map((edu, index) => (
                  <motion.div
                    key={index}
                    className="about__timeline-item"
                    variants={itemVariants}
                  >
                    <span className="about__timeline-period">{edu.period}</span>
                    <h4 className="about__timeline-degree">{edu.degree}</h4>
                    <p className="about__timeline-institution">
                      {edu.institution}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
