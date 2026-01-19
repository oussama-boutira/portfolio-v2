import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";
import { personalInfo, socialLinks, navLinks } from "../data/portfolio";
import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__content">
          <div className="footer__brand">
            <a href="#home" className="footer__logo">
              <span className="footer__logo-text">
                {personalInfo.firstName}
              </span>
              <span className="footer__logo-dot">.</span>
            </a>
            <p className="footer__tagline">
              {personalInfo.title} based in {personalInfo.location}
            </p>
          </div>

          <nav className="footer__nav">
            <h4 className="footer__nav-title">Quick Links</h4>
            <ul className="footer__nav-list">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="footer__nav-link">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__social">
            <h4 className="footer__social-title">Connect</h4>
            <div className="footer__social-links">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © {currentYear} {personalInfo.name}. All rights reserved.
          </p>
          <p className="footer__made-with">
            Made with <FaHeart className="footer__heart" /> using React
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
