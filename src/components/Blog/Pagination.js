import { Link } from "react-router-dom";
import React from "react";

export default function Pagination() {
  return (
    <nav aria-label="...">
      <ul className="pagination">
        <li className="page-item active" aria-current="page">
          <span className="page-link">1</span>
        </li>
        <li className="page-item">
          <Link className="page-link" to="/">
            2
          </Link>
        </li>
        <li className="page-item">
          <Link className="page-link" to="/">
            3
          </Link>
        </li>
        <li className="page-item">
          <Link className="page-link" to="/">
            <i className="fas fa-chevron-right"></i>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
