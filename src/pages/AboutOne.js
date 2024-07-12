import React from "react";
import ServiceFooter from "../components/Layout/Footer/ServiceFooter";
import AboutCta from "../components/About/AboutCta";
import AboutOneHero from "../components/About/AboutOneHero";
import AboutOneClient from "../components/Clients/AboutOneClient";
import AboutTeam from "../components/About/AboutTeam";
import OurValue from "../components/About/OurValue";
import AboutTestimonial from "../components/About/AboutTestimonial";
import HeaderOne from "../components/Layout/Header/HeaderOne";

export default function AboutOne() {
  return (
    <div>
      <HeaderOne />
      <AboutOneHero />
      <AboutTestimonial />
      <OurValue />
      <AboutTeam />
      <AboutOneClient />
      <AboutCta />
      <ServiceFooter />
    </div>
  );
}
