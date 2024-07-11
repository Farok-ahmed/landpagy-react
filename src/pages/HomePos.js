import React from "react";
import HeaderPos from "../components/Layout/Header/HeaderPos";
import FooterPos from "../components/Layout/Footer/FooterPos";
import HeroPos from "../components/HeroBanner/HeroPos";
import FeaturePos from "../components/FeatureWithImg/FeaturePos";
import PosDownload from "../components/Cta/PosDownload";
import PosPrice from "../components/PricePack/PosPrice";
import PosTestimonial from "../components/Testimonial/PosTestimonial";
import PosFeatureGroup from "../components/Features/PosFeatureGroup";
import PosService from "../components/Service/PosService";
import PosBlog from "../components/Blog/PosBlog";
import FaqPos from "../components/Faqs/FaqPos";
import PosClient from "../components/Clients/PosClient";
import PosCta from "../components/Cta/PosCta";

export default function HomePos() {
  return (
    <div>
      <HeaderPos />
      <HeroPos />
      <FeaturePos />
      <PosFeatureGroup />
      <PosService />
      <PosDownload />
      <PosPrice />
      <PosTestimonial />
      <PosBlog />
      <FaqPos />
      <PosClient />
      <PosCta />
      <FooterPos />
    </div>
  );
}
