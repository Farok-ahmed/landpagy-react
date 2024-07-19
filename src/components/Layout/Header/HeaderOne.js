import React from "react";
import { Link } from "react-router-dom";
import { demoLinks } from "../../../utils/data";

export default function HeaderOne() {
  return (
    <header className="header-area">
      <nav className="navbar navbar-expand-lg menu_three sticky-nav">
        <div className="container-fluid">
          <Link className="navbar-brand header_logo" to="/">
            <img className="main_logo" src="/images/logo.svg" alt="logo" />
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
                <Link to="/" className="nav-link dropdown-toggle active">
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
                <a href="#" className="nav-link dropdown-toggle">
                  Pages
                </a>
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
                    <a href="#" className="nav-link">
                      About
                    </a>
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
                        <Link href="/about-two" className="nav-link">
                          About Two
                        </Link>
                      </li>
                    </ul>
                  </li>
                  <li className="nav-item dropdown submenu">
                    <a href="#" className="nav-link">
                      Contact
                    </a>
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
                    <a href="#" className="nav-link">
                      Comming Soon
                    </a>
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
                        <Link to="/accordions" className="nav-link">
                          Accordions
                        </Link>
                      </li>
                      <li className="nav-item">
                        <Link to="/team" className="nav-link">
                          Team
                        </Link>
                      </li>
                      <li className="nav-item">
                        <Link to="/integrations" className="nav-link">
                          Integration
                        </Link>
                      </li>
                      <li className="nav-item">
                        <Link to="/clients" className="nav-link">
                          Clients
                        </Link>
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
                        <Link to="/testimonials" className="nav-link">
                          Testimonials
                        </Link>
                      </li>
                      <li className="nav-item">
                        <Link to="/videos" className="nav-link">
                          Video
                        </Link>
                      </li>
                      <li className="nav-item">
                        <Link to="/contact-form" className="nav-link">
                          Contact Form
                        </Link>
                      </li>
                      <li className="nav-item">
                        <Link to="/process" className="nav-link">
                          Process
                        </Link>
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
                        <Link to="/pricing-table-one" className="nav-link">
                          Pricing Table
                        </Link>
                      </li>
                      <li className="nav-item">
                        <Link to="/pricing-table-two" className="nav-link">
                          Pricing Table 2
                        </Link>
                      </li>
                      <li className="nav-item">
                        <Link to="/subscribe" className="nav-link">
                          subscribe
                        </Link>
                      </li>
                      <li className="nav-item">
                        <Link to="/tabs" className="nav-link">
                          tab
                        </Link>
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
                        <Link to="/timeline-stories" className="nav-link">
                          Timeline Stories
                        </Link>
                      </li>
                      <li className="nav-item">
                        <Link to="/get-app" className="nav-link">
                          Get App
                        </Link>
                      </li>
                      <li className="nav-item">
                        <Link to="/google-maps" className="nav-link">
                          Google Map
                        </Link>
                      </li>
                      <li className="nav-item">
                        <Link to="/coming-soon-four" className="nav-link">
                          Countdown Timer
                        </Link>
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
                <a href="#" className="nav-link dropdown-toggle">
                  Jobs
                </a>
                <i
                  className="arrow_carrot-right mobile_dropdown_icon"
                  aria-hidden="false"
                  data-bs-toggle="dropdown"
                ></i>
                <ul className="dropdown-menu">
                  <li className="nav-item">
                    <Link to="/career" className="nav-link">
                      Career
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/jobs" className="nav-link">
                      Jobs
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/job-details" className="nav-link">
                      Job Application
                    </Link>
                  </li>
                </ul>
              </li>
              <li className="nav-item dropdown submenu active">
                <a href="#" className="nav-link dropdown-toggle">
                  Blog
                </a>
                <i
                  className="arrow_carrot-right mobile_dropdown_icon"
                  aria-hidden="false"
                  data-bs-toggle="dropdown"
                ></i>
                <ul className="dropdown-menu">
                  <li className="nav-item">
                    <Link to="/blog" className="nav-link">
                      Blog
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/blog-details" className="nav-link">
                      Blog Single
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/blog-grid" className="nav-link">
                      Extended Grid
                    </Link>
                  </li>
                </ul>
              </li>
            </ul>
            <div className="right-nav">
              <a href="#" className="language-bar mr-50">
                <span className="active">En.</span> <span>Ru</span>
              </a>
              <Link to="/signin">Sign in</Link>
              <Link className="btn btn-red" to="/signup">
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
