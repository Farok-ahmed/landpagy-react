import React from "react";
import HeaderOne from "../components/Layout/Header/HeaderOne";
import HeroBilling from "../components/HeroBanner/HeroBilling";
import FooterBilling from "../components/Layout/Footer/FooterBilling";
import BillingCta from "../components/Cta/BillingCta";
import PriceThree from "../components/PricePack/PriceThree";
import TestimonialBilling from "../components/Testimonial/TestimonialBilling";
import ClientBilling from "../components/Clients/ClientBilling";
import HowItWorks from "../components/Workflow/HowItWorks";
import AutomateBilling from "../components/Features/AutomateBilling";
import BillingModel from "../components/Features/BillingModel";

export default function HomeFive() {
  return (
    <div>
      <HeaderOne />
      <HeroBilling />
      <ClientBilling />
      <HowItWorks />
      <AutomateBilling />
      <BillingModel />
      <TestimonialBilling />
      <PriceThree />
      <BillingCta />
      <FooterBilling />
    </div>
  );
}
