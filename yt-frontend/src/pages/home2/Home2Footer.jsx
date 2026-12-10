import React from "react";
import { motion } from "../../components/MarketingMotion";
import "./Home2Footer.css";
import logo from "../../assets/logo.png";
import { Linkedin, Facebook, Instagram, Mail, Phone, MapPin } from "lucide-react";

const footerContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const footerItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Home2Footer() {
  return (
    <>
      <div className="v2-footer-wave"></div>

      <footer id="contact" className="v2-footer-section">
        <motion.div
          className="footer-container"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={footerContainerVariants}
        >

          <motion.div className="footer-col" variants={footerItemVariants}>
            <h3 className="footer-logo"><img src={logo} alt="YarrowTech" width="522" height="610" /></h3>
            <p className="footer-text">
              Empowering businesses with modern, scalable and intelligent digital solutions.
            </p>
          </motion.div>

          <motion.div className="footer-col footer-links-col" variants={footerItemVariants}>
            <h4>Quick Links</h4>
            <nav className="footer-links">
              <a href="/">Home</a>
              <a href="/services">Services</a>
              <a href="/products">Products</a>
              <a href="/#expertise">Expertise</a>
              <a href="/#about">About</a>
              <a href="/industries">Industries</a>
              <a href="/blog">Guides</a>
              <a href="/case-studies">Case Studies</a>
              <a href="/contact">Contact</a>
            </nav>
          </motion.div>

          <motion.div className="footer-col" variants={footerItemVariants}>
            <h4>Contact Us</h4>

            <div className="contact-row">

              <div className="contact-text">
                <div className="footer-info">
                  <Mail size={18} /> <a href="mailto:yarrowtech@yarrowtech.in">yarrowtech@yarrowtech.in</a>
                </div>

                <div className="footer-info">
                  <Phone size={18} /> <a href="tel:+916293764220">+91 6293764220</a>
                </div>

                <div className="footer-info">
                  <MapPin size={18} /> 3A, Bertram St, Esplanade, Kolkata
                </div>

                <div className="footer-socials">
                  <a href="https://www.linkedin.com/company/yarrowtech" target="_blank" rel="noopener noreferrer" className="glow-hover">
                    <Linkedin size={22} aria-label="LinkedIn" />
                  </a>
                  <a href="https://www.facebook.com/profile.php?id=61592776067969" target="_blank" rel="noopener noreferrer" className="glow-hover">
                    <Facebook size={22} aria-label="Facebook" />
                  </a>
                  <a href="https://www.instagram.com/yarrowtech_official?igsi=a3d6YzN1ZDhjems5" target="_blank" rel="noopener noreferrer" className="glow-hover">
                    <Instagram size={22} aria-label="Instagram" />
                  </a>
                </div>
              </div>

              <div className="footer-map">
                <iframe
                  src="https://www.google.com/maps?q=3A,+Bertram+St,+Esplanade,+Dharmatala,+Taltala,+Kolkata,+West+Bengal+700087&output=embed"
                  loading="lazy"
                  title="YarrowTech office location"
                ></iframe>
              </div>

            </div>
          </motion.div>

        </motion.div>

        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <span>© {new Date().getFullYear()} YarrowTech. All Rights Reserved.<br />YarrowTech is a brand of <a className="brand-owner" href="https://houseofmusa.co.in" target="_blank" rel="noopener noreferrer">HAUS OF MUSA TECH STUDIOS PRIVATE LIMITED</a>.</span>
          <div className="footer-legal-links">
            <a href="/privacy">Privacy Policy</a>
          </div>
        </motion.div>
      </footer>
    </>
  );
}
