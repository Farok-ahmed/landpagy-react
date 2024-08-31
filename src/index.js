import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { BrowserRouter } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import { ParallaxProvider } from "react-scroll-parallax";

// Styles must use direct files imports
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Bootstrap Bundle JS
import "bootstrap/dist/js/bootstrap.bundle.min";
// All CSS
import "./assets/css/scale.css";
import "./assets/css/fontawesome.min.css";
import "./assets/css/elegant-icons.min.css";
import "./assets/css/bootstrap.min.css";
import "glightbox/dist/css/glightbox.min.css";
import "./assets/css/animate.min.css";
import "./assets/scss/style.scss";
import "./assets/css/responsive.css";
import "glightbox/dist/css/glightbox.min.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <ParallaxProvider>
        <Layout>
          <App />
        </Layout>
      </ParallaxProvider>
    </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
