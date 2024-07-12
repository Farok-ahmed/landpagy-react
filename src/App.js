import React from "react";
import { Route, Routes } from "react-router-dom";
import HomeOne from "./pages/HomeOne";
import HomeTwo from "./pages/HomeTwo";
import HomeThree from "./pages/HomeThree";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import HomeFour from "./pages/HomeFour";
import HomeFive from "./pages/HomeFive";
import HomeSix from "./pages/HomeSix";
import HomeSeven from "./pages/HomeSeven";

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
import HomeHRM from "./pages/HomeHRM";
import HomePos from "./pages/HomePos";
import HomePrototype from "./pages/HomePrototype";
import HomeHelpCenter from "./pages/HomeHelpCenter";
import ComingSoonOne from "./pages/coming-soon/ComingSoonOne";
import ComingSoonTwo from "./pages/coming-soon/ComingSoonTwo";
import ComingSoonThree from "./pages/coming-soon/ComingSoonThree";
import ComingSoonFour from "./pages/coming-soon/ComingSoonFour";
import JobDetails from "./pages/JobDetails";
import Product from "./pages/Product";
import Services from "./pages/Services";

export default function App() {
  return (
    <>
      <Routes>
        {/* Home Pages */}
        <Route path="/" element={<HomeOne />} />
        <Route path="/home-two" element={<HomeTwo />} />
        <Route path="/home-three" element={<HomeThree />} />
        <Route path="/home-four" element={<HomeFour />} />
        <Route path="/home-five" element={<HomeFive />} />
        <Route path="/home-six" element={<HomeSix />} />
        <Route path="/home-seven" element={<HomeSeven />} />
        <Route path="/home-hrm" element={<HomeHRM />} />
        <Route path="/home-pos" element={<HomePos />} />
        <Route path="/home-prototype" element={<HomePrototype />} />
        <Route path="/home-help-center" element={<HomeHelpCenter />} />

        {/* About Pages */}
        <Route path="/about-one" element={<AboutOne />} />
        <Route path="/about-two" element={<AboutTwo />} />

        {/* Blog Pages */}
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog-details" element={<BlogDetails />} />
        <Route path="/blog-grid" element={<BlogGrid />} />

        {/* Contact Pages */}
        <Route path="/contact-one" element={<ContactOne />} />
        <Route path="/contact-two" element={<ContactTwo />} />

        {/* Jobs & Career */}
        <Route path="/career" element={<Career />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/job-details" element={<JobDetails />} />

        {/* SignUp/SignIn */}
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp />} />

        {/* Coming Soon */}
        <Route path="/coming-soon-one" element={<ComingSoonOne />} />
        <Route path="/coming-soon-two" element={<ComingSoonTwo />} />
        <Route path="/coming-soon-three" element={<ComingSoonThree />} />
        <Route path="/coming-soon-four" element={<ComingSoonFour />} />

        {/* Others */}
        <Route path="/product" element={<Product />} />
        <Route path="/services" element={<Services />} />

        {/* Notfound */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
