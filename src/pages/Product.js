import React from "react";
import ProductHero from "../components/Product/ProductHero";
import FooterOne from "../components/Layout/Footer/FooterOne";
import CareerHeader from "../components/Layout/Header/CareerHeader";
import ProductIntegration from "../components/Product/ProductIntegration";
import ProductFeature from "../components/Product/ProductFeature";

export default function Product() {
  return (
    <div>
      <CareerHeader />
      <ProductHero />
      <ProductFeature />
      <ProductIntegration />
      <FooterOne />
    </div>
  );
}
