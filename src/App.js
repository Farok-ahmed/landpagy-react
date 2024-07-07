import React from "react";
import { Route, Routes } from "react-router-dom";
import HomeOne from "./pages/HomeOne";
import HomeTwo from "./pages/HomeTwo";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomeOne />} />
        <Route path="/home-two" element={<HomeTwo />} />
      </Routes>
    </>
  );
}
