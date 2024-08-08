import React from "react";

import HeaderOne from "../../components/Layout/Header/HeaderOne";
import FooterOne from "../../components/Layout/Footer/FooterOne";
import ContactOneHero from "../../components/Contacts/ContactOneHero";
import ContactWidgets from "../../components/Contacts/ContactWidgets";
import ContactMap from "../../components/Contacts/ContactMap";

export default function ContactForms() {
  return (
    <div>
      <HeaderOne />
      <ContactOneHero />
      <ContactWidgets />
      <ContactMap />
      <FooterOne />
    </div>
  );
}
