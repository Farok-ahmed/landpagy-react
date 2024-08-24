import React, { useEffect } from "react";
import HeaderOne from "../components/Layout/Header/HeaderOne";
import HeroCloud from "../components/HeroBanner/HeroCloud";
import CloudService from "../components/Service/CloudService";
import CloudFeature from "../components/Features/CloudFeature";
import CloudPrice from "../components/PricePack/CloudPrice";
import CloudTestimonial from "../components/Testimonial/CloudTestimonial";
import CloudIntegration from "../components/Integrations/CloudIntegration";
import CloudFooter from "../components/Layout/Footer/CloudFooter";
import CloudCounter from "../components/Counter/CloudCounter";
import CloudCtaTwo from "../components/Cta/CloudCtaTwo";

export default function HomeCloud() {
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY + window.innerHeight;
      const animatables = document.querySelectorAll(".animatable");

      if (animatables.length === 0) {
        window.removeEventListener("scroll", handleScroll);
      }

      animatables.forEach((animatable) => {
        if (
          animatable.getBoundingClientRect().top +
            animatable.clientHeight -
            20 <
          offset
        ) {
          animatable.classList.remove("animatable");
          animatable.classList.add("animatedes");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Trigger the animation check on mount

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <div>
      <HeaderOne />
      <HeroCloud />
      <CloudService />
      <CloudFeature />
      <CloudPrice />
      <CloudTestimonial />
      <CloudIntegration />
      <CloudCtaTwo />
      <CloudCounter />
      <CloudFooter />
    </div>
  );
}
