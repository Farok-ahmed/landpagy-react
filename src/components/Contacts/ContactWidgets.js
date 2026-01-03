import React from "react";
import { Link } from "react-router-dom";

export default function ContactWidgets() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
  };

  return (
    <section className="contact-area section-padding-xl">
      <div className="container">
        <div className="row">
          <div className="col-sm-6 col-lg-4">
            <div className="contact-info">
              <img src="/images/icon/icon-9.svg" alt="Location pin icon" />
              <h4>102 street 1234 Don</h4>
            </div>
          </div>
          <div className="col-sm-6 col-lg-4">
            <div className="contact-info">
              <img src="/images/icon/icon-10.svg" alt="Phone icon" />
              <h4>
                <Link to="tel:+0123-4567 89">+0123-4567 89</Link>
              </h4>
            </div>
          </div>
          <div className="mx-auto col-sm-6 col-lg-4">
            <div className="contact-info">
              <img src="/images/icon/icon-11.svg" alt="Email icon" />
              <h4>
                <Link to="mailto:landpagy@email.com">landpagy@email.com</Link>
              </h4>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="contact-form">
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-lg-6">
                    <div className="contact-form-select">
                      <label htmlFor="topic">Topic</label>
                      <select
                        id="topic"
                        className="nice-select-common select-topic"
                        aria-label="Select a topic"
                      >
                        <option data-display="Please select a topic">
                          Please select a topic
                        </option>
                        <option value="1">General Inquiry</option>
                        <option value="2">Support</option>
                        <option value="3">Sales</option>
                      </select>
                    </div>
                    <div className="contact-form-name">
                      <label htmlFor="name" className="mt-4">
                        Your Name
                      </label>
                      <input type="text" id="name" placeholder="John Doe" aria-required="true" />
                    </div>
                    <div className="contact-form-email">
                      <label htmlFor="email">Email</label>
                      <input
                        type="email"
                        id="email"
                        placeholder="Enter your email address"
                        aria-required="true"
                      />
                    </div>
                    <div className="contact-form-name">
                      <label htmlFor="phone">Phone</label>
                      <input type="tel" id="phone" placeholder="+01 234 567 890" />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="contact-form-message">
                      <label htmlFor="textarea">Message</label>
                      <textarea
                        id="textarea"
                        placeholder="Type your message...."
                        aria-required="true"
                      ></textarea>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="contact-form-button">
                      <button type="submit" className="btn btn-red">
                        Book A Demo
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
