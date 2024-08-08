import React from "react";
import ElementsLayout from "../../components/Layout/ElementsLayout";
import ElementsBreadcrumb from "../../components/Layout/ElementsBreadcrumb";
import ProcessSteps from "../../components/ProcessComponents/ProcessSteps";
import HiringProcess from "../../components/ProcessComponents/HiringProcess";
import VerticalProcess from "../../components/ProcessComponents/VerticalProcess";
import BusinessSteps from "../../components/ProcessComponents/BusinessSteps";
import DeveloperSteps from "../../components/ProcessComponents/DeveloperSteps";

export default function Process() {
  return (
    <ElementsLayout>
      <ElementsBreadcrumb title="Take Control Of Your Business Precess" />
      {/* Todo Add Counter */}
      <ProcessSteps />
      <HiringProcess />
      <VerticalProcess />
      <BusinessSteps />
      <DeveloperSteps />
    </ElementsLayout>
  );
}
