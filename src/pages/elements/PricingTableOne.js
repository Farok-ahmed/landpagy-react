import React from "react";
import PricingOneHero from "../../components/HeroBanner/PricingOneHero";
import FourColumnPriceTable from "../../components/TabSection/FourColumnPriceTable";
import ElementsLayout from "../../components/Layout/ElementsLayout";
import FaqOne from "../../components/Faqs/FaqOne";
import NewsLetter from "../../components/NewsLetter/NewsLetter";

export default function PricingTableOne() {
  return (
    <ElementsLayout>
      <PricingOneHero />
      <FourColumnPriceTable />
      <FaqOne />
      <NewsLetter />
    </ElementsLayout>
  );
}
