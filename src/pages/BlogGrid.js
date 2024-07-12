import React from "react";
import BlogBreadcrumb from "../components/Blog/BlogBreadcrumb";
import HeaderOne from "../components/Layout/Header/HeaderOne";
import FooterOne from "../components/Layout/Footer/FooterOne";
import FullWidthPost from "../components/BlogGrid/FullWidthPost";
import CategoryGrid from "../components/BlogGrid/CategoryGrid";
import ThreePostColumn from "../components/BlogGrid/ThreePostColumn";

export default function BlogGrid() {
  return (
    <div>
      <HeaderOne />
      <BlogBreadcrumb />
      <FullWidthPost />
      <CategoryGrid />
      <ThreePostColumn />
      <FooterOne />
    </div>
  );
}
