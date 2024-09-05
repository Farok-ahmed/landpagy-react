import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  blogLinks,
  demoLinks,
  elementsLinks,
  pagesLinks,
} from "../../../utils/data";

export default function HeaderOne({ pricingTwoMenu }) {
  const location = useLocation();

  // Function to check if the current path matches a given path
  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === path; // Exact match for "/"
    }

    return location.pathname.startsWith(path); // Allow starts-with for other paths
  };

  // Check if any submenu item is active
  const isSubmenuActive = demoLinks.some((item) => isActive(item.to));
  return (
    <header className="header-area">
      <nav
        className={`navbar navbar-expand-lg menu_three sticky-nav ${
          pricingTwoMenu ? "pricing-menu" : ""
        }`}
      >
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
            <ul className="mx-auto navbar-nav menu">
              <li
                className={`nav-item dropdown submenu mega-home ${
                  isActive("/") || isSubmenuActive ? "active" : ""
                }`}
              >
                <Link
                  to="/"
                  className={`nav-link dropdown-toggle ${
                    isActive("/") || isSubmenuActive ? "active" : ""
                  }`}
                >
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
                      className={`nav-item ${
                        isActive(item.to) ? "active" : ""
                      }`}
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
                <Link to="/" className="nav-link dropdown-toggle">
                  Pages
                </Link>
                <i
                  className="arrow_carrot-right mobile_dropdown_icon"
                  aria-hidden="false"
                  data-bs-toggle="dropdown"
                ></i>
                <ul className="dropdown-menu">
                  {pagesLinks.pages.map((item, index) => (
                    <li
                      key={index}
                      className={`nav-item ${
                        isActive(item.link) ? "active" : ""
                      } ${item.submenu ? "dropdown submenu" : ""}`}
                    >
                      {item.submenu ? (
                        <>
                          <Link to={item.link} className="nav-link">
                            {item.name}
                          </Link>
                          <i
                            className="arrow_carrot-right mobile_dropdown_icon"
                            aria-hidden="false"
                            data-bs-toggle="dropdown"
                          ></i>
                          <ul className="dropdown-menu">
                            {item.submenu.map((subItem, subIndex) => (
                              <li
                                key={subIndex}
                                className={`nav-item ${
                                  isActive(subItem.link) ? "active" : ""
                                }`}
                              >
                                <Link to={subItem.link} className="nav-link">
                                  {subItem.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </>
                      ) : (
                        <Link to={item.link} className="nav-link">
                          {item.name}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </li>
              <li className="nav-item dropdown submenu mega-menu active">
                <Link to="/" className="nav-link dropdown-toggle">
                  Elements
                </Link>
                <i
                  className="arrow_carrot-right mobile_dropdown_icon"
                  aria-hidden="false"
                  data-bs-toggle="dropdown"
                ></i>
                <ul className="container dropdown-menu">
                  {elementsLinks.container.map((item, index) => (
                    <li key={index} className="nav-item">
                      <Link to="/" className="nav-link">
                        {item.name}
                      </Link>
                      <i
                        className="arrow_carrot-right mobile_dropdown_icon"
                        aria-hidden="false"
                        data-bs-toggle="dropdown"
                      ></i>
                      <ul className="dropdown-menu">
                        {item.submenu.map((subItem, subIndex) => (
                          <li key={subIndex} className="nav-item">
                            <Link to={subItem.link} className="nav-link">
                              {subItem.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              </li>
              <li className="nav-item dropdown submenu active">
                <Link to="/" className="nav-link dropdown-toggle">
                  Jobs
                </Link>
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
              <li className={`nav-item dropdown submenu `}>
                <Link to="/" className={`nav-link dropdown-toggle`}>
                  Blog
                </Link>
                <i
                  className="arrow_carrot-right mobile_dropdown_icon"
                  aria-hidden="false"
                  data-bs-toggle="dropdown"
                ></i>
                <ul className="dropdown-menu">
                  {blogLinks.blogs.map((item, index) => (
                    <li
                      key={index}
                      className={`nav-item ${
                        isActive(item.link) ? "active" : ""
                      } ${item.submenu ? "dropdown submenu" : ""}`}
                    >
                      <Link to={item.link} className="nav-link">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
            <div className="right-nav">
              <Link to="/" className="language-bar mr-50">
                <span className="active">En.</span> <span>Ru</span>
              </Link>
              <Link to="/sign-in">Sign in</Link>
              <Link className="btn btn-red" to="/sign-up">
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
