import { Link } from "react-router-dom";
import React from "react";

export default function FullWidthPost() {
  return (
    <section className="blog_top_post_area">
      <div className="container blog-grid-container">
        <div className="row blog_top_post flex-row-reverse shadow">
          <div className="col-lg-7 p_top_img">
            <img
              className="p_img"
              src="/images/blog_grid/top_post.jpg"
              alt=""
            />
          </div>
          <div className="col-lg-5 p-0">
            <div className="b_top_post_content">
              <div className="post_tag">
                <Link to="/">9 Min Read</Link>
                <Link className="c_blue" to="/">
                  WordPress
                </Link>
              </div>
              <Link to="/">
                <h3>10 WordPress Security Issues And How to Fix Them</h3>
              </Link>
              <p>
                Tinkety tonk old fruit bodge on your bike mate car boot my good
                sir jolly good such a fibber up the kyver golly gosh David, naff
                chap.!
              </p>
              <Link to="/" className="learn_btn">
                Continue Reading<i className="arrow_right"></i>
              </Link>
              <div className="media post_author">
                <div className="round_img">
                  <img src="/images/blog_grid/ansley.jpg" alt="" />
                </div>
                <div className="media-body author_text">
                  <h4>Jason Response</h4>
                  <div className="date">Sep 14, 2020</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
