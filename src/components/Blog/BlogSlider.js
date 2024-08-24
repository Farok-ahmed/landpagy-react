import React from "react";
import Slider from "react-slick";

export default function BlogSlider() {
  const slickOptions = {
    dots: false,
    arrows: true,
    centerMode: false,
    slidesToShow: 3,
    autoplay: false,
    infinite: true,
    slidesToScroll: 3,
    prevArrow: (
      <button type="button" className="slick-prev">
        <i className="arrow_left"></i>
      </button>
    ),
    nextArrow: (
      <button type="button" className="slick-next">
        <i className="arrow_right"></i>
      </button>
    ),
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <section className="app-blog-area pt-120 pb-85">
      <div className="container">
        <div className="row">
          <div className="col-lg-7">
            <h2 className="section-title cloud-heading-2 mb-20">
              Read up on the {""}
              <span>
                Latest.
                <img
                  className="border-shape"
                  src="/images/home_10/shapes/border.svg"
                  alt="Border"
                />
              </span>
            </h2>
          </div>
        </div>

        <Slider {...slickOptions} className="app-blog-slider">
          <div>
            <div className="single-blog">
              <h3 className="item-title">
                <a href="/">Designed for your safety.</a>
              </h3>
              <p className="item-text">
                Your security and privacy are at the heart of what we do. Learn
                how Android protects you at every turn.
              </p>
              <a href="/" className="item-btn">
                Read the full article
                <img
                  className="icon"
                  src="/images/home_10/shapes/up-right.svg"
                  alt="Icon"
                />
              </a>
            </div>
          </div>
          <div>
            <div className="single-blog">
              <h3 className="item-title">
                <a href="/">Designed for your safety.</a>
              </h3>
              <p className="item-text">
                Your security and privacy are at the heart of what we do. Learn
                how Android protects you at every turn.
              </p>
              <a href="/" className="item-btn">
                Read the full article
                <img
                  className="icon"
                  src="/images/home_10/shapes/up-right.svg"
                  alt="Icon"
                />
              </a>
            </div>
          </div>
          <div>
            <div className="single-blog">
              <h3 className="item-title">
                <a href="/">Designed for your safety.</a>
              </h3>
              <p className="item-text">
                Your security and privacy are at the heart of what we do. Learn
                how Android protects you at every turn.
              </p>
              <a href="/" className="item-btn">
                Read the full article
                <img
                  className="icon"
                  src="/images/home_10/shapes/up-right.svg"
                  alt="Icon"
                />
              </a>
            </div>
          </div>
          <div>
            <div className="single-blog">
              <h3 className="item-title">
                <a href="/">Designed for your safety.</a>
              </h3>
              <p className="item-text">
                Your security and privacy are at the heart of what we do. Learn
                how Android protects you at every turn.
              </p>
              <a href="/" className="item-btn">
                Read the full article
                <img
                  className="icon"
                  src="/images/home_10/shapes/up-right.svg"
                  alt="Icon"
                />
              </a>
            </div>
          </div>

          <div>
            <div className="single-blog">
              <h3 className="item-title">
                <a href="/">Designed for your safety.</a>
              </h3>
              <p className="item-text">
                Your security and privacy are at the heart of what we do. Learn
                how Android protects you at every turn.
              </p>
              <a href="/" className="item-btn">
                Read the full article
                <img
                  className="icon"
                  src="/images/home_10/shapes/up-right.svg"
                  alt="Icon"
                />
              </a>
            </div>
          </div>
        </Slider>
      </div>
    </section>
  );
}
