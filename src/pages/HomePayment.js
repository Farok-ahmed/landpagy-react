import React from "react";
import HeaderThree from "../components/Layout/Header/HeaderThree";
import HeroBannerFour from "../components/HeroBanner/HeroBannerFour";
import AboutPayment from "../components/About/AboutPayment";
import ServiceOne from "../components/Service/ServiceOne";
import DealTab from "../components/TabSection/DealTab";
import AppDownload from "../components/Cta/AppDownload";
import IntegrationTwo from "../components/Integrations/IntegrationTwo";
import PriceTwo from "../components/PricePack/PriceTwo";
import TestimonialSlideFour from "../components/Testimonial/TestimonialSlideFour";
import FaqTab from "../components/Faqs/FaqTab";
import NewsLetterTwo from "../components/NewsLetter/NewsLetterTwo";
import FooterPayment from "../components/Layout/Footer/FooterPayment";

export default function HomePayment() {
  return (
    <div>
      <HeaderThree />
      <HeroBannerFour />
      <AboutPayment />
      <ServiceOne />
      {/* Todo: Tab Animation */}
      <DealTab />
      <AppDownload />
      <IntegrationTwo />
      <PriceTwo />
      <TestimonialSlideFour />
      <FaqTab />
      <NewsLetterTwo />
      {/* Todo: Need to fix select plugin */}
      <FooterPayment />
    </div>
  );
}
