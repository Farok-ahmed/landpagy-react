import React from "react";
import ElementsLayout from "../../components/Layout/ElementsLayout";
import ElementsBreadcrumb from "../../components/Layout/ElementsBreadcrumb";
import TestimonialOne from "../../components/Testimonial/TestimonialOne";
import TestimonialsSlideTwo from "../../components/Testimonial/TestimonialsSlideTwo";
import TestimonialSlideThree from "../../components/Testimonial/TestimonialSlideThree";
import TestimonialSlideOne from "../../components/Testimonial/TestimonialSlideOne";
import TestimonialBilling from "../../components/Testimonial/TestimonialBilling";
import CloudTestimonial from "../../components/Testimonial/CloudTestimonial";
import TestimonialSlideFour from "../../components/Testimonial/TestimonialSlideFour";
import AppTestimonial from "../../components/Testimonial/AppTestimonial";
import PosTestimonial from "../../components/Testimonial/PosTestimonial";
import WhyChooseHRM from "../../components/WhyChoose/WhyChooseHRM";
import HelpTestimonial from "../../components/Testimonial/HelpTestimonial";
import ServiceTestimonial from "../../components/Testimonial/ServiceTestimonial";

export default function Testimonials() {
  return (
    <ElementsLayout>
      <ElementsBreadcrumb title="Our Testimonials" />
      <TestimonialOne />
      <TestimonialSlideOne />
      <TestimonialSlideThree />
      <TestimonialBilling />
      <CloudTestimonial />
      <TestimonialSlideFour />
      <TestimonialsSlideTwo />
      <AppTestimonial />
      <PosTestimonial />
      <WhyChooseHRM />
      <HelpTestimonial />
      <ServiceTestimonial />
    </ElementsLayout>
  );
}
