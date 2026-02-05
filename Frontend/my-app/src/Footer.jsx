import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h2>JobPortal</h2>
          <p>Your trusted platform to find jobs and hire top talent.</p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Find Jobs</a></li>
            <li><a href="#">Companies</a></li>
            <li><a href="#">About Us</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>For Employers</h3>
          <ul>
            <li><a href="#">Post a Job</a></li>
            <li><a href="#">Search Resumes</a></li>
            <li><a href="#">Employer Login</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: support@jobportal.com</p>
          <p>Phone: +91 73381 56919</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} JobPortal. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
