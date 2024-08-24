import React from "react";
import { useParallax } from "react-scroll-parallax";

export default function AppLandingHero() {
  // Parallax instances for each shape
  const shape1Parallax = useParallax({
    translateX: [-20, 20, "easeInQuad"],
    translateY: [20, 0, "easeInQuad"],
    rotateY: [0, 0],
  });
  const shape2Parallax = useParallax({
    translateX: [30, 0, "easeInQuad"],
    translateY: [-30, 30, "easeInQuad"],
    rotateY: [0, 0],
  });

  const shape3Parallax = useParallax({
    translateX: [-40, 40, "easeInQuad"],
    translateY: [40, 0, "easeInQuad"],
    rotateY: [0, 0],
  });

  const shape4Parallax = useParallax({
    translateX: [-50, 50, "easeInQuad"],
    translateY: [-50, 50, "easeInQuad"],
    rotateY: [0, 0],
  });

  const shape5Parallax = useParallax({
    translateX: [-25, 25, "easeInQuad"],
    translateY: [-25, 25, "easeInQuad"],
    rotateY: [0, 0],
  });

  const shape6Parallax = useParallax({
    translateX: [35, 0, "easeInQuad"],
    translateY: [-35, 35, "easeInQuad"],
    rotateY: [0, 0],
  });

  const shape7Parallax = useParallax({
    translateX: [-45, 45, "easeInQuad"],
    translateY: [45, 0, "easeInQuad"],
    rotateY: [0, 0],
  });

  const shape8Parallax = useParallax({
    translateX: [-55, 55, "easeInQuad"],
    translateY: [-55, 55, "easeInQuad"],
    rotateY: [0, 0],
  });

  return (
    <section className="pb-20 app-banner-area pt-140">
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
        <div className="shape" ref={shape1Parallax.ref}></div>
        <div className="shape" ref={shape2Parallax.ref}></div>
        <div className="shape" ref={shape3Parallax.ref}></div>
        <div className="shape" ref={shape4Parallax.ref}></div>
        <div className="shape" ref={shape5Parallax.ref}></div>
        <div className="shape" ref={shape6Parallax.ref}></div>
        <div className="shape" ref={shape7Parallax.ref}></div>
        <div className="shape" ref={shape8Parallax.ref}></div>
      </div>
      <div className="container">
        <div className="row align-items-center flex-column-reverse flex-md-row">
          <div className="col-md-7">
            <div
              className="app-banner-content wow fadeInLeft"
              data-wow-delay="0.3s"
            >
              <h1 className="banner-title mb-35">
                Welcome to Landpagy Get the {""}
                <span>
                  App Now
                  <img
                    className="border-shape"
                    src="/images/home_10/shapes/border.svg"
                    alt="Border"
                  />
                </span>
                {""} & Enjoy
              </h1>
              <p className="banner-text mb-55">
                Why I say old chap that is spiffing cobblers brolly owt to do
                with me, gormless pukka are you taking the piss bum bag zonked
                cup of char
              </p>
              <a href="/" className="btn btn-red">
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
                alt="Banner "
              />
              <img
                className="main-img2 wow fadeInRight"
                data-wow-delay="0.3s"
                src="/images/home_10/banner-img2.png"
                alt="Banner "
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
