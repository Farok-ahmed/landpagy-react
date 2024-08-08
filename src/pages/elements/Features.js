import React from "react";
import ElementsLayout from "../../components/Layout/ElementsLayout";
import FeatureHero from "../../components/HeroBanner/FeatureHero";
import NewsLetter from "../../components/NewsLetter/NewsLetter";
import MainFeatureOne from "../../components/Features/MainFeatureOne";
import MainFeatureTwo from "../../components/Features/MainFeatureTwo";
import MainFeatureThree from "../../components/Features/MainFeatureThree";

export default function Features() {
  return (
    <ElementsLayout>
      <FeatureHero />
      <MainFeatureOne />
      <MainFeatureTwo />
      <MainFeatureThree />
      <NewsLetter />
    </ElementsLayout>
  );
}
