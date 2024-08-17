import React from "react";
import { useParallax } from "react-scroll-parallax";

export default function CloudCta() {
  // Parallax instances
  const shape1Parallax = useParallax({
    translateX: [0, 50, "easeInQuad"],
    translateY: [0, 70, "easeInQuad"],
    rotateY: 0,
  });

  const shape2Parallax = useParallax({
    translateX: [0, -50, "easeInQuad"],
    translateY: [0, -40, "easeInQuad"],
    rotateY: 0,
  });

  const shape3Parallax = useParallax({
    translateX: [0, 0, "easeInQuad"],
    translateY: [0, 30, "easeInQuad"],
    rotateY: 0,
  });

  const shape4Parallax = useParallax({
    translateX: [0, 60, "easeInQuad"],
    translateY: [0, 60, "easeInQuad"],
    rotateY: 0,
  });

  const shape5Parallax = useParallax({
    translateX: [0, 0, "easeInQuad"],
    translateY: [0, -70, "easeInQuad"],
    rotateY: 0,
  });
  return (
    <section className="cloud-cta-area bg-blue-light pt-130 pb-140">
      <div className="bg-shapes">
        <div className="shape" ref={shape1Parallax.ref}>
          <img src="/images/home_9/shapes/shape1.svg" alt="Shape 1" />
        </div>
        <div className="shape" ref={shape2Parallax.ref}>
          <img src="/images/home_9/shapes/shape2.svg" alt="Shape 2" />
        </div>
        <div className="shape" ref={shape3Parallax.ref}>
          <img src="/images/home_9/shapes/shape3.svg" alt="Shape 3" />
        </div>
        <div className="shape" ref={shape4Parallax.ref}>
          <img src="/images/home_9/shapes/shape4.svg" alt="Shape 4" />
        </div>
        <div className="shape" ref={shape5Parallax.ref}>
          <img src="/images/home_9/shapes/shape5.svg" alt="Shape 5" />
        </div>
        <div className="shape">
          <img src="/images/home_9/shapes/shape6.svg" alt="Shape 6" />
        </div>
        <div className="shape">
          <img src="/images/home_9/shapes/shape7.svg" alt="Shape 7" />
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
