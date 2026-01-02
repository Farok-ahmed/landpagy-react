import { Link } from "react-router-dom";
import React from "react";

export default function CategoryWidget() {
  return (
    <div className="categorie-widget mb-50">
      <h4 className="widget-title">Categories</h4>
      <ul className="list-unstyled categorie-list">
        <li>
          <Link to="/">
            Development Tips <span>(10)</span>
          </Link>
        </li>
        <li>
          <Link to="/">
            Product Update <span>(9)</span>
          </Link>
        </li>
        <li>
          <Link to="/">
            Case Study <span>(12)</span>
          </Link>
        </li>
        <li>
          <Link to="/">
            Creative <span>(07)</span>
          </Link>
        </li>
        <li>
          <Link to="/">
            Inspiration <span>(06)</span>
          </Link>
        </li>
        <li>
          <Link to="/">
            Landpagy <span>(11)</span>
          </Link>
        </li>
        <li>
          <Link to="/">
            Lifestyle <span>(05)</span>
          </Link>
        </li>
      </ul>
    </div>
  );
}
