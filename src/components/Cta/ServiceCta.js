import React from "react";

export default function ServiceCta() {
  return (
    <section class="services-cta-area pt-90 pb-100">
      <div class="bg-shapes">
        <div class="shape">
          <img src="/images/services/shape1.svg" alt="" />
        </div>
        <div class="shape">
          <img src="/images/services/shape2.svg" alt="" />
        </div>
        <div class="shape">
          <img src="/images/services/shape3.svg" alt="" />
        </div>
        <div class="shape">
          <img src="/images/services/shape4.svg" alt="" />
        </div>
      </div>
      <div class="container">
        <div class="row">
          <div class="col-12 text-center">
            <h2 class="cta-title">Have an idea ?</h2>
            <p class="cta-text">We will turn your ideas to viable product</p>
            <a href="#" class="btn">
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
