import React from "react";
import { useParallax } from "react-scroll-parallax";

export default function HeroCloud() {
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
    <section className="cloud-banner-area pt-160 pb-130">
      <div className="container position-relative">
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
