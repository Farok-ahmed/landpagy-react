import React from "react";
import ElementsLayout from "../components/Layout/ElementsLayout";
import AboutTwoHero from "../components/About/AboutTwoHero";
import AboutHistory from "../components/About/AboutHistory";
import AwardArea from "../components/About/AwardArea";
import StatisticsGrid from "../components/About/StatisticsGrid";
import IntuitLeaders from "../components/About/IntuitLeaders";
import OurCulture from "../components/About/OurCulture";
import AboutCta from "../components/Cta/AboutCta";

export default function AboutTwo() {
  return (
    <ElementsLayout>
      <AboutTwoHero />
      {/* Todo: History Slider Progress bar */}
      <AboutHistory />
      <AwardArea />
      <StatisticsGrid />
      <IntuitLeaders />
      <OurCulture />
      <AboutCta />
    </ElementsLayout>
  );
}
