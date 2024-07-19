import React from "react";
import ElementsLayout from "../components/Layout/ElementsLayout";
import ContactOneHero from "../components/Contacts/ContactOneHero";
import ContactWidgets from "../components/Contacts/ContactWidgets";
import ContactMap from "../components/Contacts/ContactMap";

export default function ContactOne() {
  return (
    <ElementsLayout>
      <ContactOneHero />
      <ContactWidgets />
      {/* Todo: Map Active */}
      <ContactMap />
    </ElementsLayout>
  );
}
