import React from "react";
import ElementsLayout from "../../components/Layout/ElementsLayout";
import ElementsBreadcrumb from "../../components/Layout/ElementsBreadcrumb";
import IntuitLeaders from "../../components/About/IntuitLeaders";
import AboutTeam from "../../components/About/AboutTeam";

export default function Team() {
  return (
    <ElementsLayout>
      <ElementsBreadcrumb title="Our Team" />
      <IntuitLeaders />
      <AboutTeam />
    </ElementsLayout>
  );
}
