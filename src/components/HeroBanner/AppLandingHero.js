import React from "react";

export default function AppLandingHero() {
  return (
    <section className="app-banner-area pt-140 pb-20">
      <div className="bg-shapes">
        <div className="shape shape-svg">
          <svg
            width="806"
            height="886"
            viewBox="0 0 806 886"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g opacity="0.6" filter="url(#filter0_f_975:6)">
              <path
                d="M426.726 457.227C178.252 302.381 115.234 134.932 0 359.999V635.48H284.484C529.356 635.48 675.199 612.073 426.726 457.227Z"
                fill="#EEF5C1"
              />
            </g>
            <defs>
              <filter
                id="filter0_f_975:6"
                x="-250"
                y="0.559082"
                width="1055.56"
                height="884.921"
                filterUnits="userSpaceOnUse"
                color-interpolation-filters="sRGB"
              >
                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                <feBlend
                  mode="normal"
                  in="SourceGraphic"
                  in2="BackgroundImageFix"
                  result="shape"
                />
                <feGaussianBlur
                  stdDeviation="125"
                  result="effect1_foregroundBlur_975:6"
                />
              </filter>
            </defs>
          </svg>
        </div>
        <div
          className="shape"
          data-parallax='{"x":-20, "y": 20, "rotateY":0}'
        ></div>
        <div
          className="shape"
          data-parallax='{"x":30, "y": -30, "rotateY":0}'
        ></div>
        <div
          className="shape"
          data-parallax='{"x":-40, "y": 40, "rotateY":0}'
        ></div>
        <div
          className="shape"
          data-parallax='{"x":-50, "y": -50, "rotateY":0}'
        ></div>
        <div
          className="shape"
          data-parallax='{"x":-25, "y": -25, "rotateY":0}'
        ></div>
        <div
          className="shape"
          data-parallax='{"x":35, "y": -35, "rotateY":0}'
        ></div>
        <div
          className="shape"
          data-parallax='{"x":-45, "y": 45, "rotateY":0}'
        ></div>
        <div
          className="shape"
          data-parallax='{"x":-55, "y": -55, "rotateY":0}'
        ></div>
      </div>
      <div className="container">
        <div className="row align-items-center flex-column-reverse flex-md-row">
          <div className="col-md-7">
            <div
              className="app-banner-content wow fadeInLeft"
              data-wow-delay="0.3s"
            >
              <h1 className="banner-title mb-35">
                Welcome to Landpagy Get the
                <span>
                  App Now
                  <img
                    className="border-shape"
                    src="/images/home_10/shapes/border.svg"
                    alt="Border"
                  />
                </span>
                & Enjoy
              </h1>
              <p className="banner-text mb-55">
                Why I say old chap that is spiffing cobblers brolly owt to do
                with me, gormless pukka are you taking the piss bum bag zonked
                cup of char
              </p>
              <a href="#" className="btn btn-red">
                Try for free
                <img
                  className="icon"
                  src="/images/home_10/shapes/right.svg"
                  alt="Arrow"
                />
              </a>
            </div>
          </div>

          <div className="col-md-5">
            <div className="app-banner-images">
              <div className="bg-shapes">
                <div className="banner-shape">
                  <img src="/images/home_10/shapes/shape1.svg" alt="Shape" />
                </div>
                <div className="banner-shape">
                  <img src="/images/home_10/shapes/shape2.svg" alt="Shape" />
                </div>
              </div>
              <img
                className="main-img1 wow fadeInRight"
                data-wow-delay="0.1s"
                src="/images/home_10/banner-img1.png"
                alt="Banner Image"
              />
              <img
                className="main-img2 wow fadeInRight"
                data-wow-delay="0.3s"
                src="/images/home_10/banner-img2.png"
                alt="Banner Image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
