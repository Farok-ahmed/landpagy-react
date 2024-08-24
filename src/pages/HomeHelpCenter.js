import React from "react";
import HelpCenterHero from "../components/HeroBanner/HelpCenterHero";
import HelpCenterCta from "../components/Cta/HelpCenterCta";
import HelpTestimonial from "../components/Testimonial/HelpTestimonial";
import FaqHelp from "../components/Faqs/FaqHelp";
import HelpCenterMenu from "../components/HelpCenter/HelpCenterMenu";
import HelpDoc from "../components/HelpCenter/HelpDoc";
import HelpFeature from "../components/HelpCenter/HelpFeature";
import CommunityLinks from "../components/HelpCenter/CommunityLinks";
import FooterOne from "../components/Layout/Footer/FooterOne";
import HeaderOne from "../components/Layout/Header/HeaderOne";

export default function HomeHelpCenter() {
  return (
    <>
      <HeaderOne />
      <HelpCenterHero />
      <HelpCenterMenu />
      <HelpDoc />
      <HelpFeature />
      <CommunityLinks />
      <FaqHelp />
      <HelpTestimonial />
      <HelpCenterCta />
      <FooterOne />
    </>
  );
}
