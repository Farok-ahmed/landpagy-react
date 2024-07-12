import React from "react";

export default function AboutOneHero() {
  return (
    <section className="banner-area about-banner">
      <div className="container">
        <div className="row align-items-center flex-column-reverse flex-lg-row">
          <div className="col-lg-7 mt-8 mt-lg-0">
            <div className="section-title-left">
              <h2>
                Building the best project management software in the world.
              </h2>
              <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ab
                quam odit est iusto hic quo impedit veniam numquam odio qui
                laudantium et itaque facilis labore, perferendis cupiditate
                perspiciatis
              </p>
            </div>
          </div>
          <div className="col-lg-6 d-lg-none">
            <div className="banner-image">
              <img
                src="/images/features/features-4.png"
                alt="Illustrator Image"
              />
              <img
                src="/images/features/features-object-6.svg"
                alt="Features Object"
                className="features-object6"
              />
              <img
                src="/images/features/features-object-7.svg"
                alt="Features Object"
                className="features-object7 object-element"
                data-paroller-factor="0.05"
                data-paroller-type="foreground"
                data-paroller-direction="horizontal"
                data-paroller-transition="transform .2s linear"
              />
              <img
                src="/images/features/features-object-8.svg"
                alt="Features Object"
                className="features-object8 object-element"
                data-paroller-factor="0.05"
                data-paroller-type="foreground"
                data-paroller-transition="transform .2s linear"
              />
              <img
                src="/images/features/features-object-9.svg"
                alt="Features Object"
                className="features-object9 object-element"
                data-paroller-factor="-0.05"
                data-paroller-type="foreground"
                data-paroller-transition="transform .2s linear"
              />
              <span className="shape13"></span>
              <span className="shape14"></span>
              <div className="round-object2"></div>
            </div>
          </div>
        </div>
        <div className="banner-right-two banner-image d-none d-lg-block">
          <img src="/images/features/features-4.png" alt="Illustrator Image" />
          <img
            src="/images/features/features-object-6.svg"
            alt="Features Object"
            className="features-object6"
          />
          <img
            src="/images/features/features-object-7.svg"
            alt="Features Object"
            className="features-object7 object-element"
            data-paroller-factor="0.05"
            data-paroller-type="foreground"
            data-paroller-direction="horizontal"
            data-paroller-transition="transform .2s linear"
          />
          <img
            src="/images/features/features-object-8.svg"
            alt="Features Object"
            className="features-object8 object-element"
            data-paroller-factor="0.05"
            data-paroller-type="foreground"
            data-paroller-transition="transform .2s linear"
          />
          <img
            src="/images/features/features-object-9.svg"
            alt="Features Object"
            className="features-object9 object-element"
            data-paroller-factor="-0.05"
            data-paroller-type="foreground"
            data-paroller-transition="transform .2s linear"
          />
          <span className="shape13"></span>
          <span className="shape14"></span>
          <div className="round-object2"></div>
        </div>
      </div>
      {/* <!-- <img className="banner-shape-2" src="/images/shape/bg-shape-2.png" alt="Pricing Banner Shape"> --> */}
    </section>
  );
}
