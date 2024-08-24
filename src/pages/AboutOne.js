import React from "react";
import AboutCta from "../components/About/AboutCta";
import AboutOneHero from "../components/About/AboutOneHero";
import AboutOneClient from "../components/Clients/AboutOneClient";
import AboutTeam from "../components/About/AboutTeam";
import OurValue from "../components/About/OurValue";
import AboutTestimonial from "../components/About/AboutTestimonial";
import HeaderOne from "../components/Layout/Header/HeaderOne";
import AboutCounter from "../components/Counter/AboutCounter";
import OurStory from "../components/About/OurStory";
import FooterOne from "../components/Layout/Footer/FooterOne";

export default function AboutOne() {
  return (
    <>
      <HeaderOne />
      <AboutOneHero />
      <AboutCounter />
      <OurStory />
      <AboutTestimonial />
      <OurValue />
      <AboutTeam />
      <AboutOneClient />
      <AboutCta />
      <FooterOne />
    </>
  );
}
