import React from "react";
import HeroPrototype from "../components/HeroBanner/HeroPrototype";
import HeaderPrototype from "../components/Layout/Header/HeaderPrototype";
import FooterPrototype from "../components/Layout/Footer/FooterPrototype";
import ProtoFeatureTab from "../components/TabSection/ProtoFeatureTab";
import ProtoCta from "../components/Cta/ProtoCta";
import ProtoFeature from "../components/Features/ProtoFeature";
import ProtoFeatureTwo from "../components/Features/ProtoFeatureTwo";
import ProtoIntegration from "../components/Integrations/ProtoIntegration";
import ProtoClient from "../components/Clients/ProtoClient";
import PosTestimonial from "../components/Testimonial/PosTestimonial";
import FaqProto from "../components/Faqs/FaqProto";

export default function HomePrototype() {
  return (
    <div>
      <HeaderPrototype />
      <HeroPrototype />
      <ProtoFeatureTab />
      <ProtoFeature />
      <ProtoFeatureTwo />
      <ProtoIntegration />
      <FaqProto />
      <PosTestimonial />
      <ProtoClient />
      <ProtoCta />
      <FooterPrototype />
    </div>
  );
}
