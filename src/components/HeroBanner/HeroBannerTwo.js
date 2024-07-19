import React from "react";
import { Link } from "react-router-dom";

export default function HeroBannerTwo() {
  return (
    <section
      className="banner-area-2"
      style={{ backgroundImage: "url('/images/banner/banner-shape-4.svg')" }}
    >
      <div className="banner-shapes">
        <div className="shape">
          <img src="/images/home_2/banner-shape-4.svg" alt="shapes" />
        </div>
        <div className="shape">
          <img
            data-parallax='{"x":50, "y": 70, "rotateY":300}'
            src="/images/home_2/banner-shape-1.svg"
            alt="shapes"
          />
        </div>
        <div className="shape">
          <img
            data-parallax='{"x":-50, "y": 20, "rotateZ":500}'
            src="/images/home_2/banner-shape-2.svg"
            alt="shapes"
          />
        </div>
        <div className="shape">
          <img
            data-parallax='{"x":-20, "y": 70, "rotateZ":0}'
            src="/images/home_2/banner-shape-3.svg"
            alt="shapes"
          />
        </div>
        <div className="shape">
          <img src="/images/home_2/banner-shape-5.svg" alt="shapes" />
        </div>
      </div>
      <div className="container">
        <div className="row align-items-center gy-lg-0 gy-4">
          <div className="col-xxl-8 col-md-7">
            <div className="banner-left pr-60 wow fadeInLeft">
              <h1>All you need for your business</h1>
              <p className="banner-para">
                We provide all the best features so you can stop focusing on
                your project management and get back to your life’s work.
              </p>
              <Link to="/contact-one" className="btn btn-red">
                Request A Demo
              </Link>
            </div>
          </div>
          <div className="col-xxl-4 col-md-5">
            <div className="banner-right wow fadeInRight">
              <img src="/images/home_2/hero-img.svg" alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
