import React from "react";
import { useParallax } from "react-scroll-parallax";

export default function FeatureFour() {
  // Parallax instances for each shape
  const shape1Parallax = useParallax({
    translateX: [-50, 0, "easeInQuad"],
    translateY: [20, 0, "easeInQuad"],
    rotateZ: [500, 0, "easeInQuad"],
  });

  const shape2Parallax = useParallax({
    translateX: [50, 0, "easeInQuad"],
    translateY: [-20, 0, "easeInQuad"],
    rotateZ: 0,
  });
  return (
    <section className="features-area-ten pt-150">
      <div className="bg-shapes">
        <div className="shapes" ref={shape1Parallax.ref}>
          <img src="/images/home_2/object2.svg" alt="Object" />
        </div>
        <div className="shapes" ref={shape2Parallax.ref}>
          <img src="/images/home_2/object1.svg" alt="Object" />
        </div>
        <div className="shapes" ref={shape1Parallax.ref}>
          <img src="/images/home_2/object2.svg" alt="Object" />
        </div>
        <div className="shapes" ref={shape1Parallax.ref}>
          <img src="/images/home_2/object2.svg" alt="Object" />
        </div>
        <div className="shapes" ref={shape2Parallax.ref}>
          <img src="/images/home_2/object1.svg" alt="Object" />
        </div>
        <div className="shapes" ref={shape1Parallax.ref}>
          <img src="/images/home_2/object2.svg" alt="Object" />
        </div>
      </div>
      <div className="container">
        <div className="row align-items-center gy-lg-0 gy-4">
          <div className="col-lg-6 wow fadeInRight">
            <h2>Discover important insights on your dashboard</h2>
            <p>
              Aliquam interdum risus vitae lectus convallis sodales quis
              dignissim mi. Proin sem risus, aliquet in pretium eu, ultrices eu
              nibh. Sed eu metus mollis, fringilla ligula quis.
            </p>
          </div>
          <div className="col-lg-6">
            <div className="dash-img wow fadeInLeft">
              <img src="/images/home_2/dashboard-1.png" alt="" />
              <img src="/images/home_2/dashboard-2.png" alt="" />
              <img
                className="shape"
                src="/images/home_2/feature-shape.svg"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
