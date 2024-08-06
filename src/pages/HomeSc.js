import React from "react";
import HeroBannerTwo from "../components/HeroBanner/HeroBannerTwo";
import HeaderOne from "../components/Layout/Header/HeaderOne";
import AboutVideo from "../components/Videos/AboutVideo";
import OutstandingFeatures from "../components/Features/OutstandingFeatures";
import FeatureFour from "../components/Features/FeatureFour";
import PriceOne from "../components/PricePack/PriceOne";
import TestimonialsSlideTwo from "../components/Testimonial/TestimonialsSlideTwo";
import FaqTwo from "../components/Faqs/FaqTwo";
import CtaOne from "../components/Cta/CtaOne";
import FooterTwo from "../components/Layout/Footer/FooterTwo";

export default function HomeSc() {
  return (
    <div>
      <HeaderOne />
      <HeroBannerTwo />
      <AboutVideo />
      <OutstandingFeatures />
      <FeatureFour />
      <PriceOne hasShapes={true} />
      <TestimonialsSlideTwo />
      <FaqTwo />
      <CtaOne />
      <FooterTwo />
    </div>
  );
}
