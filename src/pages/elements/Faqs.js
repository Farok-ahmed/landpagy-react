import React from "react";
import ElementsLayout from "../../components/Layout/ElementsLayout";
import ElementsBreadcrumb from "../../components/Layout/ElementsBreadcrumb";

export default function Faqs() {
  return (
    <ElementsLayout>
      <ElementsBreadcrumb
        wider={true}
        title="Frequently Asked Question"
        description="You can also browse the topics below to find what you are looking for"
      />
    </ElementsLayout>
  );
}
