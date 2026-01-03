import React from "react";
import { Link } from "react-router-dom";

export default function FooterOne() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-black footer-area">
      <div className="footer-top">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <div className="footer-content">
                <span>
                  The Most Trusted Online Course Platform for WordPress.
                </span>
                <img src="/images/logo-3.png" alt="Landpagy Footer Logo" />
              </div>
            </div>
            <div className="col-lg-8">
              <div className="row justify-content-between">
                <div className="col-sm-6 col-md-4">
                  <div className="footer-menu">
                    <h4>Features</h4>
                    <ul>
                      <li>
                        <Link to="/features">Design</Link>
                      </li>
                      <li>
                        <Link to="/features">Social media</Link>
                      </li>
                      <li>
                        <Link to="/features">Develop</Link>
                      </li>
                      <li>
                        <Link to="/integrations">Integrations</Link>
                      </li>
                      <li>
                        <Link to="/features">Analytics</Link>
                      </li>
                      <li>
                        <Link to="/features">Automation</Link>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="col-sm-6 col-md-4">
                  <div className="footer-menu">
                    <h4>Company</h4>
                    <ul>
                      <li>
                        <Link to="/about-one">About Us</Link>
                      </li>
                      <li>
                        <Link to="/career">Careers</Link>
                      </li>
                      <li>
                        <Link to="/blog">Blog</Link>
                      </li>
                      <li>
                        <Link to="/contact-one">Contact</Link>
                      </li>
                      <li>
                        <Link to="/services">Services</Link>
                      </li>
                      <li>
                        <Link to="/product">Product</Link>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="col-sm-6 col-md-4">
                  <div className="footer-menu">
                    <h4>Support</h4>
                    <ul>
                      <li>
                        <Link to="/home-help-center">Help Center</Link>
                      </li>
                      <li>
                        <Link to="/faqs">FAQs</Link>
                      </li>
                      <li>
                        <Link to="/contact-one">Contact Support</Link>
                      </li>
                      <li>
                        <Link to="/home-help-center">Documentation</Link>
                      </li>
                      <li>
                        <Link to="/home-help-center">Community</Link>
                      </li>
                      <li>
                        <Link to="/home-help-center">Status</Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="footer-bottom">
          <div className="row align-items-center">
            <div className="col-lg-5">
              <ul>
                <li>
                  <img src="/images/logo-2.png" alt="Landpagy Logo" />
                </li>
                <li>
                  <span className="copyright">
                    Copyright {currentYear}, All Rights Reserved
                  </span>
                </li>
              </ul>
            </div>
            <div className="col-lg-5">
              <div className="footer-bottom-menu">
                <ul>
                  <li>
                    <Link to="/terms">Terms & Conditions</Link>
                  </li>
                  <li>
                    <Link to="/privacy">Privacy Policy</Link>
                  </li>
                  <li>
                    <Link to="/legal">Legal Notice</Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-2">
              <ul className="social-link-bg">
                <li>
                  <Link to="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                    <i className="fab fa-facebook-f"></i>
                  </Link>
                </li>
                <li>
                  <Link to="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                    <i className="fab fa-twitter"></i>
                  </Link>
                </li>
                <li>
                  <Link to="https://google.com" target="_blank" rel="noopener noreferrer" aria-label="Google Plus">
                    <i className="fab fa-google-plus-g"></i>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <span className="footer-shape"></span>
    </footer>
  );
}
