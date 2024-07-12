import React from "react";
import HeaderOne from "../components/Layout/Header/HeaderOne";
import ServiceHero from "../components/Service/ServiceHero";
import ServiceFooter from "../components/Layout/Footer/ServiceFooter";
import ServiceCta from "../components/Cta/ServiceCta";
import ServiceTestimonial from "../components/Testimonial/ServiceTestimonial";
import ServiceClient from "../components/Clients/ServiceClient";
import ServiceList from "../components/Service/ServiceList";

export default function Services() {
  return (
    <div>
      <HeaderOne />
      <ServiceHero />
      <ServiceList />
      <ServiceClient />
      <ServiceTestimonial />
      <ServiceCta />
      <ServiceFooter />
    </div>
  );
}
