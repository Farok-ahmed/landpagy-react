import React from "react";
import ElementsLayout from "../components/Layout/ElementsLayout";
import HelpCenterHero from "../components/HeroBanner/HelpCenterHero";
import HelpCenterCta from "../components/Cta/HelpCenterCta";
import HelpTestimonial from "../components/Testimonial/HelpTestimonial";
import FaqHelp from "../components/Faqs/FaqHelp";
import HelpCenterMenu from "../components/HelpCenter/HelpCenterMenu";
import HelpDoc from "../components/HelpCenter/HelpDoc";
import HelpFeature from "../components/HelpCenter/HelpFeature";
import CommunityLinks from "../components/HelpCenter/CommunityLinks";

export default function HomeHelpCenter() {
  return (
    <ElementsLayout>
      <HelpCenterHero />
      <HelpCenterMenu />
      <HelpDoc />
      <HelpFeature />
      <CommunityLinks />
      <FaqHelp />
      <HelpTestimonial />
      <HelpCenterCta />
    </ElementsLayout>
  );
}
