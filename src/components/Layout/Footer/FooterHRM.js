import React from "react";
import { Link } from "react-router-dom";

export default function FooterHRM() {
  return (
    <footer className="footer-hrm footer-software bg-merino">
      <div className="bg-shapes">
        <div className="shapes">
          <img src="/images/home_4/footer-shape.svg" alt="Decorative footer background" />
        </div>
        <div className="shapes">
          <img src="/images/home_4/banner-shape-4.svg" alt="Decorative background element" />
        </div>
      </div>
      <div className="footer-top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="row justify-content-between">
                <div
                  className="col-sm-6 wow fadeInUp col-md-3"
                  data-wow-delay="0.1s"
                >
                  <div className="footer-menu">
                    <h4>Company</h4>
                    <ul>
                      <li>
                        <Link to="/about-one">About</Link>
                      </li>
                      <li>
                        <Link to="/career">Careers</Link>
                      </li>
                      <li>
                        <Link to="/contact-one">Contact</Link>
                      </li>
                      <li>
                        <Link to="/blog">Blog</Link>
                      </li>
                      <li>
                        <Link to="/home-help-center">Support</Link>
                      </li>
                    </ul>
                  </div>
                </div>
                <div
                  className="col-sm-6 wow fadeInUp col-md-3"
                  data-wow-delay="0.2s"
                >
                  <div className="footer-menu">
                    <h4>Useful Links</h4>
                    <ul>
                      <li>
                        <Link to="/features">Design</Link>
                      </li>
                      <li>
                        <Link to="/integrations">Social media</Link>
                      </li>
                      <li>
                        <Link to="/services">Develop</Link>
                      </li>
                      <li>
                        <Link to="/product">Product</Link>
                      </li>
                      <li>
                        <Link to="/pricing-table-one">Pricing</Link>
                      </li>
                    </ul>
                  </div>
                </div>
                <div
                  className="col-sm-6 wow fadeInUp col-md-3"
                  data-wow-delay="0.3s"
                >
                  <div className="footer-menu">
                    <h4>Products</h4>
                    <ul>
                      <li>
                        <Link to="/product">Scheduling</Link>
                      </li>
                      <li>
                        <Link to="/product">Employee</Link>
                      </li>
                      <li>
                        <Link to="/product">Team Messaging</Link>
                      </li>
                      <li>
                        <Link to="/product">Digital Timesheets</Link>
                      </li>
                    </ul>
                  </div>
                </div>
                <div
                  className="col-sm-6 wow fadeInUp col-md-3"
                  data-wow-delay="0.5s"
                >
                  <div className="footer-menu">
                    <h4>Newsletter</h4>
                    <p className="newsletter-text">
                      Sign up and receive the latest tips via email.
                    </p>
                    <div className="newsletter-box mt-25">
                      <p className="hrm-email">Write your email*</p>
                      <form onSubmit={(e) => e.preventDefault()}>
                        <div className="form-group mb-10">
                          <i className="icon_mail_alt"></i>
                          <input
                            type="email"
                            className="form-control hrm-input"
                            placeholder="Your email:"
                            aria-label="Email for newsletter"
                          />
                        </div>
                        <button type="submit" className="btn btn-red">
                          Subscribe
                        </button>
                      </form>
                    </div>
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
            <div className="col-lg-3 text-sm-center text-md-start">
              <ul>
                <li>
                  <Link to="/">
                    <img
                      className="d-md-block d-sm-inline-block"
                      src="/images/logo.svg"
                      alt="Landpagy Footer Logo"
                    />
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col-lg-6">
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
            <div className="col-lg-3">
              <ul className="social-link-bg-2">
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
        </div>
      </div>
    </footer>
  );
}
