import React from "react";
import ElementsLayout from "../../components/Layout/ElementsLayout";
import ElementsBreadcrumb from "../../components/Layout/ElementsBreadcrumb";
import FaqOne from "../../components/Faqs/FaqOne";
import FaqTwo from "../../components/Faqs/FaqTwo";
import FaqTab from "../../components/Faqs/FaqTab";
import FaqHRM from "../../components/Faqs/FaqHRM";
import FaqPos from "../../components/Faqs/FaqPos";

export default function Accordions() {
  return (
    <ElementsLayout>
      <ElementsBreadcrumb title="Our Accordions" />
      <FaqHRM />
      <FaqTwo />
      <FaqOne />
      <FaqTab />
      <FaqPos />
    </ElementsLayout>
  );
}
