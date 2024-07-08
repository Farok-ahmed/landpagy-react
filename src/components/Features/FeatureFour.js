import React from "react";

export default function FeatureFour() {
  return (
    <section className="features-area-ten pt-150">
      <div className="bg-shapes">
        <div className="shapes">
          <img
            data-parallax='{"x":-50, "y": 20, "rotateZ":500}'
            src="/images/home_2/object2.svg"
            alt="Object"
          />
        </div>
        <div className="shapes">
          <img
            data-parallax='{"x":50, "y": -20, "rotateZ":0}'
            src="/images/home_2/object1.svg"
            alt="Object"
          />
        </div>
        <div className="shapes">
          <img
            data-parallax='{"x":-50, "y": 20, "rotateZ":500}'
            src="/images/home_2/object2.svg"
            alt="Object"
          />
        </div>
        <div className="shapes">
          <img
            data-parallax='{"x":-50, "y": 20, "rotateZ":500}'
            src="/images/home_2/object2.svg"
            alt="Object"
          />
        </div>
        <div className="shapes">
          <img
            data-parallax='{"x":50, "y": -20, "rotateZ":0}'
            src="/images/home_2/object1.svg"
            alt="Object"
          />
        </div>
        <div className="shapes">
          <img
            data-parallax='{"x":-50, "y": 20, "rotateZ":500}'
            src="/images/home_2/object2.svg"
            alt="Object"
          />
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
