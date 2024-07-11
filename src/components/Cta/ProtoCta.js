import React from "react";

export default function ProtoCta() {
  return (
    <section className="cta-area-7 pt-80 pb-80 wow fadeInUp">
      <div className="bg-shapes">
        <div data-parallax='{"x":-10, "y": 0, "rotateY":0}' className="shape">
          <img src="/images/home_6/cta-shape2.png" alt="" />
        </div>
        <div data-parallax='{"x":10, "y": 0, "rotateY":0}' className="shape">
          <img src="/images/home_6/cta-shape3.png" alt="" />
        </div>
      </div>
      <div className="container">
        <div className="row">
          <div className="col-xl-12 text-center">
            <h2
              className="cta-title mb-15 wow fadeInLeft"
              data-wow-delay="0.2s"
            >
              Get started now. It’s free.
            </h2>
            <p
              className="title-text mb-40 wow fadeInLeft"
              data-wow-delay="0.4s"
            >
              Empower your entire team today
            </p>
            <a
              href="#"
              className="cta-btn btn-yellow wow fadeInRight"
              data-wow-delay="0.2s"
            >
              Try for free
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
