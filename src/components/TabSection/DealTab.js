import React from "react";

export default function DealTab() {
  return (
    <section className="deal-fast-area pt-140 pb-140">
      <div className="container">
        <div className="section-title-center">
          <h2 className="wow fadeInUp">Make more deals faster</h2>
          <p className="wow fadeInUp" data-wow-delay="0.2s">
            Over a dozen reusable components built to provide iconography,
            dropdowns, input groups, navigation, alerts, and much more.
          </p>
        </div>
        <div className="row gy-4 gy-lg-0">
          <div className="col-lg-5">
            <div
              className="info-card me-lg-5 nav-tabs nav automated-tab"
              role="tablist"
            >
              <a
                className="nav-link"
                aria-selected="false"
                role="tab"
                data-bs-toggle="tab"
                data-bs-target="#payment-track-one"
                data-wow-delay="0.1s"
              >
                <div className="icon">
                  <img src="/images/home_3/fast-deal-1.svg" alt="icon" />
                </div>
                <div className="info-txt">
                  <h6>Track key events</h6>
                  <p>Set up key event to track onboarding are maintains here</p>
                </div>
                <div className="progress-bar"></div>
              </a>
              <a
                className="nav-link"
                aria-selected="false"
                role="tab"
                data-bs-toggle="tab"
                data-bs-target="#payment-track-two"
                data-wow-delay="0.3s"
              >
                <div className="icon">
                  <img src="/images/home_3/fast-deal-2.svg" alt="icon" />
                </div>
                <div className="info-txt">
                  <h6>Track key events</h6>
                  <p>Set up key event to track onboarding are maintains here</p>
                </div>
                <div className="progress-bar"></div>
              </a>
              <a
                aria-selected="false"
                role="tab"
                data-bs-toggle="tab"
                data-bs-target="#payment-track-three"
                className="nav-link"
                data-wow-delay="0.5s"
              >
                <div className="icon">
                  <img src="/images/home_3/fast-deal-3.svg" alt="icon" />
                </div>
                <div className="info-txt">
                  <h6>Track key events</h6>
                  <p>Set up key event to track onboarding are maintains here</p>
                </div>
                <div className="progress-bar"></div>
              </a>
            </div>
          </div>
          <div className="col-lg-7 ps-lg-0">
            <div className="tab-content">
              <div
                className="tab-pane fade"
                id="payment-track-one"
                role="tabpanel"
              >
                <div className="main-img" data-wow-delay="0.1s">
                  <img src="/images/home_3/fast-deal-4.png" alt="" />
                  <img src="/images/home_3/fast-deal-5.png" alt="" />
                </div>
              </div>
              <div
                className="tab-pane fade"
                id="payment-track-two"
                role="tabpanel"
              >
                <div className="main-img" data-wow-delay="0.1s">
                  <img src="/images/home_3/fast-deal-6.png" alt="" />
                  <img src="/images/home_3/fast-deal-7.png" alt="" />
                </div>
              </div>
              <div
                className="tab-pane fade"
                id="payment-track-three"
                role="tabpanel"
              >
                <div className="main-img" data-wow-delay="0.1s">
                  <img src="/images/home_3/fast-deal-4.png" alt="" />
                  <img src="/images/home_3/fast-deal-5.png" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
