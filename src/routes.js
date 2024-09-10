// src/routes.js
import React from "react";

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

const routes = [
  // Home Pages
  { path: "/", element: <HomePm /> },
  { path: "/home-sc", element: <HomeSc /> },
  { path: "/home-sc-two", element: <HomeScTwo /> },
  { path: "/home-payment", element: <HomePayment /> },
  { path: "/home-billing", element: <HomeBilling /> },
  { path: "/home-cloud", element: <HomeCloud /> },
  { path: "/home-app", element: <HomeMobileApp /> },
  { path: "/home-hrm", element: <HomeHRM /> },
  { path: "/home-pos", element: <HomePos /> },
  { path: "/home-prototype", element: <HomePrototype /> },
  { path: "/home-help-center", element: <HomeHelpCenter /> },

  // Other Pages
  { path: "/about-one", element: <AboutOne /> },
  { path: "/about-two", element: <AboutTwo /> },
  { path: "/contact-one", element: <ContactOne /> },
  { path: "/contact-two", element: <ContactTwo /> },
  { path: "/product", element: <Product /> },
  { path: "/services", element: <Services /> },
  { path: "/career", element: <Career /> },
  { path: "/jobs", element: <Jobs /> },
  { path: "/job-details", element: <JobDetails /> },
  { path: "/blog", element: <Blog /> },
  { path: "/blog-details", element: <BlogDetails /> },
  { path: "/blog-grid", element: <BlogGrid /> },
  { path: "/sign-in", element: <SignIn /> },
  { path: "/sign-up", element: <SignUp /> },
  { path: "*", element: <NotFound /> },

  // Coming Soon Pages
  { path: "/coming-soon-one", element: <ComingSoonOne /> },
  { path: "/coming-soon-two", element: <ComingSoonTwo /> },
  { path: "/coming-soon-three", element: <ComingSoonThree /> },
  { path: "/coming-soon-four", element: <ComingSoonFour /> },

  // Elements Pages
  { path: "/accordions", element: <Accordions /> },
  { path: "/team", element: <Team /> },
  { path: "/integrations", element: <Integrations /> },
  { path: "/clients", element: <Clients /> },
  { path: "/testimonials", element: <Testimonials /> },
  { path: "/videos", element: <Videos /> },
  { path: "/contact-forms", element: <ContactForms /> },
  { path: "/process", element: <Process /> },
  { path: "/pricing-table-one", element: <PricingTableOne /> },
  { path: "/pricing-table-two", element: <PricingTableTwo /> },
  { path: "/subscribe", element: <Subscribe /> },
  { path: "/tabs", element: <Tabs /> },
  { path: "/timeline-stories", element: <TimelineStories /> },
  { path: "/get-app", element: <GetApp /> },
  { path: "/google-maps", element: <GoogleMaps /> },
  { path: "/fun-facts", element: <FunFacts /> },
  { path: "/faqs", element: <Faqs /> },
  { path: "/features", element: <Features /> },
];

export default routes;
