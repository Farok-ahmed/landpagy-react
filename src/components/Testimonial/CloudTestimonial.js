import React, { useState, useEffect } from "react";

export default function CloudTestimonial() {
  const [activeTab, setActiveTab] = useState("user1");
  const [timer, setTimer] = useState(null);

  const users = [
    {
      id: "user1",
      logo: "user-logo1.svg",
      quote:
        "With Landpagy, educators can collaborate securely with colleagues on any device and platform — across campus and across the world.",
      name: "Marcus Levin, Designer",
    },
    {
      id: "user2",
      logo: "user-logo2.svg",
      quote:
        "With Landpagy, educators can collaborate securely with colleagues on any device and platform — across campus and across the world.",
      name: "Marcus Levin, Designer",
    },
    {
      id: "user3",
      logo: "user-logo3.svg",
      quote:
        "With Landpagy, educators can collaborate securely with colleagues on any device and platform — across campus and across the world.",
      name: "Marcus Levin, Designer",
    },
    {
      id: "user4",
      logo: "user-logo4.svg",
      quote:
        "With Landpagy, educators can collaborate securely with colleagues on any device and platform — across campus and across the world.",
      name: "Marcus Levin, Designer",
    },
    {
      id: "user5",
      logo: "user-logo5.svg",
      quote:
        "With Landpagy, educators can collaborate securely with colleagues on any device and platform — across campus and across the world.",
      name: "Marcus Levin, Designer",
    },
    {
      id: "user6",
      logo: "user-logo6.svg",
      quote:
        "With Landpagy, educators can collaborate securely with colleagues on any device and platform — across campus and across the world.",
      name: "Marcus Levin, Designer",
    },
    {
      id: "user7",
      logo: "user-logo7.svg",
      quote:
        "With Landpagy, educators can collaborate securely with colleagues on any device and platform — across campus and across the world.",
      name: "Marcus Levin, Designer",
    },
    {
      id: "user8",
      logo: "user-logo8.svg",
      quote:
        "With Landpagy, educators can collaborate securely with colleagues on any device and platform — across campus and across the world.",
      name: "Marcus Levin, Designer",
    },
  ];

  const startAutoTabSwitch = () => {
    const nextTab = (index) => {
      setTimer(
        setTimeout(() => {
          setActiveTab(users[(index + 1) % users.length].id);
          nextTab((index + 1) % users.length);
        }, 5000)
      );
    };
    nextTab(users.findIndex((user) => user.id === activeTab));
  };

  useEffect(() => {
    startAutoTabSwitch();
    return () => clearTimeout(timer);
  }, []);

  const handleTabClick = (tabId) => {
    clearTimeout(timer);
    setActiveTab(tabId);
    startAutoTabSwitch();
  };

  return (
    <section className="cloud-testimonial-area pt-125">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 text-center">
            <h2 className="testimonial-title cloud-heading-2 mb-30">
              More than
              <span>
                10,000
                <svg
                  width="175"
                  height="70"
                  viewBox="0 0 175 70"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    className="animatable draw"
                    d="M2.74687 18.4067C73.9377 -29.3958 233.396 32.857 150.873 62.1057C102.25 79.3392 -15.2107 62.8661 2.7469 30.511C14.4708 9.3874 95.2742 -7.64876 152.309 30.511"
                    stroke="#EFBA34"
                  />
                </svg>
              </span>
              Teams use Landpagy Business
            </h2>
            <a href="#" className="testimonial-btn mb-70">
              Learn more about our customers{" "}
              <img
                className="icon"
                src="/images/home_9/shapes/right.svg"
                alt="Icon"
              />
            </a>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-4 gx-lg-0">
            <div className="nav nav-tabs cloud-team-tab" role="tablist">
              {users.slice(0, 4).map((user, index) => (
                <button
                  key={index}
                  className={`nav-link ${
                    activeTab === user.id ? "active" : ""
                  }`}
                  id={`${user.id}-tab`}
                  data-bs-toggle="tab"
                  data-bs-target={`#${user.id}`}
                  type="button"
                  role="tab"
                  aria-controls={user.id}
                  aria-selected={activeTab === user.id}
                  onClick={() => handleTabClick(user.id)}
                >
                  <img
                    src={`/images/home_9/users/${user.logo}`}
                    alt="User Brand"
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="col-lg-4 gx-lg-0">
            <div className="tab-content cloud-team-content">
              {users.map((user, index) => (
                <div
                  key={index}
                  className={`tab-pane fade ${
                    activeTab === user.id ? "show active" : ""
                  }`}
                  id={user.id}
                  role="tabpanel"
                  aria-labelledby={`${user.id}`}
                >
                  <div className="user-content">
                    <div className="progress-bar"></div>
                    <div className="user-img">
                      <img
                        src={`/images/home_9/users/${user.logo}`}
                        alt="User Brand"
                      />
                    </div>
                    <p className="user-quote">{user.quote}</p>
                    <p className="user-name">{user.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-4 gx-lg-0">
            <div
              className="nav nav-tabs cloud-team-tab column-2nd"
              role="tablist"
            >
              {users.slice(4).map((user, index) => (
                <button
                  key={index}
                  className={`nav-link ${
                    activeTab === user.id ? "active" : ""
                  }`}
                  id={`${user.id}`}
                  data-bs-toggle="tab"
                  data-bs-target={`#${user.id}`}
                  type="button"
                  role="tab"
                  aria-controls={user.id}
                  aria-selected={activeTab === user.id}
                  onClick={() => handleTabClick(user.id)}
                >
                  <img
                    src={`/images/home_9/users/${user.logo}`}
                    alt="User Brand"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
