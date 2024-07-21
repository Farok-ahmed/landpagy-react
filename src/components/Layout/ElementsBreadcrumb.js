import React from "react";

export default function ElementsBreadcrumb({ title }) {
  return (
    <section class="process-banner-area pt-150 pb-150">
      <img
        class="shape"
        src="/images/about_2/shape/about-shape.png"
        alt="shapes"
      />
      <div class="container">
        <div class="row">
          <div class="col-lg-8 offset-lg-2">
            <h1
              class="banner-title text-center wow fadeInUp mt-100"
              data-wow-delay="0.1s"
            >
              {title}
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}
