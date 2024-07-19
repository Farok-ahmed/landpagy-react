import React from "react";
import AppLandingHero from "../components/HeroBanner/AppLandingHero";
import HeaderOne from "../components/Layout/Header/HeaderOne";
import FooterApp from "../components/Layout/Footer/FooterApp";
import AppClient from "../components/Clients/AppClient";
import AppDownloadTwo from "../components/Cta/AppDownloadTwo";
import BlogSlider from "../components/Blog/BlogSlider";
import AppCounter from "../components/Counter/AppCounter";
import AppTestimonial from "../components/Testimonial/AppTestimonial";
import AppPrice from "../components/PricePack/AppPrice";
import AppHowItWorks from "../components/Workflow/AppHowItWorks";
import AppVideo from "../components/Videos/AppVideo";
import AppFeature from "../components/Features/AppFeature";

export default function HomeMobileApp() {
  return (
    <div>
      <HeaderOne />
      <AppLandingHero />
      <AppFeature />
      {/* Todo: Active Video */}
      <AppVideo />
      <AppHowItWorks />
      <AppPrice />
      <AppTestimonial />
      {/* Todo: Active Counter */}
      <AppCounter />
      <BlogSlider />
      <AppDownloadTwo />
      <AppClient />
      <FooterApp />
    </div>
  );
}
