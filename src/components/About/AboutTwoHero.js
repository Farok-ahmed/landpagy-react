import React from "react";

export default function AboutTwoHero() {
  return (
    <section className="about-banner-2">
      <div className="banner-shapes">
        <div className="shape">
          <img src="/images/about_2/shape/about-shape.png" alt="shapes" />
        </div>
      </div>
      <div className="container">
        <div className="row align-items-center flex-column-reverse flex-md-row">
          <div className="col-md-7">
            <div className="banner-left">
              <h1 className="banner-title wow fadeInLeft" data-wow-delay="0.2s">
                Your #1 Premier Partner for business growth.
              </h1>
              <p className="banner-para wow fadeInLeft" data-wow-delay="0.3s">
                Create deeper relationships with your customers using the
                world’s Best Software solution that’s available with Einstein
                AI.
              </p>
              <a href="#" className="btn wow fadeInLeft" data-wow-delay="0.4s">
                Watch Demos
              </a>
              <a
                href="#"
                className="btn btn-red wow fadeInLeft"
                data-wow-delay="0.4s"
              >
                Explore Products
              </a>
            </div>
          </div>

          <div className="col-md-5">
            <div className="banner-right wow fadeInRight" data-wow-delay="0.2s">
              <div className="video-wrapp">
                <div className="video-img">
                  <img src=".//images/about_2/about-video.png" alt="Video" />
                </div>
                <a
                  className="play-btn"
                  data-fancybox=""
                  href="https://www.youtube.com/watch?v=8Q1OPYfTJ1c"
                >
                  <i className="fas fa-play"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
