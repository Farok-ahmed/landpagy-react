import React from "react";
import ElementsLayout from "../../components/Layout/ElementsLayout";
import ElementsBreadcrumb from "../../components/Layout/ElementsBreadcrumb";
import WorkFlow from "../../components/Workflow/WorkFlow";
import PortFolioWithFilter from "../../components/Portfolios/PortFolioWithFilter";
import DealTab from "../../components/TabSection/DealTab";
import CloudTestimonial from "../../components/Testimonial/CloudTestimonial";
import ProtoFeatureTab from "../../components/TabSection/ProtoFeatureTab";

export default function Tabs() {
  return (
    <ElementsLayout>
      <ElementsBreadcrumb title="Our Tabs" />
      <WorkFlow />
      <PortFolioWithFilter />
      <DealTab />
      <CloudTestimonial />
      <ProtoFeatureTab />
    </ElementsLayout>
  );
}
