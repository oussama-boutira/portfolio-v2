import { motion } from "framer-motion";
import { HiExternalLink, HiCode } from "react-icons/hi";
import { FaGithub } from "react-icons/fa";
import { projects } from "../data/portfolio";
import "./Projects.css";

const Projects = () => {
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

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <motion.div
          className="projects__content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div className="projects__header" variants={itemVariants}>
            <span className="projects__label">My Work</span>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">
              A selection of projects I've built and contributed to
            </p>
          </motion.div>

          <div className="projects__grid">
            {projects.map((project, index) => (
              <motion.article
                key={project.id}
                className={`projects__card ${project.featured ? "projects__card--featured" : ""}`}
                variants={itemVariants}
                whileHover={{ y: -8 }}
              >
                <div className="projects__card-image">
                  <div className="projects__card-overlay">
                    <HiCode className="projects__card-icon" />
                  </div>
                  <div className="projects__card-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                </div>

                <div className="projects__card-content">
                  <h3 className="projects__card-title">{project.title}</h3>
                  <p className="projects__card-description">
                    {project.description}
                  </p>

                  <div className="projects__card-tech">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="projects__tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="projects__card-links">
                    {project.liveUrl && project.liveUrl !== "#" && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="projects__link"
                        aria-label="View live demo"
                      >
                        <HiExternalLink />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {project.githubUrl && project.githubUrl !== "#" && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="projects__link"
                        aria-label="View source code"
                      >
                        <FaGithub />
                        <span>Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
