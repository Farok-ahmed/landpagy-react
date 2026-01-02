import { Link } from "react-router-dom";
import React from "react";

export default function PosFeatureGroup() {
  return (
    <section className="features-area-twelve pt-135 pb-120">
      <div className="container">
        <div className="row">
          <div className="col-md-10 offset-md-1">
            <div className="section-title-center mb-35">
              <h2 className="wow fadeInUp">Perfect POS Software</h2>
              <p className="wow fadeInUp" data-wow-delay="0.2s">
                Start, run & grow your retail business with Landpagy POS
                software for most retail stores
              </p>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-md-6 col-lg-3">
            <div className="features-item text-center">
              <img
                src="/images/home_5/icons/fea-icon1.svg"
                alt=""
                className="features-icon mx-auto mb-10"
              />
              <Link to="/" className="features-name">
                Clothing store
              </Link>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="features-item text-center">
              <img
                src="/images/home_5/icons/fea-icon2.svg"
                alt=""
                className="features-icon mx-auto mb-10"
              />
              <Link to="/" className="features-name">
                Coffee shop
              </Link>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="features-item text-center">
              <img
                src="/images/home_5/icons/fea-icon3.svg"
                alt=""
                className="features-icon mx-auto mb-10"
              />
              <Link to="/" className="features-name">
                Furniture store
              </Link>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="features-item text-center">
              <img
                src="/images/home_5/icons/fea-icon4.svg"
                alt=""
                className="features-icon mx-auto mb-10"
              />
              <Link to="/" className="features-name">
                Jewelry store
              </Link>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="features-item text-center">
              <img
                src="/images/home_5/icons/fea-icon5.svg"
                alt=""
                className="features-icon mx-auto mb-10"
              />
              <Link to="/" className="features-name">
                Food truck
              </Link>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="features-item text-center">
              <img
                src="/images/home_5/icons/fea-icon6.svg"
                alt=""
                className="features-icon mx-auto mb-10"
              />
              <Link to="/" className="features-name">
                Gift store
              </Link>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="features-item text-center">
              <img
                src="/images/home_5/icons/fea-icon7.svg"
                alt=""
                className="features-icon mx-auto mb-10"
              />
              <Link to="/" className="features-name">
                Pet store
              </Link>
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <div className="features-item text-center">
              <img
                src="/images/home_5/icons/fea-icon8.svg"
                alt=""
                className="features-icon mx-auto mb-10"
              />
              <Link to="/" className="features-name">
                Retail examples
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
