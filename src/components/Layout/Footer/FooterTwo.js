import React from "react";
import { Link } from "react-router-dom";

export default function FooterTwo() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer-software bg-linen pt-120">
      <div className="footer-top">
        <div className="container">
          <div className="row">
            <div className="col-lg-3 col-md-6">
              <div className="footer-menu wow fadeInLeft">
                <img
                  className="footer-logo mb-20"
                  src="/images/logo.svg"
                  alt="Landpagy Footer Logo"
                />
                <p>The Most Trusted Online Course Platform for WordPress.</p>
                <ul className="social-link-bg-2 mt-30">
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
                    <Link to="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                      <i className="fab fa-linkedin-in"></i>
                    </Link>
                  </li>
                  <li>
                    <Link to="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                      <i className="fab fa-instagram"></i>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-8 offset-lg-1">
              <div className="row justify-content-between">
                <div className="col-md-4">
                  <div
                    className="footer-menu wow fadeInUp"
                    data-wow-delay="0.1s"
                  >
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
                    </ul>
                  </div>
                </div>
                <div className="col-md-4">
                  <div
                    className="footer-menu wow fadeInUp"
                    data-wow-delay="0.3s"
                  >
                    <h4>Support</h4>
                    <ul>
                      <li>
                        <Link to="/home-help-center">Help Center</Link>
                      </li>
                      <li>
                        <Link to="/faqs">FAQs</Link>
                      </li>
                      <li>
                        <Link to="/contact-one">Contact</Link>
                      </li>
                      <li>
                        <Link to="/home-help-center">Documentation</Link>
                      </li>
                      <li>
                        <Link to="/home-help-center">Community</Link>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="col-md-4">
                  <div
                    className="footer-menu wow fadeInUp"
                    data-wow-delay="0.5s"
                  >
                    <h4>Location</h4>
                    <img src="/images/footer/map.png" alt="Office Location Map" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="footer-bottom wow fadeInUp" data-wow-delay="0.1s">
          <div className="row align-items-center">
            <div className="col-lg-5">
              <ul>
                <li>
                  <span className="copyright px-0">
                    Copyright {currentYear}, All Rights Reserved
                  </span>
                </li>
              </ul>
            </div>
            <div className="col-lg-7">
              <div className="footer-bottom-menu">
                <ul className="justify-content-lg-end">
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
          </div>
        </div>
      </div>
    </footer>
  );
}
