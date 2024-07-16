import React, { useEffect } from "react";
import HeaderOne from "../components/Layout/Header/HeaderOne";
import HeroCloud from "../components/HeroBanner/HeroCloud";
import CloudService from "../components/Service/CloudService";
import CloudFeature from "../components/Features/CloudFeature";
import CloudPrice from "../components/PricePack/CloudPrice";
import CloudTestimonial from "../components/Testimonial/CloudTestimonial";
import CloudIntegration from "../components/Integrations/CloudIntegration";
import CloudFooter from "../components/Layout/Footer/CloudFooter";
import CloudCounter from "../components/Counter/CloudCounter";
import CloudCta from "../components/Cta/CloudCta";

export default function HomeSix() {
  return (
    <div>
      <HeaderOne />
      {/* Todo: Need to fix parallax */}
      <HeroCloud />
      <CloudService />
      <CloudFeature />
      <CloudPrice />
      <CloudTestimonial />
      <CloudIntegration />
      <CloudCta />
      <CloudCounter />
      <CloudFooter />
    </div>
  );
}
