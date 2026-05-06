import { useState } from "react";
import { FaTwitter, FaLinkedinIn, FaGithub, FaInstagram } from "react-icons/fa";
import { MdEmail, MdLocationOn, MdPhone } from "react-icons/md";

const footerLinks = {
  Company: ["About Us", "Careers", "Press", "Blog"],
  Products: ["Payments", "Transfers", "Analytics", "API Docs"],
  Resources: ["Documentation", "Help Center", "Community", "Status"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Compliance"],
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState("");

  const handleSubscribe = () => {
    if (!email.trim()) {
      setEmailError("Please enter your email.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setEmailError("");
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="footer">
      {/* Top CTA Strip */}
      <div className="footer-cta">
        <div className="footer-cta-inner">
          <div>
            <h2 className="footer-cta-title">Start Your Financial Journey Today</h2>
            <p className="footer-cta-sub">Join over 1 million users who trust Zenpay.</p>
          </div>
          <div className="footer-cta-btns">
            <button className="footer-btn-primary">Get Started Free</button>
            <button className="footer-btn-outline">Contact Sales</button>
          </div>
        </div>
      </div>

      {/* Main Footer Body */}
      <div className="footer-body">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand">
            <h2 className="footer-logo">Zenpay</h2>
            <p className="footer-tagline">
              Secure, fast, and seamless payments for everyone — from personal finance to global business.
            </p>
            <div className="footer-contact-list">
              <span><MdEmail /> support@zenpay.io</span>
              <span><MdPhone /> +1 (800) 123-4567</span>
              <span><MdLocationOn /> San Francisco, CA, USA</span>
            </div>
            <div className="footer-socials">
              <a href="#" aria-label="Twitter"><FaTwitter /></a>
              <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
              <a href="#" aria-label="GitHub"><FaGithub /></a>
              <a href="#" aria-label="Instagram"><FaInstagram /></a>
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="footer-links-col">
              <h4 className="footer-col-title">{category}</h4>
              <ul>
                {links.map((link) => (
                  <li key={link}><a href="#">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <div className="newsletter-text">
            <h4>Stay in the loop</h4>
            <p>Get product updates, tips, and financial insights — no spam, ever.</p>
          </div>
          <div className="newsletter-form">
            <div className="newsletter-input-wrap">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setEmailError(""); }}
                onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
                className={emailError ? "input-err" : ""}
              />
              <button onClick={handleSubscribe}>Subscribe</button>
            </div>
            {emailError && <p className="newsletter-error">{emailError}</p>}
            {subscribed && <p className="newsletter-success">🎉 You're subscribed! Welcome aboard.</p>}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Zenpay, Inc. All rights reserved.</p>
          <div className="footer-bottom-badges">
            <span className="badge">🔒 SSL Secured</span>
            <span className="badge">✅ PCI Compliant</span>
            <span className="badge">🌍 GDPR Ready</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
