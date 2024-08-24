import React from "react";

export default function BlogDetailsBreadcrumb() {
  return (
    <section className="blog-banner-area blog-single-banner">
      <div className="banner-shapes">
        <div className="shape">
          <img
            src="./assets/images/blog/banner-shape1.svg"
            alt=""
            data-parallax='{"x":-500, "y": 500, "rotateY":0}'
          />
        </div>
        <div className="shape">
          <img
            src="./assets/images/blog/banner-shape2.svg"
            alt=""
            data-parallax='{"x":500, "y": -500, "rotateY":0}'
          />
        </div>
        <div className="shape">
          <img
            src="./assets/images/blog/banner-shape3.svg"
            alt=""
            data-parallax='{"x":-500, "y": 500, "rotateY":0}'
          />
        </div>
      </div>
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="post-content">
              <a href="/" className="cate-btn">
                Development Tips
              </a>

              <h1 className="banner-title">
                How Landpagy Improved Development Process 10x with Shape Up
              </h1>

              <div className="d-flex">
                <div className="post-author pr-20">
                  <a href="/" className="auth-name">
                    <i className="far fa-user-circle"></i> Zain Siphron
                  </a>
                </div>
                <div className="post-date">
                  <p>
                    <i className="far fa-calendar-alt"></i> March 18, 2021
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
