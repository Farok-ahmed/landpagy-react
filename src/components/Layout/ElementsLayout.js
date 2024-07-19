import React from "react";
import HeaderOne from "./Header/HeaderOne";
import FooterOne from "./Footer/FooterOne";

export default function ElementsLayout({ children }) {
  return (
    <>
      <HeaderOne />
      {children}
      <FooterOne />
    </>
  );
}
