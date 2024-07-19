import React from "react";
import FooterThree from "../components/Layout/Footer/FooterThree";
import HeroBannerThree from "../components/HeroBanner/HeroBannerThree";
import HeaderTwo from "../components/Layout/Header/HeaderTwo";
import ClientTwo from "../components/Clients/ClientTwo";
import PortFolioWithFilter from "../components/Portfolios/PortFolioWithFilter";
import ClientThree from "../components/Clients/ClientThree";
import WorkFlowThree from "../components/Workflow/WorkFlowThree";
import InnovateCounter from "../components/Counter/InnovateCounter";
import FeatureWithImgOne from "../components/FeatureWithImg/FeatureWithImgOne";
import TestimonialSlideThree from "../components/Testimonial/TestimonialSlideThree";
import CtaTwo from "../components/Cta/CtaTwo";

export default function HomeThree() {
  return (
    <div>
      <HeaderTwo />
      <HeroBannerThree />
      <ClientTwo />
      <PortFolioWithFilter />
      <ClientThree />
      <WorkFlowThree />
      {/* Todo: Counter */}
      <InnovateCounter />
      <FeatureWithImgOne />
      {/* Todo: Need to fix Slider Issue */}
      <TestimonialSlideThree />
      <CtaTwo />
      <FooterThree />
    </div>
  );
}
