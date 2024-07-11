import React from "react";
import HeroPrototype from "../components/HeroBanner/HeroPrototype";
import HeaderPrototype from "../components/Layout/Header/HeaderPrototype";
import FooterPrototype from "../components/Layout/Footer/FooterPrototype";
import ProtoFeatureTab from "../components/TabSection/ProtoFeatureTab";

export default function HomePrototype() {
  return (
    <div>
      <HeaderPrototype />
      <HeroPrototype />
      <ProtoFeatureTab />
      <FooterPrototype />
    </div>
  );
}
