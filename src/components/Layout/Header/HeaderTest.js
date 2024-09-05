import React from "react";
import { Link, useLocation } from "react-router-dom";
import { menuConfig } from "../../../utils/data";

export default function HeaderTest({ pricingTwoMenu }) {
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
              {menuConfig.items.map((item, index) => (
                <li
                  key={index}
                  className={`nav-item dropdown submenu ${
                    isActive(item.to) ||
                    (item.submenu &&
                      item.submenu.some((sub) => isActive(sub.link)))
                      ? "active"
                      : ""
                  }`}
                >
                  <Link
                    to={item.to}
                    className={`nav-link dropdown-toggle ${
                      isActive(item.to) ? "active" : ""
                    }`}
                  >
                    {item.name}
                  </Link>
                  {item.submenu && (
                    <>
                      <i
                        className="arrow_carrot-right mobile_dropdown_icon"
                        aria-hidden="false"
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
                            {subItem.submenu && (
                              <ul className="dropdown-menu">
                                {subItem.submenu.map(
                                  (innerSubItem, innerSubIndex) => (
                                    <li
                                      key={innerSubIndex}
                                      className="nav-item"
                                    >
                                      <Link
                                        to={innerSubItem.link}
                                        className="nav-link"
                                      >
                                        {innerSubItem.name}
                                      </Link>
                                    </li>
                                  )
                                )}
                              </ul>
                            )}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </li>
              ))}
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
