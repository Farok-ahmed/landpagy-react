import React from "react";
import HeaderOne from "../components/Layout/Header/HeaderOne";
import HeroHRM from "../components/HeroBanner/HeroHRM";
import FooterHRM from "../components/Layout/Footer/FooterHRM";
import NewsLetterHRM from "../components/NewsLetter/NewsLetterHRM";
import FaqHRM from "../components/Faqs/FaqHRM";
import PriceHRM from "../components/PricePack/PriceHRM";
import WhyChooseHRM from "../components/WhyChoose/WhyChooseHRM";
import DownloadHRM from "../components/Cta/DownloadHRM";
import WorkFlowHRM from "../components/TabSection/WorkFlowHRM";
import IntegrationHRM from "../components/Integrations/IntegrationHRM";
import FeatureHRM from "../components/Features/FeatureHRM";
import TestimonialHRM from "../components/Testimonial/TestimonialHRM";

export default function HomeHRM() {
  return (
    <div>
      <HeaderOne />
      <HeroHRM />
      {/* Todo: Video Gallery */}
      <TestimonialHRM />
      <FeatureHRM />
      <IntegrationHRM />
      <WorkFlowHRM />
      <DownloadHRM />
      <WhyChooseHRM />
      <PriceHRM />
      <FaqHRM />
      <NewsLetterHRM />
      <FooterHRM />
    </div>
  );
}
