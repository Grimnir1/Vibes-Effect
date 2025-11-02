import React from "react";
import "../css/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h5>Vibes Effect Media</h5>
            <p>We capture more than just moments—
              we document emotions, energy, and experiences that reflect your true vibe. Creating visual stories that resonate with your audience.</p>
          </div>
          <div className="footer-section">
            <h5>Quick Links</h5>
            <nav aria-label="Footer Navigation">
              <ul className="footer-links">
                <li><a href="/">Home</a></li>
                <li><a href="/services">Services</a></li>
                {/* <li><a href="/gallery">Portfolio</a></li> */}
                <li><a href="/about">About Us</a></li>
                <li><a href="/contact">Contact</a></li>
                <li><a href="/blog">Blog</a></li>
              </ul>
            </nav>
          </div>
          <div className="footer-section">
            <h5>Our Services</h5>
            <ul className="footer-links">
              <li><a href="/gallery/portrait">Headshots</a></li>
              <li><a href="/corporate-photography">Corporate Photography</a></li>
              <li><a href="/video-production">Video Production</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h5>Connect With Us</h5>
            <p>Follow us for daily inspiration and behind-the-scenes content.</p>
            <div className="social-links">
              <a href="#" className="facebook" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="https://www.instagram.com/vibeseffectstudio/profilecard/?igsh=M3NzeG9ienZvbG9k" className="instagram" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://x.com/vibes_effects?t=6MioXEBBkHZEpgCLto6q4g&s=09" className="twitter" aria-label="Twitter">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="https://www.linkedin.com/company/vibes-effect-media/" className="linkedin" aria-label="LinkedIn">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
