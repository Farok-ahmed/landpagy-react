import React from "react";

export default function MainFeatureThree() {
  return (
    <section className="features-area-eight section-padding">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div className="feature-image">
              <img src="/images/features/feature-7.png" alt="Features Image" />
              <img
                className="features-object10 object-element"
                data-paroller-factor="0.07"
                data-paroller-type="foreground"
                data-paroller-direction="horizontal"
                data-paroller-transition="transform .2s linear"
                src="/images/features/features-object-10.svg"
                alt="Features Image"
              />
              <img
                className="features-object11"
                src="/images/features/features-object-2.svg"
                alt="Features Image"
              />
              <img
                className="features-object12 object-element"
                data-paroller-factor="0.05"
                data-paroller-type="foreground"
                data-paroller-direction="horizontal"
                data-paroller-transition="transform .2s linear"
                src="/images/features/features-object-3.svg"
                alt="Features Image"
              />
              <img
                className="features-object13 object-element"
                data-paroller-factor="0.05"
                data-paroller-type="foreground"
                data-paroller-transition="transform .2s linear"
                src="/images/features/features-object-11.svg"
                alt="Features Image"
              />
              <img
                className="features-object14 object-element"
                data-paroller-factor="-0.05"
                data-paroller-type="foreground"
                data-paroller-transition="transform .2s linear"
                src="/images/features/features-object-12.svg"
                alt="Features Image"
              />
            </div>
          </div>
          <div className="col-lg-6">
            <div className="section-title-left">
              <h2 className="mt-n3">PM Tools for Every Team</h2>
              <p>
                A at enim quam a etiam. Lacus elementum platea nunc urna nulla
                molestie rhoncus. Euismod in risus elit lacus, laoreet volutpat
                neque. Lacus feugiat iaculis sit adipiscing tellus. Dis quam
              </p>
            </div>
            <div className="row">
              <div className="col-sm-6">
                <div className="features-service">
                  <div className="features-icon">
                    <img src="/images/icon/icon-4.svg" alt="Icon" />
                    <span>Design</span>
                  </div>
                  <p>
                    We're here every step of the way making sure you and your
                    team deliver
                  </p>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="features-service">
                  <div className="features-icon">
                    <img src="/images/icon/icon-5.svg" alt="Icon" />
                    <span>Development</span>
                  </div>
                  <p>
                    We're here every step of the way making sure you and your
                    team deliver
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
