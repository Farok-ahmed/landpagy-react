import React from "react";
import ElementsLayout from "../../components/Layout/ElementsLayout";
import ElementsBreadcrumb from "../../components/Layout/ElementsBreadcrumb";
import OfficeAddress from "../../components/Contacts/OfficeAddress";
import ContactMap from "../../components/Contacts/ContactMap";

export default function GoogleMaps() {
  return (
    <ElementsLayout>
      <ElementsBreadcrumb title="Google Maps" />
      <ContactMap />
      <OfficeAddress />
    </ElementsLayout>
  );
}
