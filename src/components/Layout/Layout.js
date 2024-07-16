import React, { useEffect, useState } from "react";
import { landpagyUtils } from "../../utils";

export default function Layout({ children }) {
  const [isVisible, setIsVisible] = useState(false);

  // Function to handle scroll to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Toggle the visibility of the scroll-to-top button based on scroll position
  const toggleVisibility = () => {
    if (window.scrollY > 100) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);

    // Cleanup function to remove event listener
    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  useEffect(() => {
    landpagyUtils.animaiton();
  }, []);
  return (
    <div className="position-relative">
      {children}
      {isVisible && (
        <a href="#" className="scrollToTop" onClick={scrollToTop}>
          <img src="/images/scroll.svg" alt="Scroll to Top" />
        </a>
      )}
    </div>
  );
}
