import React from 'react'

export default function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div>
            <span className="footer-title">Raynx Systems</span>
            <img src="/Pictures/bluelogo.png" alt="Raynx Systems Logo" className="footer-logo" />
          </div>
          <p className="footer-tag">Building Future-Ready Software Solutions</p>
          <div className="social-links">
            <a href="https://www.linkedin.com/company/raynxsystemspvtltd/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <i className="fa-brands fa-linkedin-in" />
            </a>
            <a href="https://x.com/Raynxsystems" target="_blank" rel="noreferrer" aria-label="Twitter">
              <i className="fa-brands fa-twitter" />
            </a>
            <a href="https://www.instagram.com/raynx.systems" target="_blank" rel="noreferrer" aria-label="Instagram">
              <i className="fa-brands fa-instagram" />
            </a>
            <a href="mailto:hr@raynxsystems.in" aria-label="Email">
              <i className="fa-solid fa-envelope" />
            </a>
          </div>
        </div>

        <div className="footer-links quick-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/careers">Careers</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact Info</h4>
          <ul>
            <li>
              <i className="fa-solid fa-envelope" />
              <a href="mailto:hr@raynxsystems.in">hr@raynxsystems.in</a>
            </li>
            <li>
              <i className="fa-solid fa-phone" />
              <a href="tel:+919100056252">+91 91000 56252</a>
            </li>
            <li>
              <i className="fa-solid fa-location-dot" />
              <span>Metro Pillar No. 1556, F-310, 3rd Floor, Sreeman rama Towers, Chaitanyapuri, Hyderabad - 500060</span>
            </li>
          </ul>
        </div>

        <div className="map-container">
          <h4>Our Location</h4>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.890196441513!2d78.52819557493423!3d17.36901588351501!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99e2cfdb5add%3A0xfe00218a64db6661!2sRaynx%20Systems%20Private%20Limited!5e0!3m2!1sen!2sin!4v1758019176285!5m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Raynx Systems Location"
          />
        </div>
      </div>
      <div className="footer-bottom">
        <p>© <span id="year">{new Date().getFullYear()}</span> Raynx Systems Private Limited. All rights reserved.</p>
      </div>
    </footer>
  )
}
