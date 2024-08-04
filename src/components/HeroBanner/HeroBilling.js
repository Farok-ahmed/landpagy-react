import React from "react";
import { Link } from "react-router-dom";

export default function HeroBilling() {
  return (
    <section className="billing-banner-area bg-feta pt-140 pb-140">
      <div className="bg-shapes">
        <div className="shape circle"></div>
        <div className="shape circle"></div>
        <div className="shape circle"></div>
        <div className="shape circle"></div>
        <div className="shape">
          <img src="/images/home_8/icons/Poly1.svg" alt="" />
        </div>
        <div className="shape">
          <img src="/images/home_8/icons/Poly2.svg" alt="" />
        </div>
        <div className="shape wow fadeInLeft" data-wow-delay="0.2s">
          <img src="/images/home_8/icons/logo1.svg" alt="" />
          <img
            src="/images/home_8/icons/shape1.svg"
            alt=""
            data-parallax='{"x":-20, "y": 0, "rotateY":0}'
          />
        </div>
        <div className="shape wow fadeInLeft" data-wow-delay="0.2s">
          <img src="/images/home_8/icons/logo2.svg" alt="" />
          <img
            src="/images/home_8/icons/shape2.svg"
            alt=""
            data-parallax='{"x":-30, "y": 0, "rotateY":0}'
          />
        </div>
        <div className="shape wow fadeInRight" data-wow-delay="0.2s">
          <img src="/images/home_8/icons/logo3.svg" alt="" />
          <img
            src="/images/home_8/icons/shape3.svg"
            alt=""
            data-parallax='{"x":30, "y": 0, "rotateY":0}'
          />
        </div>
        <div className="shape wow fadeInRight" data-wow-delay="0.2s">
          <img src="/images/home_8/icons/logo4.svg" alt="" />
          <img
            src="/images/home_8/icons/shape4.svg"
            alt=""
            data-parallax='{"x":20, "y": 0, "rotateY":0}'
          />
        </div>
        <div className="shape">
          <img src="/images/home_8/shape/banner-shape.svg" alt="" />
        </div>
      </div>
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="banner-content text-center pt-80">
              <h1
                className="banner-title wow fadeInDown mb-35"
                data-wow-delay="0.3s"
              >
                Best Accounts Billing Software
              </h1>
              <Link
                to="/sign-up"
                className="btn btn-red wow fadeInDown"
                data-wow-delay="0.4s"
              >
                <img
                  src="/images/home_8/icons/add-user.svg"
                  alt="Icon"
                  className="icon"
                />
                Join Us
              </Link>
              <img
                src="/images/home_8/banner.png"
                alt=""
                className="banner-img mx-auto wow fadeInDown"
                data-wow-delay="0.5s"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
