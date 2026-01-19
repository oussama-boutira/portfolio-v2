import { motion } from "framer-motion";
import { HiArrowDown, HiOutlineMail } from "react-icons/hi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personalInfo, socialLinks } from "../data/portfolio";
import "./Hero.css";

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="home" className="hero">
      <div className="hero__bg-shapes">
        <div className="hero__shape hero__shape--1"></div>
        <div className="hero__shape hero__shape--2"></div>
        <div className="hero__shape hero__shape--3"></div>
      </div>

      <div className="container">
        <motion.div
          className="hero__content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero__badge" variants={itemVariants}>
            <span className="hero__badge-dot"></span>
            Available for work
          </motion.div>

          <motion.h1 className="hero__title" variants={itemVariants}>
            Hi, I'm <span className="hero__name">{personalInfo.name}</span>
          </motion.h1>

          <motion.h2 className="hero__subtitle" variants={itemVariants}>
            {personalInfo.title}
          </motion.h2>

          <motion.p className="hero__tagline" variants={itemVariants}>
            {personalInfo.tagline}
          </motion.p>

          <motion.div className="hero__cta" variants={itemVariants}>
            <a href="#projects" className="btn btn-primary">
              View My Work
              <HiArrowDown />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <HiOutlineMail />
              Get In Touch
            </a>
          </motion.div>

          <motion.div className="hero__socials" variants={itemVariants}>
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href={socialLinks.email}
              className="hero__social-link"
              aria-label="Email"
            >
              <HiOutlineMail />
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="hero__scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <a href="#about" className="hero__scroll-link">
          <span>Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <HiArrowDown />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
