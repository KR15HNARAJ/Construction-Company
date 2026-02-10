import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-section">
          <h3>Construction Company</h3>
          <p>Building dreams with quality and precision since 1995.</p>
          <div className="social-links">
            <a href="#" aria-label="Facebook">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="#" aria-label="Twitter">
              <i className="fa-brands fa-x-twitter"></i>
            </a>
            <a href="#" aria-label="LinkedIn">
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
            <a href="#" aria-label="Instagram">
              <i className="fa-brands fa-instagram"></i>
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-section">
          <h4>Services</h4>
          <p>Residential Construction</p>
          <p>Commercial Construction</p>
          <p>Renovation & Remodeling</p>
          <p>Interior Design</p>
        </div>

        <div className="footer-section">
          <h4>Contact Info</h4>

          <p>
            <i className="fa-solid fa-location-dot"></i>
            <span> 123 Construction Ave, Chennai 603209</span>
          </p>

          <p>
            <i className="fa-solid fa-phone"></i>
            <span> 9876543210</span>
          </p>

          <p>
            <i className="fa-solid fa-envelope"></i>
            <span> info@constructioncompany.com</span>
          </p>

          <p>
            <i className="fa-solid fa-clock"></i>
            <span> Mon–Fri: 8AM – 6PM</span>
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>&copy; 2024 Construction Company. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;