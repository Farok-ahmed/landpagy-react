import React from "react";
import { Route, Routes } from "react-router-dom";
// Home
import HomePm from "./pages/HomePm";
import HomeSc from "./pages/HomeSc";
import HomeScTwo from "./pages/HomeScTwo";
import HomePayment from "./pages/HomePayment";
import HomeBilling from "./pages/HomeBilling";
import HomeMobileApp from "./pages/HomeMobileApp";
import HomeHRM from "./pages/HomeHRM";
import HomePos from "./pages/HomePos";
import HomePrototype from "./pages/HomePrototype";
import HomeCloud from "./pages/HomeCloud";
import HomeHelpCenter from "./pages/HomeHelpCenter";
// Others
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import ContactOne from "./pages/ContactOne";
import ContactTwo from "./pages/ContactTwo";
import Jobs from "./pages/Jobs";
import Career from "./pages/Career";
import Blog from "./pages/Blog";
import BlogDetails from "./pages/BlogDetails";
import BlogGrid from "./pages/BlogGrid";
import AboutOne from "./pages/AboutOne";
import AboutTwo from "./pages/AboutTwo";
import NotFound from "./pages/NotFound";
import ComingSoonOne from "./pages/coming-soon/ComingSoonOne";
import ComingSoonTwo from "./pages/coming-soon/ComingSoonTwo";
import ComingSoonThree from "./pages/coming-soon/ComingSoonThree";
import ComingSoonFour from "./pages/coming-soon/ComingSoonFour";
import JobDetails from "./pages/JobDetails";
import Product from "./pages/Product";
import Services from "./pages/Services";
// Elements
import Accordions from "./pages/elements/Accordions";
import Team from "./pages/elements/Team";
import Integrations from "./pages/elements/Integrations";
import Clients from "./pages/elements/Clients";
import Testimonials from "./pages/elements/Testimonials";
import Videos from "./pages/elements/Videos";
import ContactForms from "./pages/elements/ContactForms";
import Process from "./pages/elements/Process";
import PricingTableOne from "./pages/elements/PricingTableOne";
import PricingTableTwo from "./pages/elements/PricingTableTwo";
import Subscribe from "./pages/elements/Subscribe";
import Tabs from "./pages/elements/Tabs";
import TimelineStories from "./pages/elements/TimelineStories";
import GetApp from "./pages/elements/GetApp";
import GoogleMaps from "./pages/elements/GoogleMaps";
import FunFacts from "./pages/elements/FunFacts";
import Faqs from "./pages/elements/Faqs";
import Features from "./pages/elements/Features";

export default function App() {
  return (
    <>
      <Routes>
        {/* Home Pages */}
        <Route path="/" element={<HomePm />} />
        <Route path="/home-sc" element={<HomeSc />} />
        <Route path="/home-sc-two" element={<HomeScTwo />} />
        <Route path="/home-payment" element={<HomePayment />} />
        <Route path="/home-billing" element={<HomeBilling />} />
        <Route path="/home-cloud" element={<HomeCloud />} />
        <Route path="/home-app" element={<HomeMobileApp />} />
        <Route path="/home-hrm" element={<HomeHRM />} />
        <Route path="/home-pos" element={<HomePos />} />
        <Route path="/home-prototype" element={<HomePrototype />} />
        <Route path="/home-help-center" element={<HomeHelpCenter />} />

        {/* About Pages */}
        <Route path="/about-one" element={<AboutOne />} />
        <Route path="/about-two" element={<AboutTwo />} />

        {/* Contact Pages */}
        <Route path="/contact-one" element={<ContactOne />} />
        <Route path="/contact-two" element={<ContactTwo />} />

        {/* Coming Soon */}
        <Route path="/coming-soon-one" element={<ComingSoonOne />} />
        <Route path="/coming-soon-two" element={<ComingSoonTwo />} />
        <Route path="/coming-soon-three" element={<ComingSoonThree />} />
        <Route path="/coming-soon-four" element={<ComingSoonFour />} />

        {/* Others */}
        <Route path="/product" element={<Product />} />
        <Route path="/services" element={<Services />} />

        {/* Elements Pages */}
        <Route path="/accordions" element={<Accordions />} />
        <Route path="/team" element={<Team />} />
        <Route path="/integrations" element={<Integrations />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/contact-forms" element={<ContactForms />} />
        <Route path="/process" element={<Process />} />
        <Route path="/pricing-table-one" element={<PricingTableOne />} />
        <Route path="/pricing-table-two" element={<PricingTableTwo />} />
        <Route path="/subscribe" element={<Subscribe />} />
        <Route path="/tabs" element={<Tabs />} />
        <Route path="/timeline-stories" element={<TimelineStories />} />
        <Route path="/get-app" element={<GetApp />} />
        <Route path="/google-maps" element={<GoogleMaps />} />
        <Route path="/fun-facts" element={<FunFacts />} />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/features" element={<Features />} />

        {/* Blog Pages */}
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog-details" element={<BlogDetails />} />
        <Route path="/blog-grid" element={<BlogGrid />} />

        {/* Jobs & Career */}
        <Route path="/career" element={<Career />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/job-details" element={<JobDetails />} />

        {/* SignUp/SignIn */}
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp />} />

        {/* Notfound */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
