import React from "react";
import { useParallax } from "react-scroll-parallax";

export default function HeroBannerFour() {
  const shapeParallax = useParallax({
    translateX: [0, 200, "easeInQuad"],
    translateY: [0, -100, "easeOutQuad"],
    rotate: 0,
  });
  return (
    <section className="banner-area-3" id="banner_animation">
      <div className="banner-shape">
        <div className="shape">
          <img
            className="wow slideInRight"
            data-wow-delay="0.4s"
            src="/images/home_3/tree-water.png"
            alt=""
          />
        </div>
        <div
          data-paroller-factor="0.1"
          data-paroller-type="foreground"
          data-paroller-direction="horizontal"
          data-paroller-transition="transform .2s linear"
          className="shape object-element"
        >
          <img
            data-depth="0.9"
            className="wow slideInRight layer"
            data-wow-delay="0.1s"
            src="/images/home_3/cloud-1.png"
            alt=""
          />
        </div>
        <div
          data-paroller-factor="0.2"
          data-paroller-type="foreground"
          data-paroller-direction="horizontal"
          data-paroller-transition="transform .2s linear"
          className="shape object-element"
        >
          <img
            data-depth="0.5"
            className="wow slideInRight layer"
            data-wow-delay="0.25s"
            src="/images/home_3/cloud-2.png"
            alt=""
          />
        </div>
        <div
          data-paroller-factor="-0.15"
          data-paroller-type="foreground"
          data-paroller-direction="horizontal"
          data-paroller-transition="transform .2s linear"
          className="shape object-element"
        >
          <img
            data-depth="0.7"
            className="wow slideInRight layer"
            data-wow-delay="0.4s"
            src="/images/home_3/cloud-3.png"
            alt=""
          />
        </div>
        <div ref={shapeParallax.ref} className="shape">
          <img src="/images/home_3/bird.png" alt="" />
        </div>
        <div className="shape">
          <img src="/images/home_3/banner-bg-shape-1.png" alt="" />
        </div>
        <div className="shape">
          <img src="/images/home_3/banner-bg-shape-2.png" alt="" />
        </div>
        <div className="shape">
          <img src="/images/home_3/leaf.svg" alt="" />
        </div>
      </div>
      <div className="container">
        <div className="row align-items-end">
          <div className="col-xl-7 col-lg-8">
            <div className="banner-left">
              <h1>Grow your business with landpagy</h1>
              <p className="banner-para">
                We provide all the best features so you can stop focusing on
                your project management and get back to your life’s work.
              </p>
              <form className="form-group">
                <input
                  type="email"
                  placeholder="Enter your email to book demo"
                />
                <button type="submit" className="btn btn-red">
                  Book A Demo
                </button>
              </form>
              <span className="sub-content">
                Free 14 days trial. <strong>No credit</strong> card required
              </span>
            </div>
          </div>
          <div className="col-xl-5 text-center text-xl-start">
            <div className="banner-right">
              <img
                className="tree-field"
                src="/images/home_3/tree-field.png"
                alt="tree"
              />
              <div className="tree">
                <img
                  className="wow zoomIn"
                  src="/images/home_3/tree-1.png"
                  alt="tree"
                />

                <div className="tree-top wow zoomIn" data-wow-delay="0.55s">
                  <img src="/images/home_3/tree-2.png" alt="tree" />

                  <div className="dollar wow zoomIn" data-wow-delay="0.55s">
                    <img
                      className="wow flip"
                      data-wow-delay="1.5s"
                      src="/images/home_3/tree-dollar.png"
                      alt="tree"
                    />
                  </div>
                </div>
              </div>
              <div className="tree">
                <img
                  className="wow zoomIn"
                  data-wow-delay="0.3s"
                  src="/images/home_3/tree-3.png"
                  alt="tree"
                />
              </div>
              <div className="tree">
                <img
                  className="wow zoomIn"
                  data-wow-delay="0.5s"
                  src="/images/home_3/tree-4.png"
                  alt="tree"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
