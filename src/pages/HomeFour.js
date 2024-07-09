import React from "react";
import HeaderThree from "../components/Layout/Header/HeaderThree";
import HeroBannerFour from "../components/HeroBanner/HeroBannerFour";
import AboutOne from "../components/About/AboutOne";
import ServiceOne from "../components/Service/ServiceOne";
import DealTab from "../components/TabSection/DealTab";
import AppDownload from "../components/Cta/AppDownload";
import IntegrationTwo from "../components/Integrations/IntegrationTwo";
import PriceTwo from "../components/PricePack/PriceTwo";
import TestimonialSlideFour from "../components/Testimonial/TestimonialSlideFour";

export default function HomeFour() {
  return (
    <div>
      <HeaderThree />
      <HeroBannerFour />
      <AboutOne />
      <ServiceOne />
      {/* Todo: Tab Animation */}
      <DealTab />
      <AppDownload />
      <IntegrationTwo />
      <PriceTwo />
      <TestimonialSlideFour />
    </div>
  );
}
