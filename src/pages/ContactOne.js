import React from "react";
import ContactOneHero from "../components/Contacts/ContactOneHero";
import ContactWidgets from "../components/Contacts/ContactWidgets";
import ContactMap from "../components/Contacts/ContactMap";
import FooterOne from "../components/Layout/Footer/FooterOne";
import HeaderOne from "../components/Layout/Header/HeaderOne";

export default function ContactOne() {
  return (
    <>
      <HeaderOne />
      <ContactOneHero />
      <ContactWidgets />
      <ContactMap />
      <FooterOne />
    </>
  );
}
