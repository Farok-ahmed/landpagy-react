import React from "react";
import ElementsLayout from "../../components/Layout/ElementsLayout";
import ElementsBreadcrumb from "../../components/Layout/ElementsBreadcrumb";
import TestimonialOne from "../../components/Testimonial/TestimonialOne";
import TestimonialsSlideTwo from "../../components/Testimonial/TestimonialsSlideTwo";
import TestimonialSlideThree from "../../components/Testimonial/TestimonialSlideThree";
import TestimonialSlideOne from "../../components/Testimonial/TestimonialSlideOne";

export default function Testimonials() {
  return (
    <ElementsLayout>
      <ElementsBreadcrumb title="Our Testimonials" />
      <TestimonialOne />
      <TestimonialSlideOne />
      <TestimonialSlideThree />
      <TestimonialsSlideTwo />
    </ElementsLayout>
  );
}
