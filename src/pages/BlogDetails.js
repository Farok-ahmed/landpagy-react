import React from "react";
import { Link } from "react-router-dom";
import HeaderOne from "../components/Layout/Header/HeaderOne";
import BlogDetailsBreadcrumb from "../components/Blog/BlogDetailsBreadcrumb";
import FooterOne from "../components/Layout/Footer/FooterOne";
import RelatedPost from "../components/Blog/RelatedPost";
import LinkShare from "../components/Blog/LinkShare";
import CommentCard from "../components/Blog/CommentCard";
import BlogCommentForm from "../components/Blog/BlogCommentForm";
import PostDetailContent from "../components/Blog/PostDetailContent";
import PostTags from "../components/Blog/PostTags";
import RecentPosts from "../components/BlogGrid/RecentPosts";

export default function BlogDetails() {
  return (
    <div>
      <HeaderOne />
      <BlogDetailsBreadcrumb />
      <section className="blog-post-area pt-100 pb-140">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="single-post-area">
                <LinkShare />
                {/* Post Detail Content */}
                <PostDetailContent />
                {/* Post Tags */}
                <PostTags />
                {/* Comment Card */}
                <CommentCard />
                {/* Related Post */}
                <RelatedPost />
                {/* Blog Comments Form*/}
                <BlogCommentForm />
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="blog-sidebar ml-40">
                <div className="subscribe-widget mb-40">
                  <h4 className="widget-title">Subscribe to our blog</h4>
                  <p className="widget-para">
                    Get the latest posts in your email
                  </p>
                  <form className="form-group" onSubmit={(e) => e.preventDefault()}>
                    <input type="email" placeholder="Enter your email" aria-label="Email address" />
                    <button type="submit" className="btn btn-red">
                      Subscribe
                    </button>
                  </form>
                </div>

                <div className="social-link-widget mb-55">
                  <div className="social-item">
                    <Link to="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Facebook">
                      <img
                        src="/images/blog/facebook-icon.svg"
                        alt="Facebook social icon"
                        className="social-icon"
                      />
                      <h6 className="item-number">815.5K</h6>
                      <p className="item-title">Fans</p>
                    </Link>
                  </div>
                  <div className="social-item">
                    <Link to="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Twitter">
                      <img
                        src="/images/blog/twitter-icon.svg"
                        alt="Twitter social icon"
                        className="social-icon"
                      />
                      <h6 className="item-number">107.2K</h6>
                      <p className="item-title">Followers</p>
                    </Link>
                  </div>
                  <div className="social-item">
                    <Link to="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="Subscribe on YouTube">
                      <img
                        src="/images/blog/youtube-icon.svg"
                        alt="YouTube social icon"
                        className="social-icon"
                      />
                      <h6 className="item-number">90.6K</h6>
                      <p className="item-title">Subscribers</p>
                    </Link>
                  </div>
                </div>

                <div className="categorie-widget mb-50">
                  <h4 className="widget-title">Categories</h4>
                  <ul className="list-unstyled categorie-list">
                    <li>
                      <Link to="/blog-grid">
                        Development Tips <span>(10)</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="/blog-grid">
                        Product Update <span>(9)</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="/blog-grid">
                        Case Study <span>(12)</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="/blog-grid">
                        Creative <span>(07)</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="/blog-grid">
                        Inspiration <span>(06)</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="/blog-grid">
                        Landpagy <span>(11)</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="/blog-grid">
                        Lifestyle <span>(05)</span>
                      </Link>
                    </li>
                  </ul>
                </div>

                <RecentPosts />

                <div className="tag-widget mb-45">
                  <h4 className="widget-title">Tags</h4>
                  <ul className="list-unstyled tag-list">
                    <li>
                      <Link to="/blog-grid">WordPress</Link>
                    </li>
                    <li>
                      <Link to="/blog-grid">web design</Link>
                    </li>
                    <li>
                      <Link to="/blog-grid">ui/ux</Link>
                    </li>
                    <li>
                      <Link to="/blog-grid">saas</Link>
                    </li>
                    <li>
                      <Link to="/blog-grid">software</Link>
                    </li>
                    <li>
                      <Link to="/blog-grid">creative</Link>
                    </li>
                    <li>
                      <Link to="/blog-grid">product</Link>
                    </li>
                    <li>
                      <Link to="/blog-grid">development</Link>
                    </li>
                    <li>
                      <Link to="/blog-grid">design</Link>
                    </li>
                    <li>
                      <Link to="/blog-grid">security</Link>
                    </li>
                    <li>
                      <Link to="/blog-grid">agency</Link>
                    </li>
                  </ul>
                </div>

                <div className="instagram-widget">
                  <h4 className="widget-title">Instagram</h4>
                  <div className="instagram-items">
                    <Link to="https://instagram.com" target="_blank" rel="noopener noreferrer" className="instagram-item" aria-label="Instagram post 1">
                      <img src="/images/blog/insta1.png" alt="Instagram feed post 1" />
                    </Link>
                    <Link to="https://instagram.com" target="_blank" rel="noopener noreferrer" className="instagram-item" aria-label="Instagram post 2">
                      <img src="/images/blog/insta2.png" alt="Instagram feed post 2" />
                    </Link>
                    <Link to="https://instagram.com" target="_blank" rel="noopener noreferrer" className="instagram-item" aria-label="Instagram post 3">
                      <img src="/images/blog/insta3.png" alt="Instagram feed post 3" />
                    </Link>
                    <Link to="https://instagram.com" target="_blank" rel="noopener noreferrer" className="instagram-item" aria-label="Instagram post 4">
                      <img src="/images/blog/insta4.png" alt="Instagram feed post 4" />
                    </Link>
                    <Link to="https://instagram.com" target="_blank" rel="noopener noreferrer" className="instagram-item" aria-label="Instagram post 5">
                      <img src="/images/blog/insta5.png" alt="Instagram feed post 5" />
                    </Link>
                    <Link to="https://instagram.com" target="_blank" rel="noopener noreferrer" className="instagram-item" aria-label="Instagram post 6">
                      <img src="/images/blog/insta6.png" alt="Instagram feed post 6" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <FooterOne />
    </div>
  );
}
