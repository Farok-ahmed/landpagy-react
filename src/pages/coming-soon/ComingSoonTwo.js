import React from "react";

export default function ComingSoonTwo() {
  return (
    <section className="comming-soon-wrapper comming-soon-2 pt-100">
      <div className="bg-shapes">
        <div className="shape">
          <img src="/images/comming_soon/shape1.svg" alt="Shape" />
        </div>
        <div className="shape">
          <img src="/images/comming_soon/shape2.svg" alt="Shape" />
        </div>
        <div className="shape">
          <img src="/images/comming_soon/shape3.svg" alt="Shape" />
        </div>
        <div className="shape">
          <img src="/images/comming_soon/shape4.svg" alt="Shape" />
        </div>
        <div className="shape">
          <img src="/images/comming_soon/shape5.svg" alt="Shape" />
        </div>
      </div>

      <div className="container">
        <div className="row">
          <div className="col-lg-7">
            <div className="comming-soon-inner">
              <a href="index.html" className="logo">
                <img src="/images/logo-5.svg" alt="Logo" />
              </a>

              <h1 className="page-title">COMING SOON</h1>
              <p className="title-text">
                Subscribe to the newslater to stay in the latest updates.
              </p>

              <form className="form-group">
                <input
                  type="email"
                  placeholder="Enter your email to book demo"
                />
                <button type="submit" className="btn btn-red">
                  Submit
                </button>
              </form>

              <ul className="social-list">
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
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fab fa-instagram"></i>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
