import React from "react";
import ElementsLayout from "../../components/Layout/ElementsLayout";
import ElementsBreadcrumb from "../../components/Layout/ElementsBreadcrumb";
import IntegrationOne from "../../components/Integrations/IntegrationOne";
import IntegrationTwo from "../../components/Integrations/IntegrationTwo";
import IntegrationHRM from "../../components/Integrations/IntegrationHRM";
import ProtoIntegration from "../../components/Integrations/ProtoIntegration";
import CloudIntegration from "../../components/Integrations/CloudIntegration";

export default function Integrations() {
  return (
    <ElementsLayout>
      <ElementsBreadcrumb title="Our Integrations" />
      <CloudIntegration />
      <IntegrationOne />
      <IntegrationTwo />
      <IntegrationHRM />
      <ProtoIntegration />
    </ElementsLayout>
  );
}
