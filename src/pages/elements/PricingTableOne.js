import React from "react";
import PricingOneHero from "../../components/HeroBanner/PricingOneHero";
import FourColumnPriceTable from "../../components/TabSection/FourColumnPriceTable";
import FaqOne from "../../components/Faqs/FaqOne";
import NewsLetter from "../../components/NewsLetter/NewsLetter";
import HeaderOne from "../../components/Layout/Header/HeaderOne";
import FooterOne from "../../components/Layout/Footer/FooterOne";

export default function PricingTableOne() {
  return (
    <>
      <HeaderOne />
      <PricingOneHero />
      <FourColumnPriceTable />
      <FaqOne />
      <NewsLetter />
      <FooterOne />
    </>
  );
}
