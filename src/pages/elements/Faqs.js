import React from "react";
import ElementsLayout from "../../components/Layout/ElementsLayout";
import ElementsBreadcrumb from "../../components/Layout/ElementsBreadcrumb";
import FaqsMain from "../../components/Faqs/FaqsMain";
import FaqsSecondary from "../../components/Faqs/FaqsSecondary";

export default function Faqs() {
  return (
    <ElementsLayout>
      <ElementsBreadcrumb
        wider={true}
        title="Frequently Asked Question"
        description="You can also browse the topics below to find what you are looking for"
      />
      <FaqsMain />
      <FaqsSecondary />
    </ElementsLayout>
  );
}
