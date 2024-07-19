import React from "react";
import ElementsLayout from "../components/Layout/ElementsLayout";
import ContactTwoHero from "../components/Contacts/ContactTwoHero";
import ContactTwoFormTab from "../components/Contacts/ContactTwoFormTab";
import OfficeAddress from "../components/Contacts/OfficeAddress";
import SocialLinks from "../components/Contacts/SocialLinks";

export default function ContactTwo() {
  return (
    <ElementsLayout>
      <ContactTwoHero />
      <ContactTwoFormTab />
      <OfficeAddress />
      <SocialLinks />
    </ElementsLayout>
  );
}
