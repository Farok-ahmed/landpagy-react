import { Link } from "react-router-dom";
import React from "react";

export default function InstagramWidget() {
  return (
    <div className="instagram-widget">
      <h4 className="widget-title">Instragram</h4>
      <div className="instagram-items">
        <Link to="/" className="instagram-item">
          <img src="/images/blog/insta1.png" alt="" />
        </Link>
        <Link to="/" className="instagram-item">
          <img src="/images/blog/insta2.png" alt="" />
        </Link>
        <Link to="/" className="instagram-item">
          <img src="/images/blog/insta3.png" alt="" />
        </Link>
        <Link to="/" className="instagram-item">
          <img src="/images/blog/insta4.png" alt="" />
        </Link>
        <Link to="/" className="instagram-item">
          <img src="/images/blog/insta5.png" alt="" />
        </Link>
        <Link to="/" className="instagram-item">
          <img src="/images/blog/insta6.png" alt="" />
        </Link>
      </div>
    </div>
  );
}
