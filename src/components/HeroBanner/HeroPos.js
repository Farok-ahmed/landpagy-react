import React from "react";

export default function HeroPos() {
  return (
    <section className="banner-area-5">
      <div className="banner-shapes">
        <div className="shape"></div>
        <div
          className="shape"
          data-parallax='{"x":50, "y": 70, "rotateY":50}'
        ></div>
        <div className="shape">
          <img
            data-parallax='{"x":50, "y": 70, "rotateY":50}'
            src="/images/home_5/shapes/banner-shape1.png"
            alt="shapes"
          />
        </div>
        <div className="shape"></div>
        <div className="shape"></div>
        <div className="shape">
          <img
            data-parallax='{"x":50, "y": 70, "rotateY":50}'
            src="/images/home_5/shapes/banner-shape1.png"
            alt="shapes"
          />
        </div>
        <div
          className="shape"
          data-parallax='{"x":0, "y": 50, "rotateY":70}'
        ></div>
        <div
          className="shape"
          data-parallax='{"x":50, "y": 70, "rotateY":50}'
        ></div>
        <div className="shape">
          <img src="/images/home_5/shapes/banner-shape2.png" alt="shapes" />
        </div>
        <div className="shape">
          <img src="/images/home_5/shapes/banner-shape3.png" alt="shapes" />
        </div>
        <div className="shape">
          <img src="/images/home_5/shapes/banner-shape4.png" alt="shapes" />
        </div>
      </div>
      <div className="container">
        <div className="row align-items-center flex-column-reverse flex-md-row">
          <div className="col-md-7">
            <div className="banner-left wow fadeInLeft">
              <h1 className="banner-title wow fadeInLeft" data-wow-delay="0.2s">
                Most Powerful & Advanced POS
              </h1>
              <p className="banner-para wow fadeInLeft" data-wow-delay="0.3s">
                Landpagy is a leading retail POS software in the cloud with
                everything you need to run & grow.
              </p>
              <form className="form-group wow fadeInLeft" data-wow-delay="0.4s">
                <input type="email" placeholder="Your Email" />
                <button type="submit" className="btn btn-indigo">
                  Get Started
                </button>
              </form>
              <ul className="sub-content wow fadeInLeft">
                <li>
                  <p>
                    <i className="fas fa-check-circle"></i> 14-day trial
                  </p>
                </li>
                <li>
                  <p>
                    <i className="fas fa-check-circle"></i> No card required
                  </p>
                </li>
                <li>
                  <p>
                    <i className="fas fa-check-circle"></i> Unlimited goals
                  </p>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-md-5">
            <div className="banner-right wow fadeInRight" data-wow-delay="0.3s">
              <img
                data-parallax='{"x":0, "y": -70, "rotateY":0}'
                className="banner-img-1"
                src="/images/home_5/banner1.png"
                alt="Banner Image"
              />
              <img
                data-parallax='{"x":30, "y": 0, "rotateY":0}'
                className="banner-img-2"
                src="/images/home_5/banner2.png"
                alt="Banner Image"
              />
              <img
                data-parallax='{"x":-30, "y": 0, "rotateY":0}'
                className="banner-img-3"
                src="/images/home_5/banner3.png"
                alt="Banner Image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
