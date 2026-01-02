import WOW from "wowjs";

export const landpagyUtils = {
  animation() {
    if (typeof window !== "undefined") {
      window.WOW = require("wowjs");
    }
    new WOW.WOW({
      live: false,
    }).init();
  },
};
