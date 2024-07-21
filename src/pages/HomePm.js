import ClientOne from "../components/Clients/ClientOne";
import FeatureOne from "../components/Features/FeatureOne";
import TestimonialOne from "../components/Testimonial/TestimonialOne";
import HeroBannerOne from "../components/HeroBanner/HeroBannerOne";
import FooterOne from "../components/Layout/Footer/FooterOne";
import HeaderOne from "../components/Layout/Header/HeaderOne";
import WhyChooseOne from "../components/WhyChoose/WhyChooseOne";
import FeatureTwo from "../components/Features/FeatureTwo";
import WorkFlow from "../components/Workflow/WorkFlow";
import FeatureThree from "../components/Features/FeatureThree";
import WorkFlowTwo from "../components/Workflow/WorkFlowTwo";
import IntegrationOne from "../components/Integrations/IntegrationOne";
import TestimonialSlideOne from "../components/Testimonial/TestimonialSlideOne";
import FaqOne from "../components/Faqs/FaqOne";
import NewsLetter from "../components/NewsLetter/NewsLetter";

export default function HomePm() {
  return (
    <div>
      <HeaderOne />
      <HeroBannerOne />
      <ClientOne />
      <FeatureOne />
      <WhyChooseOne />
      <FeatureTwo />
      <TestimonialOne />
      <WorkFlow />
      <FeatureThree />
      <WorkFlowTwo />
      <IntegrationOne />
      {/* Todo: Swiper Active */}
      <TestimonialSlideOne />
      <FaqOne />
      <NewsLetter />
      <FooterOne />
    </div>
  );
}
