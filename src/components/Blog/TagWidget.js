import { Link } from "react-router-dom";
import React from "react";

export default function TagWidget() {
  return (
    <div className="tag-widget mb-45">
      <h4 className="widget-title">Tags</h4>
      <ul className="list-unstyled tag-list">
        <li>
          <Link to="/">WordPress</Link>
        </li>
        <li>
          <Link to="/">web design</Link>
        </li>
        <li>
          <Link to="/">ui/ux</Link>
        </li>
        <li>
          <Link to="/">saas</Link>
        </li>
        <li>
          <Link to="/">software</Link>
        </li>
        <li>
          <Link to="/">creative</Link>
        </li>
        <li>
          <Link to="/">product</Link>
        </li>
        <li>
          <Link to="/">development</Link>
        </li>
        <li>
          <Link to="/">design</Link>
        </li>
        <li>
          <Link to="/">sequrity</Link>
        </li>
        <li>
          <Link to="/">agency</Link>
        </li>
      </ul>
    </div>
  );
}
