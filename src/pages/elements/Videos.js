import React from "react";
import ElementsLayout from "../../components/Layout/ElementsLayout";
import AboutVideo from "../../components/Videos/AboutVideo";
import ElementsBreadcrumb from "../../components/Layout/ElementsBreadcrumb";
import AppVideo from "../../components/Videos/AppVideo";
import TestimonialHRM from "../../components/Testimonial/TestimonialHRM";

export default function Videos() {
  return (
    <ElementsLayout>
      <ElementsBreadcrumb title="Our Videos" />
      <AboutVideo />
      <AppVideo />
      <TestimonialHRM />
    </ElementsLayout>
  );
}
