import { useState } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineMail,
  HiPhone,
  HiLocationMarker,
  HiPaperAirplane,
} from "react-icons/hi";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { personalInfo, socialLinks } from "../data/portfolio";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setSubmitStatus("success");
    setFormData({ name: "", email: "", message: "" });
    setIsSubmitting(false);

    setTimeout(() => setSubmitStatus(null), 5000);
  };

  const contactInfo = [
    {
      icon: <HiOutlineMail />,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: <HiPhone />,
      label: "Phone",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone.replace(/\s/g, "")}`,
    },
    {
      icon: <HiLocationMarker />,
      label: "Location",
      value: personalInfo.location,
      href: null,
    },
  ];

  const socialIcons = [
    { icon: <FaGithub />, href: socialLinks.github, label: "GitHub" },
    { icon: <FaLinkedin />, href: socialLinks.linkedin, label: "LinkedIn" },
    { icon: <FaWhatsapp />, href: socialLinks.whatsapp, label: "WhatsApp" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <motion.div
          className="contact__content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div className="contact__header" variants={itemVariants}>
            <span className="contact__label">Get In Touch</span>
            <h2 className="section-title">Let's Work Together</h2>
            <p className="section-subtitle">
              Have a project in mind? I'd love to hear about it.
            </p>
          </motion.div>

          <div className="contact__grid">
            <motion.div className="contact__info" variants={itemVariants}>
              <h3 className="contact__info-title">Contact Information</h3>
              <p className="contact__info-desc">
                Feel free to reach out through any of the following channels.
                I'm always open to discussing new projects and opportunities.
              </p>

              <div className="contact__details">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    className="contact__detail"
                    variants={itemVariants}
                    whileHover={{ x: 8 }}
                  >
                    <span className="contact__detail-icon">{info.icon}</span>
                    <div className="contact__detail-content">
                      <span className="contact__detail-label">
                        {info.label}
                      </span>
                      {info.href ? (
                        <a href={info.href} className="contact__detail-value">
                          {info.value}
                        </a>
                      ) : (
                        <span className="contact__detail-value">
                          {info.value}
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="contact__socials">
                <span className="contact__socials-label">Follow Me</span>
                <div className="contact__social-links">
                  {socialIcons.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact__social-link"
                      aria-label={social.label}
                      whileHover={{ scale: 1.1, y: -4 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.form
              className="contact__form"
              onSubmit={handleSubmit}
              variants={itemVariants}
            >
              <div className="contact__form-group">
                <label htmlFor="name" className="contact__form-label">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="contact__form-input"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className="contact__form-group">
                <label htmlFor="email" className="contact__form-label">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="contact__form-input"
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div className="contact__form-group">
                <label htmlFor="message" className="contact__form-label">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="contact__form-input contact__form-textarea"
                  placeholder="Tell me about your project..."
                  rows="5"
                  required
                />
              </div>

              <motion.button
                type="submit"
                className="btn btn-primary contact__submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message
                    <HiPaperAirplane />
                  </>
                )}
              </motion.button>

              {submitStatus === "success" && (
                <motion.p
                  className="contact__success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  Thank you! Your message has been sent.
                </motion.p>
              )}
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
