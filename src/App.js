import React from "react";
import { Route, Routes } from "react-router-dom";

import routes from "./routes";

export default function App() {
  return (
    <>
      <Routes>
        {routes.map(({ path, element }, index) => (
          <Route key={index} path={path} element={element} />
        ))}
      </Routes>
    </>
  );
}
