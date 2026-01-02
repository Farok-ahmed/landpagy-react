import { Link } from "react-router-dom";
import React from "react";

export default function PostTags() {
  return (
    <div className="tag-widget mb-50">
      <ul className="list-unstyled tag-list">
        <li>
          <p>Tags :</p>
        </li>
        <li>
          <Link to="/">WordPress</Link>
        </li>
        <li>
          <Link to="/">web design</Link>
        </li>
        <li>
          <Link to="/">software</Link>
        </li>
      </ul>
    </div>
  );
}
