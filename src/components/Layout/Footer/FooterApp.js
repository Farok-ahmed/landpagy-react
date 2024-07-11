import React from "react";

export default function FooterApp() {
  return (
    <footer className="footer-cloud footer-app">
      <div className="app-footer-top pt-165 pb-110">
        <div className="container">
          <div className="row">
            <div className="col-md-4">
              <div
                className="footer-widget wow fadeInDown"
                data-wow-delay="0.7s"
              >
                <a href="index.html" className="footer-logo mb-10">
                  <img src="/images/logo.svg" alt="Logo" />
                </a>
                <p className="footer-text mb-40">
                  Follow us on social media to find out the latest updates on
                  our progress.
                </p>
                <ul className="widget-social-list">
                  <li>
                    <a href="#">
                      <i className="fab fa-facebook-f"></i>
                    </a>
                  </li>
                  <li>
                    <a href="#">
                      <i className="fab fa-twitter"></i>
                    </a>
                  </li>
                  <li>
                    <a href="#">
                      <i className="fab fa-google"></i>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-md-8">
              <div className="row">
                <div className="col-md-4">
                  <div
                    className="footer-widget wow fadeInDown"
                    data-wow-delay="0.5s"
                  >
                    <h4 className="widget-title">Product</h4>
                    <ul className="widget-link-list">
                      <li>
                        <a href="index-app.html">Download</a>
                      </li>
                      <li>
                        <a href="pricing.html">Pricing plans</a>
                      </li>
                      <li>
                        <a href="contact.html">changelog</a>
                      </li>
                      <li>
                        <a href="index-app.html">integrations</a>
                      </li>
                      <li>
                        <a href="index.html">open source</a>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="col-md-4">
                  <div
                    className="footer-widget wow fadeInDown"
                    data-wow-delay="0.3s"
                  >
                    <h4 className="widget-title">Company</h4>
                    <ul className="widget-link-list">
                      <li>
                        <a href="about.html">About us</a>
                      </li>
                      <li>
                        <a href="contact.html">Contact us</a>
                      </li>
                      <li>
                        <a href="job-application.html">Application</a>
                      </li>
                      <li>
                        <a href="blog.html">Blog</a>
                      </li>
                      <li>
                        <a href="job-post.html">Jobs</a>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="col-md-4">
                  <div
                    className="footer-widget wow fadeInDown"
                    data-wow-delay="0.5s"
                  >
                    <h4 className="widget-title">Support</h4>
                    <ul className="widget-link-list">
                      <li>
                        <a href="index.html">Getting started</a>
                      </li>
                      <li>
                        <a href="contact.html">Chat our support</a>
                      </li>
                      <li>
                        <a href="help-center.html">Help center</a>
                      </li>
                      <li>
                        <a href="services.html">Service Status</a>
                      </li>
                      <li>
                        <a href="contact.html">Report a bug</a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-copyright pb-50">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-3 col-md-2">
              <div
                className="language-list wow fadeInDown"
                data-wow-delay="0.2s"
              >
                <form>
                  <select id="select-lang">
                    <option value="English">English</option>
                    <option value="Bangla">Bangla</option>
                    <option value="French">French</option>
                    <option value="Hindi">Hindi</option>
                  </select>
                </form>
              </div>
            </div>
            <div className="col-md-6">
              <div
                className="footer-bottom-menu wow fadeInDown"
                data-wow-delay="0.2s"
              >
                <ul>
                  <li>
                    <a href="#">Terms &amp; Conditions</a>
                  </li>
                  <li>
                    <a href="#">Privacy Policy</a>
                  </li>
                  <li>
                    <a href="#">Legal Notice</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-3 col-md-4">
              <p
                className="copyright-text float-md-end wow fadeInDown"
                data-wow-delay="0.2s"
              >
                Copyright 2021, All Rights Reserved
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
