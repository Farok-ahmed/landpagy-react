import React from "react";

export default function HeroPrototype() {
  return (
    <section className="banner-area-6 bg-proto">
      <div className="banner-shapes">
        <div className="shape wow fadeIn" data-wow-delay="0.2s">
          <img src="/images/home_6/banner-shape1.svg" alt="shapes" />
        </div>
        <div className="shape" data-parallax='{"x":0, "y": 70, "rotateY":100}'>
          <img src="/images/home_6/banner-shape2.png" alt="" />
        </div>
        <div className="shape wow fadeInLeft">
          <img src="/images/home_6/banner-shape3.svg" alt="shapes" />
        </div>
        <div className="shape wow fadeIn" data-wow-delay="0.4s">
          <img src="/images/home_6/banner-shape4.svg" alt="" />
        </div>
        <div className="shape wow fadeIn" data-wow-delay="0.6s">
          <img src="/images/home_6/banner-shape5.svg" alt="" />
        </div>
        <div className="shape" data-parallax='{"x":0, "y": 30, "rotateY":0}'>
          <img src="assets/images/home_6/banner-shape6.png" alt="shapes" />
        </div>
        <div className="shape">
          <img src="/images/home_6/banner-shape7.png" alt="" />
        </div>
        <div className="shape">
          <img src="/images/home_6/banner-shape8.png" alt="" />
        </div>
        <div className="shape wow fadeIn" data-wow-delay="0.2s">
          <img src="assets/images/home_6/banner-shape9.svg" alt="shapes" />
        </div>
        <div className="shape wow fadeInRight">
          <img src="assets/images/home_6/banner-shape10.svg" alt="shapes" />
        </div>
      </div>
      <div className="container">
        <div className="row flex-column-reverse flex-md-row">
          <div className="col-lg-10 offset-lg-1">
            <div className="banner-center text-center">
              <h1 className="banner-title wow fadeInDown" data-wow-delay="0.2s">
                Prototype, wireframe & collaboration. All-in-one.
              </h1>
              <p className="banner-para wow fadeInDown" data-wow-delay="0.3s">
                Creating wireframes/interactive prototypes with built-in widgets
                and templates, by simply drag-and-drop.
              </p>
              <form className="form-group fadeInUp" data-wow-delay="0.4s">
                <input type="email" placeholder="Enter your email address " />
                <button type="submit" className="btn btn-yellow">
                  Try Free
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
