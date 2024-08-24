import React from "react";

export default function BlogBreadcrumb() {
  return (
    <section className="blog-banner-area">
      <div className="banner-shapes">
        <div className="shape">
          <img
            src="/images/blog/banner-shape1.svg"
            alt=""
            data-parallax='{"x":-500, "y": 500, "rotateY":0}'
          />
        </div>
        <div className="shape">
          <img
            src="/images/blog/banner-shape2.svg"
            alt=""
            data-parallax='{"x":500, "y": -500, "rotateY":0}'
          />
        </div>
        <div className="shape">
          <img
            src="/images/blog/banner-shape3.svg"
            alt=""
            data-parallax='{"x":-500, "y": 500, "rotateY":0}'
          />
        </div>
      </div>
      <div className="container">
        <div className="row">
          <div className="col-lg-8 offset-lg-2">
            <h1 className="banner-title">Blog</h1>

            <form className="form-group">
              <input type="search" placeholder="Search for topic..." />
              <button type="submit" className="btn btn-red">
                Search
              </button>

              <div className="search-tags mt-20">
                <span className="tags-label">Popular Categories:</span>
                <ul className="list-unstyled">
                  <li>
                    <a href="/">Development Tips</a>
                  </li>
                  <li>
                    <a href="/">Product Update</a>
                  </li>
                  <li>
                    <a href="/">Case Study</a>
                  </li>
                </ul>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
