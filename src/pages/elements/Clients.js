import React from "react";
import ElementsBreadcrumb from "../../components/Layout/ElementsBreadcrumb";
import ElementsLayout from "../../components/Layout/ElementsLayout";
import AboutPayment from "../../components/About/AboutPayment";
import AboutVideo from "../../components/Videos/AboutVideo";
import ClientThree from "../../components/Clients/ClientThree";
import ClientTwo from "../../components/Clients/ClientTwo";
import ClientOne from "../../components/Clients/ClientOne";

export default function Clients() {
  return (
    <ElementsLayout>
      <ElementsBreadcrumb title="Our Clients" />
      <AboutPayment />
      <ClientOne />
      <AboutVideo />
      <ClientTwo />
      <ClientThree />
    </ElementsLayout>
  );
}
