import React from "react";

export default function CloudCta() {
  return (
    <section className="cloud-cta-area bg-blue-light pt-130 pb-140">
      <div className="bg-shapes">
        <div
          className="shape"
          data-parallax='{"x":0, "y":0, "rotateY":100}'
        ></div>
        <div
          className="shape"
          data-parallax='{"x":0, "y":0, "rotateY":200}'
        ></div>
        <div
          className="shape"
          data-parallax='{"x":0, "y":0, "rotateY":300}'
        ></div>
        <div className="shape" data-parallax='{"x":-80, "y":0, "rotateY":0}'>
          <img src="./assets/images/home_9/shapes/shape12.svg" alt="" />
        </div>
        <div className="shape" data-parallax='{"x":-80, "y":0, "rotateY":0}'>
          <img src="./assets/images/home_9/shapes/shape13.svg" alt="" />
        </div>
        <div className="shape">
          <img src="./assets/images/home_9/shapes/shape14.svg" alt="" />
        </div>
      </div>
      <div className="container">
        <div className="row">
          <div className="col-lg-12 text-center">
            <h2 className="cta-title cloud-heading-2 mb-85">
              A Family of Privacy Focused Services. Start for
              <span>
                Free
                <svg
                  width="126"
                  height="57"
                  viewBox="0 0 126 57"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    className="animatable draw"
                    d="M8.66837 13.6685C61.285 -18.3672 168.407 17.1404 105.103 45.7818C55.8244 68.0772 -15.794 49.2105 4.09327 23.0387C15.1944 8.4296 61.8283 -0.720028 101.716 12.2351"
                    stroke="#EFBA34"
                  />
                </svg>
              </span>
              with 10GB.
            </h2>
            <a href="#" className="btn btn-red">
              Get Started
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
