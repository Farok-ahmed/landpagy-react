import React from "react";
import { Link } from "react-router-dom";

export default function CategoryGrid() {
  return (
    <section className="doc_blog_grid_area">
      <div className="blog_grid_inner bg_color">
        <div className="container blog-grid-container">
          <ul className="nav blog_tab">
            <li className="nav-item">
              <a className="nav-link active" href="#">
                Updates
              </a>
            </li>
            <li className="nav-item cat-woocommerce">
              <a className="nav-link" href="#">
                WooCommerce
              </a>
            </li>
            <li className="nav-item cat-startups">
              <a className="nav-link" href="#">
                Startups
              </a>
            </li>
            <li className="nav-item cat-laravel">
              <a className="nav-link" href="#">
                Laravel
              </a>
            </li>
            <li className="nav-item cat-wordpress">
              <a className="nav-link" href="#">
                WordPress
              </a>
            </li>
            <li className="nav-item cat-megento">
              <a className="nav-link" href="#">
                Megento
              </a>
            </li>
            <li className="nav-item cat-startups">
              <a className="nav-link" href="#">
                Startups
              </a>
            </li>
            <li className="nav-item cat-Docy">
              <a className="nav-link" href="#">
                Docy
              </a>
            </li>
            <li className="nav-item cat-others">
              <a className="nav-link" href="#">
                Others
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container blog-grid-container">
        <div className="row blog_grid_tab">
          <div className="col-lg-4 col-sm-6">
            <div className="blog_grid_post shadow-sm wow fadeInUp">
              <img src="/images/blog_grid/blog_grid_post1.jpg" alt="" />
              <div className="grid_post_content">
                <div className="post_tag">
                  <a href="#">18 Min Read</a>
                  <a className="c_blue" href="#">
                    WordPress
                  </a>
                </div>
                <Link to="/blog-details">
                  <h4 className="b_title">
                    Is Your Store Safe From Magento Killer?
                  </h4>
                </Link>
                <p>
                  The pressure to keep our skills sharp is constant. Mastering
                  new skills may...
                </p>
                <div className="media post_author">
                  <div className="round_img">
                    <img src="/images/blog_grid/author_1.jpg" alt="" />
                  </div>
                  <div className="media-body author_text">
                    <h4>Jason Response</h4>
                    <div className="date">Sep 14, 2020</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-sm-6">
            <div
              className="blog_grid_post shadow-sm wow fadeInUp"
              data-wow-delay="0.2s"
            >
              <img src="/images/blog_grid/blog_grid_post2.jpg" alt="" />
              <div className="grid_post_content">
                <div className="post_tag">
                  <a href="#">18 Min Read</a>
                  <a className="cat-Docy orange" href="#">
                    Docy
                  </a>
                </div>
                <Link to="/blog-details">
                  <h4 className="b_title">
                    70 Best Startups You Need to Watch Out for
                  </h4>
                </Link>
                <p>
                  The pressure to keep our skills sharp is constant. Mastering
                  new skills may...
                </p>
                <div className="media post_author">
                  <div className="round_img">
                    <img src="/images/blog_grid/author_2.jpg" alt="" />
                  </div>
                  <div className="media-body author_text">
                    <h4>Druid Wensleydale</h4>
                    <div className="date">Sep 14, 2020</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-sm-6">
            <div
              className="blog_grid_post shadow-sm wow fadeInUp"
              data-wow-delay="0.4s"
            >
              <img src="/images/blog_grid/blog_grid_post3.jpg" alt="" />
              <div className="grid_post_content">
                <div className="post_tag">
                  <a href="#">10 Min Read</a>
                  <a className="cat-laravel green" href="#">
                    Laravel
                  </a>
                </div>
                <Link to="/blog-details">
                  <h4 className="b_title">
                    Create Conditional Logic Forms & Publish
                  </h4>
                </Link>
                <p>
                  The pressure to keep our skills sharp is constant. Mastering
                  new skills may...
                </p>
                <div className="media post_author">
                  <div className="round_img">
                    <img src="/images/blog_grid/author_3.jpg" alt="" />
                  </div>
                  <div className="media-body author_text">
                    <h4>Douglas Lyphe</h4>
                    <div className="date">Nov 10, 2020</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-sm-6">
            <div
              className="blog_grid_post shadow-sm wow fadeInUp"
              data-wow-delay="0.2s"
            >
              <img src="/images/blog_grid/blog_grid_post4.jpg" alt="" />
              <div className="grid_post_content">
                <div className="post_tag">
                  <a href="#">18 Min Read</a>
                  <a className="cat-woocommerce" href="#">
                    WooCommerce
                  </a>
                </div>
                <Link to="/blog-details">
                  <h4 className="b_title">
                    How to Use Forms for Enhancing UX In WordPress
                  </h4>
                </Link>
                <p>
                  The pressure to keep our skills sharp is constant. Mastering
                  new skills may...
                </p>
                <div className="media post_author">
                  <div className="round_img">
                    <img src="/images/blog_grid/author_4.jpg" alt="" />
                  </div>
                  <div className="media-body author_text">
                    <h4>Indigo Violet</h4>
                    <div className="date">March 23, 2020</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-sm-6">
            <div
              className="blog_grid_post shadow-sm wow fadeInUp"
              data-wow-delay="0.4s"
            >
              <img src="/images/blog_grid/blog_grid_post5.jpg" alt="" />
              <div className="grid_post_content">
                <div className="post_tag">
                  <a href="#">10 Min Read</a>
                  <a className="cat-link cat-megento" href="#">
                    Megento
                  </a>
                </div>
                <Link to="/blog-details">
                  <h4 className="b_title">
                    Create A WordPress Multi Step Form With weForms
                  </h4>
                </Link>
                <p>
                  The pressure to keep our skills sharp is constant. Mastering
                  new skills may...
                </p>
                <div className="media post_author">
                  <div className="round_img">
                    <img src="/images/blog_grid/author_5.jpg" alt="" />
                  </div>
                  <div className="media-body author_text">
                    <h4>Niles Peppertrout</h4>
                    <div className="date">Oct 12, 2020</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-sm-6">
            <div
              className="blog_grid_post shadow-sm wow fadeInUp"
              data-wow-delay="0.6s"
            >
              <img src="/images/blog_grid/blog_grid_post6.jpg" alt="" />
              <div className="grid_post_content">
                <div className="post_tag">
                  <Link to="/blog-details">14 Min Read</Link>
                  <a className="cat-laravel" href="#">
                    Laravel
                  </a>
                </div>
                <a href="#">
                  <h4 className="b_title">
                    The Grand Ecommerce Giveaway Worth
                  </h4>
                </a>
                <p>
                  The pressure to keep our skills sharp is constant. Mastering
                  new skills may...
                </p>
                <div className="media post_author">
                  <div className="round_img">
                    <img src="/images/blog_grid/author_6.jpg" alt="" />
                  </div>
                  <div className="media-body author_text">
                    <h4>Hanson Deck</h4>
                    <div className="date">Sep 17, 2020</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
