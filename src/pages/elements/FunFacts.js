import React from "react";
import ElementsLayout from "../../components/Layout/ElementsLayout";
import ElementsBreadcrumb from "../../components/Layout/ElementsBreadcrumb";
import AwardArea from "../../components/About/AwardArea";

export default function FunFacts() {
  return (
    <ElementsLayout>
      <ElementsBreadcrumb title="Our Fun Facts" />
      <AwardArea />
    </ElementsLayout>
  );
}
