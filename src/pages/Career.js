import React from "react";
import FooterOne from "../components/Layout/Footer/FooterOne";
import CareerHero from "../components/Career/CareerHero";
import CareerHeader from "../components/Layout/Header/CareerHeader";
import CareerFeature from "../components/Career/CareerFeature";
import FeatureJobs from "../components/Career/FeatureJobs";
import RecruitmentProcess from "../components/Career/RecruitmentProcess";
import OpenPosition from "../components/Career/OpenPosition";

export default function Career() {
  return (
    <div>
      <CareerHeader />
      <CareerHero />
      <CareerFeature />
      <FeatureJobs />
      <RecruitmentProcess />
      <OpenPosition />
      <FooterOne />
    </div>
  );
}
