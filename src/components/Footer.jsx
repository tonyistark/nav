import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-help">
          <h3>We're here to help.</h3>
          <p>
            <strong>Technical Support:</strong> 1-866-677-1205 — Closed now
          </p>
        </div>
        <div className="footer-powered">
          <span className="powered-text">POWERED BY</span>
          <span className="powered-brand">Navigator Platform</span>
        </div>
      </div>

      <div className="footer-links">
        <a href="#privacy">Privacy</a>
        <a href="#security">Security</a>
        <a href="#terms">Terms & Conditions</a>
      </div>

      <div className="footer-legal">
        <p>© Capital One. Dealer Navigator is a federally registered trademark. All rights reserved.</p>
        <p>
          Capital One is committed to providing accessible products and services. If you would like to request an accommodation to access any of the content on this site, please reach out to us at{' '}
          <a href="tel:1-866-677-1205">1-866-677-1205</a>.
        </p>
        <p>
          Dealer Navigator is intended for authorized dealer use only. Unauthorized access or disclosure may subject dealer and/or user liability under applicable law. All credit applications are subject to approval by the respective lender(s) through existing platforms. All terms displayed are estimates and subject to change. Dealer Navigator cannot be used to satisfy required disclosures to consumers.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
