import React from "react";
import { Link } from "react-router-dom";
import { demoLinks } from "../../../utils/data";

export default function CareerHeader() {
  return (
    <header className="header-area">
      <nav className="navbar navbar-expand-lg menu_three sticky-nav job-menu">
        <div className="container-fluid">
          <Link className="navbar-brand header_logo" to="/">
            <img className="main_logo" src="/images/logo.svg" alt="logo" />
            <img className="white_logo" src="/images/logo-5.svg" alt="logo" />
          </Link>
          <button
            className="navbar-toggler collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarText"
            aria-controls="navbarText"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="menu_toggle">
              <span className="hamburger">
                <span></span>
                <span></span>
                <span></span>
              </span>
              <span className="hamburger-cross">
                <span></span>
                <span></span>
              </span>
            </span>
          </button>
          <div
            className="collapse navbar-collapse justify-content-end"
            id="navbarText"
          >
            <ul className="navbar-nav menu mx-auto">
              <li className="nav-item dropdown submenu mega-home active">
                <Link to="#" className="nav-link dropdown-toggle">
                  Home
                </Link>
                <i
                  className="arrow_carrot-right mobile_dropdown_icon"
                  aria-hidden="false"
                  data-bs-toggle="dropdown"
                ></i>
                <ul className="dropdown-menu">
                  {demoLinks.map((item, index) => (
                    <li
                      className={`nav-item ${index === 0 ? "active" : ""}`}
                      key={index}
                    >
                      <Link to={item.to} className="nav-link">
                        <img src={item.imgSrc} alt={item.alt} />
                        <span>{item.text}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
              <li className="nav-item dropdown submenu active">
                <Link to="#" className="nav-link dropdown-toggle">
                  Pages
                </Link>
                <i
                  className="arrow_carrot-right mobile_dropdown_icon"
                  aria-hidden="false"
                  data-bs-toggle="dropdown"
                ></i>
                <ul className="dropdown-menu">
                  <li className="nav-item">
                    <Link to="/product" className="nav-link">
                      Product
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/services" className="nav-link">
                      Services
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/not-found" className="nav-link">
                      404
                    </Link>
                  </li>
                  <li className="nav-item dropdown submenu">
                    <Link to="#" className="nav-link">
                      About
                    </Link>
                    <i
                      className="arrow_carrot-right mobile_dropdown_icon"
                      aria-hidden="false"
                      data-bs-toggle="dropdown"
                    ></i>
                    <ul className="dropdown-menu">
                      <li className="nav-item">
                        <Link to="/about-one" className="nav-link">
                          About One
                        </Link>
                      </li>
                      <li className="nav-item">
                        <Link to="/about-two" className="nav-link">
                          About Two
                        </Link>
                      </li>
                    </ul>
                  </li>
                  <li className="nav-item dropdown submenu">
                    <Link to="#" className="nav-link">
                      Contact
                    </Link>
                    <i
                      className="arrow_carrot-right mobile_dropdown_icon"
                      aria-hidden="false"
                      data-bs-toggle="dropdown"
                    ></i>
                    <ul className="dropdown-menu">
                      <li className="nav-item">
                        <Link to="/contact-one" className="nav-link">
                          Contact One
                        </Link>
                      </li>
                      <li className="nav-item">
                        <Link to="/contact-two" className="nav-link">
                          Contact Two
                        </Link>
                      </li>
                    </ul>
                  </li>
                  <li className="nav-item dropdown submenu">
                    <Link to="/" className="nav-link">
                      Coming Soon
                    </Link>
                    <i
                      className="arrow_carrot-right mobile_dropdown_icon"
                      aria-hidden="false"
                      data-bs-toggle="dropdown"
                    ></i>
                    <ul className="dropdown-menu">
                      <li className="nav-item">
                        <Link to="/coming-soon-one" className="nav-link">
                          Coming Soon One
                        </Link>
                      </li>
                      <li className="nav-item">
                        <Link to="/coming-soon-two" className="nav-link">
                          Coming Soon Two
                        </Link>
                      </li>
                      <li className="nav-item">
                        <Link to="/coming-soon-three" className="nav-link">
                          Coming Soon Three
                        </Link>
                      </li>
                      <li className="nav-item">
                        <Link to="/coming-soon-four" className="nav-link">
                          Coming Soon Four
                        </Link>
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>

              <li className="nav-item dropdown submenu mega-menu active">
                <a href="#" className="nav-link dropdown-toggle">
                  Elements
                </a>
                <i
                  className="arrow_carrot-right mobile_dropdown_icon"
                  aria-hidden="false"
                  data-bs-toggle="dropdown"
                ></i>
                <ul className="dropdown-menu container">
                  <li className="nav-item">
                    <a className="nav-link">Elements 01</a>
                    <i
                      className="arrow_carrot-right mobile_dropdown_icon"
                      aria-hidden="false"
                      data-bs-toggle="dropdown"
                    ></i>
                    <ul className="dropdown-menu">
                      <li className="nav-item">
                        <a href="accordion.html" className="nav-link">
                          Accordions
                        </a>
                      </li>
                      <li className="nav-item">
                        <a href="team.html" className="nav-link">
                          Team
                        </a>
                      </li>
                      <li className="nav-item">
                        <a href="integration.html" className="nav-link">
                          Integration
                        </a>
                      </li>
                      <li className="nav-item">
                        <a href="client.html" className="nav-link">
                          Clients
                        </a>
                      </li>
                    </ul>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link">Elements 02</a>
                    <i
                      className="arrow_carrot-right mobile_dropdown_icon"
                      aria-hidden="false"
                      data-bs-toggle="dropdown"
                    ></i>
                    <ul className="dropdown-menu">
                      <li className="nav-item">
                        <a href="testimonial.html" className="nav-link">
                          Testimonials
                        </a>
                      </li>
                      <li className="nav-item">
                        <a href="video.html" className="nav-link">
                          Video
                        </a>
                      </li>
                      <li className="nav-item">
                        <a href="contact.html" className="nav-link">
                          Contact Form
                        </a>
                      </li>
                      <li className="nav-item">
                        <a href="process.html" className="nav-link">
                          Process
                        </a>
                      </li>
                    </ul>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link">Elements 03</a>
                    <i
                      className="arrow_carrot-right mobile_dropdown_icon"
                      aria-hidden="false"
                      data-bs-toggle="dropdown"
                    ></i>
                    <ul className="dropdown-menu">
                      <li className="nav-item">
                        <a href="pricing.html" className="nav-link">
                          Pricing Table
                        </a>
                      </li>
                      <li className="nav-item">
                        <a href="pricing-2.html" className="nav-link">
                          Pricing Table 2
                        </a>
                      </li>
                      <li className="nav-item">
                        <a href="subscribe.html" className="nav-link">
                          subscribe
                        </a>
                      </li>
                      <li className="nav-item">
                        <a href="tab.html" className="nav-link">
                          tab
                        </a>
                      </li>
                    </ul>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link"> Elements 04 </a>
                    <i
                      className="arrow_carrot-right mobile_dropdown_icon"
                      aria-hidden="false"
                      data-bs-toggle="dropdown"
                    ></i>
                    <ul className="dropdown-menu">
                      <li className="nav-item">
                        <a href="stories.html" className="nav-link">
                          Timeline Stories
                        </a>
                      </li>
                      <li className="nav-item">
                        <a href="get-app.html" className="nav-link">
                          Get App
                        </a>
                      </li>
                      <li className="nav-item">
                        <a href="google-map.html" className="nav-link">
                          Google Map
                        </a>
                      </li>
                      <li className="nav-item">
                        <a href="comming-soon-4.html" className="nav-link">
                          Countdown Timer
                        </a>
                      </li>
                    </ul>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link"> Elements 05 </a>
                    <i
                      className="arrow_carrot-right mobile_dropdown_icon"
                      aria-hidden="false"
                      data-bs-toggle="dropdown"
                    ></i>
                    <ul className="dropdown-menu">
                      <li className="nav-item">
                        <a href="fun-fact.html" className="nav-link">
                          Fun Fact
                        </a>
                      </li>
                      <li className="nav-item">
                        <a href="faq.html" className="nav-link">
                          FAQ's
                        </a>
                      </li>
                      <li className="nav-item">
                        <a href="features.html" className="nav-link">
                          Features
                        </a>
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>

              <li className="nav-item dropdown submenu active">
                <a
                  href="career.html"
                  className="nav-link dropdown-toggle active"
                >
                  Jobs
                </a>
                <i
                  className="arrow_carrot-right mobile_dropdown_icon"
                  aria-hidden="false"
                  data-bs-toggle="dropdown"
                ></i>
                <ul className="dropdown-menu">
                  <li className="nav-item active">
                    <a href="career.html" className="nav-link">
                      Career
                    </a>
                  </li>
                  <li className="nav-item">
                    <a href="job-post.html" className="nav-link">
                      Jobs
                    </a>
                  </li>
                  <li className="nav-item">
                    <a href="job-application.html" className="nav-link">
                      Job Application
                    </a>
                  </li>
                </ul>
              </li>
              <li className="nav-item dropdown submenu active">
                <a href="blog.html" className="nav-link dropdown-toggle">
                  Blog
                </a>
                <i
                  className="arrow_carrot-right mobile_dropdown_icon"
                  aria-hidden="false"
                  data-bs-toggle="dropdown"
                ></i>
                <ul className="dropdown-menu">
                  <li className="nav-item">
                    <a href="blog.html" className="nav-link">
                      Blog
                    </a>
                  </li>
                  <li className="nav-item">
                    <a href="blog-single.html" className="nav-link">
                      Blog Single
                    </a>
                  </li>
                  <li className="nav-item">
                    <a href="blog-grid.html" className="nav-link">
                      Extended Grid
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
            <div className="right-nav">
              <a href="#" className="language-bar mr-50">
                <span className="active">En.</span> <span>Ru</span>
              </a>
              <a href="signin.html">Sign in</a>
              <a className="btn btn-red" href="signup.html">
                Sign Up
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
