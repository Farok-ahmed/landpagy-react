import React from "react";

export default function HeroCloud() {
  return (
    <section className="cloud-banner-area pt-160 pb-130">
      <div className="container position-relative">
        <div className="bg-shapes">
          <div className="shape">
            <img
              data-parallax='{"x":50, "y":70, "rotateY":0}'
              src="/images/home_9/shapes/shape1.svg"
              alt=""
            />
          </div>
          <div className="shape">
            <img
              data-parallax='{"x":-50, "y":-40, "rotateY":0}'
              src="/images/home_9/shapes/shape2.svg"
              alt=""
            />
          </div>
          <div className="shape">
            <img
              data-parallax='{"x":0, "y":30, "rotateY":0}'
              src="/images/home_9/shapes/shape3.svg"
              alt=""
            />
          </div>
          <div className="shape">
            <img
              data-parallax='{"x":60, "y":60, "rotateY":0}'
              src="/images/home_9/shapes/shape4.svg"
              alt=""
            />
          </div>
          <div className="shape">
            <img
              data-parallax='{"x":0, "y":-70, "rotateY":0}'
              src="/images/home_9/shapes/shape5.svg"
              alt=""
            />
          </div>
          <div className="shape">
            <img src="/images/home_9/shapes/shape6.svg" alt="" />
          </div>
          <div className="shape">
            <img src="/images/home_9/shapes/shape7.svg" alt="" />
          </div>
        </div>
        <div className="row">
          <div className="col-lg-12">
            <div className="cloud-banner-content text-center pt-80">
              <h1
                className="banner-title animatable fadeInDown mb-35"
                data-wow-delay="0.3s"
              >
                Store Your
                <span>
                  Files
                  <svg
                    width="183"
                    height="81"
                    viewBox="0 0 183 81"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      className="animatable draw"
                      d="M12.9677 22.1512C87.33 -23.7497 215.615 14.9169 173.556 52.8019C140.491 82.5856 -7.39191 98.5042 1.51001 44.3796C6.91522 11.5154 133.588 -8.53048 169.449 30.7166"
                      stroke="#EFBA34"
                    />
                  </svg>
                </span>
                in Complete Privacy
              </h1>
              <p className="banner-text wow fadeInDown" data-wow-delay="0.2s">
                Landpagy Drive is a zero-knowledge file storage service that's
                based on absolute privacy and uncompromising security.
              </p>
              <p className="offer-text wow fadeInDown" data-wow-delay="0.1s">
                Sign up and get 10 GB for free, forever!
              </p>
              <a
                href="#"
                className="btn btn-red wow fadeInDown"
                data-wow-delay="0.1s"
              >
                Start for free
              </a>
              <p className="meta-text wow fadeInDown" data-wow-delay="0.5s">
                No billing information required
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
