import React from "react";
import FooterThree from "../components/Layout/Footer/FooterThree";
import HeroBannerThree from "../components/HeroBanner/HeroBannerThree";
import HeaderTwo from "../components/Layout/Header/HeaderTwo";
import ClientTwo from "../components/Clients/ClientTwo";
import PortFolioWithFilter from "../components/Portfolios/PortFolioWithFilter";
import ClientThree from "../components/Clients/ClientThree";

export default function HomeThree() {
  return (
    <div>
      <HeaderTwo />
      <HeroBannerThree />
      <ClientTwo />
      <PortFolioWithFilter />
      <ClientThree />
      <FooterThree />
    </div>
  );
}
