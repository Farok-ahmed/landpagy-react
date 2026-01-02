import React from "react";
import { Link } from "react-router-dom";
import { useParallax } from "react-scroll-parallax";

export default function FooterThree() {
  const kiteParallax = useParallax({
    translateX: [0, 100, "easeInQuad"],
    translateY: [0, -100, "easeInQuad"],
    rotateY: 0,
  });

  const womenParallax = useParallax({
    translateX: [0, 100, "easeInQuad"],
    translateY: [0, 0, "easeInQuad"],
    rotateY: 0,
  });

  const leafParallax = useParallax({
    translateX: [0, 100, "easeInQuad"],
    translateY: [0, 0, "easeInQuad"],
    rotateY: 0,
  });
  return (
    <footer className="bg-black footer-software-2 footer-common">
      <div className="bg-shapes">
        <div className="shape">
          <img
            src="/images/home_6/kite.svg"
            alt="Kite"
            ref={kiteParallax.ref}
          />
        </div>
        <div className="shape">
          <img
            src="/images/home_6/women.svg"
            alt="Women"
            ref={womenParallax.ref}
          />
        </div>
        <div className="shape">
          <img
            src="/images/home_5/icons/leaf.svg"
            alt="Leaf"
            ref={leafParallax.ref}
          />
        </div>
        <div className="shape">
          <img
            src="/images/home_7/shapes/footer-shape.svg"
            alt="Footer Shape"
          />
        </div>
      </div>
      <div className="footer-top">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="row justify-content-between">
                <div
                  className="col-sm-6 wow fadeInUp col-md-3"
                  data-wow-delay="0.1s"
                >
                  <div className="footer-menu">
                    <h4>Company</h4>
                    <ul>
                      <li>
                        <Link to="/">About</Link>
                      </li>
                      <li>
                        <Link to="/">Careers</Link>
                      </li>
                      <li>
                        <Link to="/">Contact</Link>
                      </li>
                      <li>
                        <Link to="/">Blog</Link>
                      </li>
                      <li>
                        <Link to="/">Support</Link>
                      </li>
                    </ul>
                  </div>
                </div>
                <div
                  className="col-sm-6 wow fadeInUp col-md-3"
                  data-wow-delay="0.2s"
                >
                  <div className="footer-menu">
                    <h4>Useful inks</h4>
                    <ul>
                      <li>
                        <Link to="/">Design</Link>
                      </li>
                      <li>
                        <Link to="/">Social media</Link>
                      </li>
                      <li>
                        <Link to="/">Develop</Link>
                      </li>
                      <li>
                        <Link to="/">Design</Link>
                      </li>
                      <li>
                        <Link to="/">Social media</Link>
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
                        <Link to="/">Scheduling</Link>
                      </li>
                      <li>
                        <Link to="/">Employee</Link>
                      </li>
                      <li>
                        <Link to="/">Team Messaging</Link>
                      </li>
                      <li>
                        <Link to="/">Digital Timesheets</Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="col-sm-6 col-lg-3 offset-lg-1 wow fadeInUp"
              data-wow-delay="0.5s"
            >
              <div className="footer-menu">
                <h4>Newsletter</h4>
                <p className="newsletter-text">
                  Sign up and receive the latest tips via email.
                </p>
                <div className="newsletter-box mt-25">
                  <p>Write you email*</p>
                  <form action="#">
                    <div className="mb-20 form-group">
                      <i className="icon_mail_alt"></i>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Your email"
                      />
                    </div>
                    <button type="submit" className="btn">
                      Subscribe
                    </button>
                  </form>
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
                      src="/images/logo-5.svg"
                      alt="Footer Logo"
                    />
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col-lg-6">
              <div className="footer-bottom-menu">
                <ul className="">
                  <li>
                    <Link to="/">Terms & Conditions</Link>
                  </li>
                  <li>
                    <Link to="/">Privacy Policy</Link>
                  </li>
                  <li>
                    <Link to="/">Legal Notice</Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-3">
              <ul className="social-link-bg-2">
                <li>
                  <Link to="/">
                    <i className="fab fa-facebook-f"></i>
                  </Link>
                </li>
                <li>
                  <Link to="/">
                    <i className="fab fa-twitter"></i>
                  </Link>
                </li>
                <li>
                  <Link to="/">
                    <i className="fab fa-linkedin-in"></i>
                  </Link>
                </li>
                <li>
                  <Link to="/">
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
