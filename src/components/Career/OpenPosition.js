import React from "react";
import { Link } from "react-router-dom";

export default function OpenPosition() {
  return (
    <section className="career-tabs-area pt-90 pb-100">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="section-title text-center">
              <span className="wow fadeInUp" data-wow-delay="0.1s">
                Careers
              </span>
              <h2 className="wow fadeInUp" data-wow-delay="0.3s">
                Open Positions
              </h2>
              <p className="wow fadeInUp" data-wow-delay="0.5s">
                Hey, you! To sum it up: we believe in people’s power to
                contribute to the greater good and make their time worth it. So,
                scroll through our open positions, and if you recognize a place
                where you can belong, do feel free to apply.
              </p>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-12">
            <div className="career__nav">
              <select
                className="form-select wow fadeInLeft"
                data-wow-delay="0.3s"
                id="jobs-department"
                name="department"
              >
                <option value="">All Departments</option>
                <option value="web-development">Web Development</option>
                <option value="marketing">Marketing</option>
                <option value="administration">Administration</option>
                <option value="web-design">Web Design</option>
                <option value="product-development">Product Development</option>
                <option value="information-systems-operations">
                  Information Systems (Operations)
                </option>
              </select>

              <select
                className="form-select wow fadeInRight"
                data-wow-delay="0.3s"
                id="jobs-locations"
                name="locations"
              >
                <option value="">All Locations</option>
                <option value="bulgaria">Bulgaria</option>
                <option value="remote-anywhere-in-the-world">
                  Remote, anywhere in the world
                </option>
                <option value="sofia">Sofia</option>
              </select>
            </div>

            <div className="career__positions">
              <div
                id="web-development"
                className="department"
                data-department="web-development"
              >
                <h3>Web Development</h3>

                <div
                  id="automation-qa-engineer-bulgaria"
                  className="job wow fadeInUp"
                  data-wow-delay="0.1s"
                  data-location="bulgaria"
                >
                  <div className="job__header">
                    <div>
                      <div className="job__title">
                        <h4>Automation QA Engineer</h4>
                        <div className="job__link">
                          <input
                            type="text"
                            name="copy-6a15e785-f9cf-406d-82e8-8a883502f1c2"
                            value="https://careers.siteground.com/#automation-qa-engineer-bulgaria"
                            className="copy-link hidden-input"
                          />
                          <button
                            id="copy-6a15e785-f9cf-406d-82e8-8a883502f1c2"
                            className="copy-button"
                          >
                            <span className="tooltip-text">
                              Copy to clipboard
                            </span>
                            Get Link
                          </button>
                        </div>
                      </div>
                      <span className="job__location">Bulgaria</span>
                    </div>
                    <span className="btn btn--details">View Details</span>
                    <span className="btn btn--details btn--details--active">
                      Close Details
                    </span>
                  </div>

                  <div className="job__content">
                    <h5>WHAT YOU’LL DO:</h5>
                    <ul>
                      <li>
                        Based on user stories and acceptance criteria identify
                        tests scenarios and verification points;
                      </li>
                      <li>
                        Implement test scripts, execute and maintain existing
                        ones;
                      </li>
                      <li>
                        Design and maintain an efficient test environment.
                      </li>
                    </ul>
                    <h5>WHAT DO YOU NEED TO SUCCEED:</h5>
                    <ul>
                      <li>Experience in web applications test automation;</li>
                      <li>Knowledge of OOP concepts;</li>
                      <li>Experience with Java, PHP, or JavaScript;</li>
                      <li>Experience with version control systems (git);</li>
                      <li>Basic knowledge of SQL;</li>
                      <li>Experience with Linux or other Unix based OS.</li>
                    </ul>
                    <h5>NICE TO HAVE:</h5>
                    <ul>
                      <li>
                        Experience with containers (Docker/Amazon
                        ECS/Kubernetes);
                      </li>
                      <li>Experience in Jira and Jira API Integration.</li>
                    </ul>
                    <h5>WHAT WE OFFER:</h5>
                    <ul>
                      <li>Working with the latest technologies;</li>
                      <li>Attending IT conferences worldwide;</li>
                      <li>Competitive salary with achievement bonus;</li>
                      <li>Opportunity for personal and professional growth;</li>
                      <li>Fast-paced and constantly changing environment;</li>
                      <li>
                        Young and diverse team of passionate and self-motivated
                        professionals;
                      </li>
                      <li>
                        Friendly company culture built entirely around people's
                        happiness;
                      </li>
                      <li>
                        Excellent working conditions with lots of benefits;
                      </li>
                      <li>Reduced working hours every Friday.&nbsp;</li>
                    </ul>

                    <Link
                      className="btn btn--apply"
                      to="/job-details"
                      target="_blank"
                    >
                      Apply For This Job
                    </Link>
                  </div>
                </div>

                <div
                  id="senior-php-backend-developer-sofia"
                  className="job wow fadeInUp"
                  data-wow-delay="0.3s"
                  data-location="sofia"
                >
                  <div className="job__header">
                    <div>
                      <div className="job__title">
                        <h4>Senior PHP Backend Developer</h4>
                        <div className="job__link">
                          <input
                            type="text"
                            name="copy-541842a2-afae-4b4d-bcb3-8fd310608762"
                            value="https://careers.siteground.com/#senior-php-backend-developer-sofia"
                            className="copy-link hidden-input"
                          />
                          <button
                            id="copy-541842a2-afae-4b4d-bcb3-8fd310608762"
                            className="copy-button"
                          >
                            <span className="tooltip-text">
                              Copy to clipboard
                            </span>
                            Get Link
                          </button>
                        </div>
                      </div>
                      <span className="job__location">Sofia</span>
                    </div>
                    <span className="btn btn--details">View Details</span>
                    <span className="btn btn--details btn--details--active">
                      Close Details
                    </span>
                  </div>

                  <div className="job__content">
                    <h5>What You'll Do:</h5>
                    <ul>
                      <li>
                        Development and maintenance of Web Applications used by
                        our clients and staff;
                      </li>
                      <li>Writing clean, testable code;</li>
                      <li>
                        Constantly challenging and expanding your knowledge of
                        reliable software architecture, programming and new
                        technologies;
                      </li>
                      <li>
                        Exchanging your knowledge with other developers and
                        being part of a team of proven professionals;
                      </li>
                      <li>
                        Working closely with other members of SiteGround like
                        Product Owners, FrontEnd Developers, DevOps Engineers.
                      </li>
                    </ul>
                    <h5>Our expectations:</h5>
                    <ul>
                      <li>PHP ^7.3;</li>
                      <li>
                        Experience in the development of web applications;
                      </li>
                      <li>Good experience in the OOP paradigm;</li>
                      <li>Experience with Symfony or other PHP frameworks;</li>
                      <li>Profound understanding of the HTTP protocol;</li>
                      <li>
                        Relational databases (MySQL, PostgreSQL or other);
                      </li>
                      <li>Knowledge of SOLID principles;</li>
                      <li>Knowledge of Design Patterns;</li>
                      <li>Experience with Git.</li>
                    </ul>
                    <h5>Not required, but a plus:</h5>
                    <ul>
                      <li>Experience with PHPUnit;</li>
                      <li>
                        Experience with PHP template engines (e.g. Twig, Smarty,
                        Blade);
                      </li>
                      <li>
                        Experience with job/message queues (e.g. gearman,
                        rabbitMQ);
                      </li>
                      <li>
                        Experience with JavaScript frameworks (e.g. JQuery,
                        Angular, React, Backbone);
                      </li>
                      <li>Experience with Websockets;</li>
                      <li>Experience in Linux-based OS;</li>
                      <li>Experience in HTML5, CSS3;</li>
                      <li>Good command of English;</li>
                      <li>Professional certification;</li>
                      <li>
                        Obtained or pursuing a university degree in the IT
                        sector.
                      </li>
                    </ul>
                    <h5>What we offer:</h5>
                    <ul>
                      <li>Remote-friendly position;</li>
                      <li>Working with the latest technologies;</li>
                      <li>Attending IT conferences worldwide;</li>
                      <li>Competitive salary with achievement bonus;</li>
                      <li>Opportunity for personal and professional growth;</li>
                      <li>Fast-paced and constantly changing environment;</li>
                      <li>
                        Young and diverse team of passionate and self-motivated
                        professionals;
                      </li>
                      <li>
                        Friendly company culture built entirely around people's
                        happiness;
                      </li>
                      <li>
                        Excellent working conditions with lots of benefits;
                      </li>
                      <li>Free Meals from Monday to Friday in the office;</li>
                      <li>
                        Carefully designed office environment to stimulate your
                        productivity, including spacious game room;
                      </li>
                      <li>Reduced working hours every Friday.</li>
                    </ul>

                    <Link
                      className="btn btn--apply"
                      to="/job-details"
                      target="_blank"
                    >
                      Apply For This Job
                    </Link>
                  </div>
                </div>

                <div
                  id="senior-software-test-engineer-bulgaria"
                  className="job wow fadeInUp"
                  data-wow-delay="0.5s"
                  data-location="bulgaria"
                >
                  <div className="job__header">
                    <div>
                      <div className="job__title">
                        <h4>Senior Software Test Engineer</h4>
                        <div className="job__link">
                          <input
                            type="text"
                            name="copy-8d74835c-a52a-453b-a5b4-cd09ea686a32"
                            value="https://careers.siteground.com/#senior-software-test-engineer-bulgaria"
                            className="copy-link hidden-input"
                          />
                          <button
                            id="copy-8d74835c-a52a-453b-a5b4-cd09ea686a32"
                            className="copy-button"
                          >
                            <span className="tooltip-text">
                              Copy to clipboard
                            </span>
                            Get Link
                          </button>
                        </div>
                      </div>
                      <span className="job__location">Bulgaria</span>
                    </div>
                    <span className="btn btn--details">View Details</span>
                    <span className="btn btn--details btn--details--active">
                      Close Details
                    </span>
                  </div>

                  <div className="job__content">
                    <h5>WHAT YOU’LL DO:</h5>
                    <ul>
                      <li>
                        Design and build test framework responsible for E2E
                        test;
                      </li>
                      <li>
                        Based on user stories and acceptance criteria identify
                        tests scenarios and verification points;
                      </li>
                      <li>
                        Responsible for all test activities/processes – create,
                        execute, and enhance&nbsp;test scripts;
                      </li>
                      <li>
                        Design and maintain an efficient test environment;
                      </li>
                      <li>
                        Establish an efficient CI/CD pipeline with tools like
                        Jenkins, Docker, GitHub CI, Amazon ECS.
                      </li>
                    </ul>
                    <h5>WHAT DO YOU NEED TO SUCCEED:</h5>
                    <ul>
                      <li>
                        Advanced experience in web applications test automation;
                      </li>
                      <li>Knowledge of OOP concepts;</li>
                      <li>Advanced knowledge of Java or PHP;</li>
                      <li>Experience with version control systems (git);</li>
                      <li>Knowledge of SQL;</li>
                      <li>
                        Experience with CI setups like Jenkins, GitHub Actions;
                      </li>
                      <li>Experience with Linux or other Unix based OS.</li>
                    </ul>
                    <h5>NICE TO HAVE:</h5>
                    <ul>
                      <li>Knowledge of microservices architecture patterns;</li>
                      <li>Experience in JavaScript;</li>
                      <li>
                        Experience with containers (Docker/Amazon
                        ECS/Kubernetes);
                      </li>
                      <li>Experience in Jira and Jira API Integration.</li>
                    </ul>
                    <h5>WHAT WE OFFER:</h5>
                    <ul>
                      <li>Working with the latest technologies;</li>
                      <li>Attending IT conferences worldwide;</li>
                      <li>Competitive salary with achievement bonus;</li>
                      <li>Opportunity for personal and professional growth;</li>
                      <li>Fast-paced and constantly changing environment;</li>
                      <li>
                        Young and diverse team of passionate and self-motivated
                        professionals;
                      </li>
                      <li>
                        Friendly company culture built entirely around people's
                        happiness;
                      </li>
                      <li>
                        Excellent working conditions with lots of benefits;
                      </li>
                      <li>Reduced working hours every Friday.&nbsp;</li>
                    </ul>

                    <Link
                      className="btn btn--apply"
                      to="/job-details"
                      target="_blank"
                    >
                      Apply For This Job
                    </Link>
                  </div>
                </div>

                <div
                  id="senior-wordpress-developer-bulgaria"
                  className="job wow fadeInUp"
                  data-wow-delay="0.7s"
                  data-location="bulgaria"
                >
                  <div className="job__header">
                    <div>
                      <div className="job__title">
                        <h4>Senior WordPress Developer</h4>
                        <div className="job__link">
                          <input
                            type="text"
                            name="copy-3a8ff486-3873-4442-896b-1818dc329a66"
                            value="https://careers.siteground.com/#senior-wordpress-developer-bulgaria"
                            className="copy-link hidden-input"
                          />
                          <button
                            id="copy-3a8ff486-3873-4442-896b-1818dc329a66"
                            className="copy-button"
                          >
                            <span className="tooltip-text">
                              Copy to clipboard
                            </span>
                            Get Link
                          </button>
                        </div>
                      </div>
                      <span className="job__location">Bulgaria</span>
                    </div>
                    <span className="btn btn--details">View Details</span>
                    <span className="btn btn--details btn--details--active">
                      Close Details
                    </span>
                  </div>

                  <div className="job__content">
                    <h5>Your Role:</h5>
                    <ul>
                      <li>
                        We are looking for a <b>Senior WordPress Developer</b>{" "}
                        to join our team.&nbsp; At SiteGround we host more than
                        2 million domain names and a huge percentage of those
                        sites use WordPress. In order to provide cutting-edge
                        hosting solution for our customers, we develop and
                        maintain a number of plugins
                        and&nbsp;WordPress-specific&nbsp;services.&nbsp;You will
                        be responsible for developing our new ideas as well as
                        maintaining and improving the existing plugins that we
                        have developed amongst which the SG Optimizer with more
                        than 1 100 000 active users.
                      </li>
                    </ul>
                    <h5>Your Responsibilities:</h5>
                    <ul>
                      <li>
                        Develop and maintain plugins and other software to link
                        WordPress with SiteGround services;
                      </li>
                      <li>
                        Maintain and upgrade already existing WordPress Plugins
                        and WordPress-Related software following all best
                        practices and coding standards;
                      </li>
                      <li>
                        Provide assistance when it comes to WordPress
                        integrations with 3rd party systems;
                      </li>
                      <li>Contribute code to the WordPress project.</li>
                    </ul>
                    <h5>Our Expectations:</h5>
                    <ul>
                      <li>Profound understanding of WordPress;</li>
                      <li>PHP 7.x;</li>
                      <li>Good experience in the OOP paradigm;</li>
                      <li>JavaScript and DOM;</li>
                      <li>Profound understanding of the HTTP protocol;</li>
                      <li>
                        Experience with MySQL and relational databases in
                        general;
                      </li>
                      <li>Experience with AJAX;</li>
                      <li>
                        Experience with building API’s and the REST paradigm;
                      </li>
                      <li>Excellent command of English.</li>
                    </ul>
                    <h5>Great advantages:</h5>
                    <ul>
                      <li>
                        Experience with JavaScript frameworks (e.g. JQuery,
                        React );
                      </li>
                      <li>Experience in Linux-based OS;</li>
                      <li>Experience in HTML5, CSS3;</li>
                      <li>Experience in working with LAMP or LEMP stacks.</li>
                    </ul>
                    <h5>What We Offer:</h5>
                    <ul>
                      <li>Working with the latest technologies;</li>
                      <li>Attending IT conferences worldwide;</li>
                      <li>Competitive salary with achievement bonus;</li>
                      <li>Opportunity for personal and professional growth;</li>
                      <li>Fast-paced and constantly changing environment;</li>
                      <li>
                        Young and diverse team of passionate and self-motivated
                        professionals;
                      </li>
                      <li>
                        Friendly company culture built entirely around people's
                        happiness;
                      </li>
                      <li>
                        Excellent working conditions with lots of benefits;
                      </li>
                      <li>Reduced working hours every Friday.&nbsp;</li>
                    </ul>

                    <Link
                      className="btn btn--apply"
                      to="/job-details"
                      target="_blank"
                    >
                      Apply For This Job
                    </Link>
                  </div>
                </div>

                <p className="no-jobs-found">
                  There are no jobs available for the selected region!
                </p>
              </div>

              <div
                id="marketing"
                className="department"
                data-department="marketing"
              >
                <h3>Marketing</h3>

                <div
                  id="chief-marketing-officer-remote-anywhere-in-the-world"
                  className="job wow fadeInUp"
                  data-wow-delay="0.1s"
                  data-location="remote-anywhere-in-the-world"
                >
                  <div className="job__header">
                    <div>
                      <div className="job__title">
                        <h4>Chief Marketing Officer</h4>
                        <div className="job__link">
                          <input
                            type="text"
                            name="copy-6ec03c39-ddba-45ad-b674-94b0774759e8"
                            value="https://careers.siteground.com/#chief-marketing-officer-remote-anywhere-in-the-world"
                            className="copy-link hidden-input"
                          />
                          <button
                            id="copy-6ec03c39-ddba-45ad-b674-94b0774759e8"
                            className="copy-button"
                          >
                            <span className="tooltip-text">
                              Copy to clipboard
                            </span>
                            Get Link
                          </button>
                        </div>
                      </div>
                      <span className="job__location">
                        Remote, anywhere in the world
                      </span>
                    </div>
                    <span className="btn btn--details">View Details</span>
                    <span className="btn btn--details btn--details--active">
                      Close Details
                    </span>
                  </div>

                  <div className="job__content">
                    <h5>Your Role</h5>
                    <ul>
                      <li>
                        The&nbsp;Chief Marketing Officer’s role is to provide
                        vision and leadership for all marketing-led initiatives.
                        This position is essential in fostering company growth
                        and optimizing the revenue generation from existing
                        ones.
                      </li>
                      <li>
                        The CMO will drive the vision for key functional areas
                        including, marketing, communications, partnerships,
                        sales enablement, demand generation, brand, and
                        marketing operations on a global and local basis.
                        Setting the roadmap and leading the strategic direction
                        of marketing, the CMO is set to achieve aggressive
                        business and financial growth and retention goals.
                      </li>
                    </ul>
                    <h5>Your Responsibilities</h5>
                    <ul>
                      <li>
                        Be the visionary that will create, monitor, and adapt a
                        global marketing strategy that encompasses all marketing
                        segments and markets;
                      </li>
                      <li>
                        Identify new channels markets for potential growth and
                        lead the expansion into those;
                      </li>
                      <li>Manage marketing return on investment;</li>
                      <li>
                        Maximize the revenue from new and existing clients;
                      </li>
                      <li>
                        Manage costs and marketing budget for new client
                        acquisition;
                      </li>
                      <li>
                        Improve and align the quality of all communications;
                      </li>
                      <li>
                        Mentor, motivate, and lead the marketing team to a
                        successful implementation of the business objectives;
                      </li>
                      <li>
                        Enhance marketing strategy and tactics based on data on
                        clients’ behavior and competitors’ activities;
                      </li>
                      <li>
                        Keep up to date with industry and technological changes
                        that impact the business.
                      </li>
                    </ul>
                    <h5>Our Expectations</h5>
                    <ul>
                      <li>
                        Experience of 5+ years at a senior leadership position
                        with a digital company;
                      </li>
                      <li>
                        Experience with international marketing and global
                        markets;
                      </li>
                      <li>
                        Advanced knowledge of best practices in marketing,
                        digital marketing, and global lead generation;
                      </li>
                      <li>
                        Proven track record of developing successful demand
                        generation programs in a high-growth company
                        environment;
                      </li>
                      <li>
                        Experienced in creating, implementing and refining
                        successful demand generation strategies including
                        affiliate and content marketing, SEO, PPC, email, events
                        and outbound calling.
                      </li>
                    </ul>
                    <h5>What We Offer</h5>
                    <ul>
                      <li>Relocation package to Sofia, Bulgaria;</li>
                      <li>Excellent working conditions;</li>
                      <li>Competitive salary and annual bonus;</li>
                      <li>Opportunity for personal and professional growth;</li>
                      <li>Fast-paced and constantly changing environment;</li>
                      <li>
                        Young and diverse team of passionate and self-motivated
                        professionals;
                      </li>
                      <li>
                        Friendly company culture built entirely around people's
                        happiness.
                      </li>
                    </ul>

                    <a
                      className="btn btn--apply"
                      href="https://jobs.lever.co/siteground/6ec03c39-ddba-45ad-b674-94b0774759e8/apply"
                      target="_blank"
                    >
                      Apply For This Job
                    </a>
                  </div>
                </div>

                <div
                  id="content-writer-bulgaria"
                  className="job wow fadeInUp"
                  data-wow-delay="0.3s"
                  data-location="bulgaria"
                >
                  <div className="job__header">
                    <div>
                      <div className="job__title">
                        <h4>Content Writer</h4>
                        <div className="job__link">
                          <input
                            type="text"
                            name="copy-7f66b102-7645-4fa5-a3c6-2216646877c0"
                            value="https://careers.siteground.com/#content-writer-bulgaria"
                            className="copy-link hidden-input"
                          />
                          <button
                            id="copy-7f66b102-7645-4fa5-a3c6-2216646877c0"
                            className="copy-button"
                          >
                            <span className="tooltip-text">
                              Copy to clipboard
                            </span>
                            Get Link
                          </button>
                        </div>
                      </div>
                      <span className="job__location">Bulgaria</span>
                    </div>
                    <span className="btn btn--details">View Details</span>
                    <span className="btn btn--details btn--details--active">
                      Close Details
                    </span>
                  </div>

                  <div className="job__content">
                    <h5>Your role</h5>
                    <ul>
                      <li>
                        The Content Writer takes care of the creation and
                        distribution of various content pieces that help
                        increase SiteGround’s product and brand awareness,
                        engage existing and potential customers, and generate
                        leads and new clients.&nbsp; You love the written word,
                        and are also interested in technology and how technical
                        products solve people's problems. You make a point of
                        researching a topic inside out before getting to write
                        about it, and you’re sensitive about the Oxford comma.
                      </li>
                    </ul>
                    <h5>Your responsibilities:</h5>
                    <ul>
                      <li>Blog content ideation and publishing;</li>
                      <li>
                        Partner content ideation and creation, depending on the
                        audience and the business goals of the company;
                      </li>
                      <li>Newsletters writing and distribution;</li>
                      <li>
                        Knowledge base articles writing and keyword research;
                      </li>
                      <li>
                        Content calendar and coordination of all publishing
                        pieces - blog articles, newsletters, podcasts, and
                        webinar editions - with the rest of the team, and
                        partners.
                      </li>
                    </ul>
                    <h5>Our expectations:</h5>
                    <ul>
                      <li>Еxcellent, near native command of English;</li>
                      <li>
                        Minimum 2 years of experience planning and writing
                        content;
                      </li>
                      <li>Experience with WordPress blog publishing;</li>
                      <li>
                        Thorough research and understanding of every topic
                        before you tackle it;
                      </li>
                      <li>
                        Good understanding of SEO principles and digital writing
                        specifics;
                      </li>
                      <li>
                        Attention to detail and adaptability to a fast-paced
                        environment.
                      </li>
                    </ul>
                    <h5>Great advantages:</h5>
                    <ul>
                      <li>German as a second language;</li>
                      <li>
                        Experience with content calendar planning and
                        management;
                      </li>
                      <li>
                        Experience with building websites or using hosting
                        services.
                      </li>
                    </ul>
                    <h5>What we offer:</h5>
                    <ul>
                      <li>Remote-friendly position;</li>
                      <li>Working with the latest technologies;</li>
                      <li>Attending IT conferences worldwide;</li>
                      <li>Competitive salary with achievement bonus;</li>
                      <li>Opportunity for personal and professional growth;</li>
                      <li>Fast-paced and constantly changing environment;</li>
                      <li>
                        Young and diverse team of passionate and self-motivated
                        professionals;
                      </li>
                      <li>
                        Friendly company culture built entirely around people's
                        happiness;
                      </li>
                      <li>
                        Excellent working conditions with lots of benefits;
                      </li>
                      <li>Free Meals from Monday to Friday in the office;</li>
                      <li>
                        Carefully designed office environment to stimulate your
                        productivity, including spacious game room;
                      </li>
                      <li>Reduced working hours every Friday.</li>
                    </ul>

                    <a
                      className="btn btn--apply"
                      href="https://jobs.lever.co/siteground/7f66b102-7645-4fa5-a3c6-2216646877c0/apply"
                      target="_blank"
                    >
                      Apply For This Job
                    </a>
                  </div>
                </div>

                <p className="no-jobs-found">
                  There are no jobs available for the selected region!
                </p>
              </div>

              <div
                id="administration"
                className="department"
                data-department="administration"
              >
                <h3>Administration</h3>

                <div
                  id="legal-advisor-sofia"
                  className="job wow fadeInUp"
                  data-wow-delay="0.1s"
                  data-location="sofia"
                >
                  <div className="job__header">
                    <div>
                      <div className="job__title">
                        <h4>Legal Advisor</h4>
                        <div className="job__link">
                          <input
                            type="text"
                            name="copy-1cd0d828-8ce6-4774-8117-64f5d57681f2"
                            value="https://careers.siteground.com/#legal-advisor-sofia"
                            className="copy-link hidden-input"
                          />
                          <button
                            id="copy-1cd0d828-8ce6-4774-8117-64f5d57681f2"
                            className="copy-button"
                          >
                            <span className="tooltip-text">
                              Copy to clipboard
                            </span>
                            Get Link
                          </button>
                        </div>
                      </div>
                      <span className="job__location">Sofia</span>
                    </div>
                    <span className="btn btn--details">View Details</span>
                    <span className="btn btn--details btn--details--active">
                      Close Details
                    </span>
                  </div>

                  <div className="job__content">
                    <h5>YOUR ROLE:</h5>
                    <ul>
                      <li>
                        Due to the rapid growth and expansion of company
                        operations, currently, we are looking for an experienced
                        and highly skilled<b>Legal Advisor</b>
                        to join our team of dedicated professionals in our Sofia
                        office.&nbsp;
                      </li>
                    </ul>
                    <h5>YOUR RESPONSIBILITIES:</h5>
                    <ul>
                      <li>
                        Providing general day to day support to the management
                        in managing the corporate affairs of the SiteGround
                        Group and its subsidiaries in Bulgaria, USA, UK, and
                        Spain;
                      </li>
                      <li>
                        Drafting, reviewing, and negotiating different types of
                        agreements;
                      </li>
                      <li>
                        Preparing statements, minutes, reports, internal
                        policies, procedures, etc.;
                      </li>
                      <li>
                        Advising on general company’s matters, incl. GDPR,
                        e-commerce, and others;
                      </li>
                      <li>Dealing with trademark/ copyrights issues;</li>
                      <li>
                        Supporting the Financial department when dealing with
                        tax compliance procedures;
                      </li>
                      <li>
                        Continuously monitoring compliance with statutory
                        obligations and advising management accordingly;
                      </li>
                      <li>
                        Responding to ad hoc queries to include identification,
                        analysis, and evaluation of risks in order to provide
                        appropriate legal solutions.
                      </li>
                    </ul>
                    <h5>OUR EXPECTATIONS:</h5>
                    <ul>
                      <li>Master’s Degree in Law;</li>
                      <li>
                        At least 3 years experience in the area of civil and
                        corporate law;
                      </li>
                      <li>
                        Excellent knowledge of Bulgarian civil, commercial,
                        intellectual property law;
                      </li>
                      <li>
                        Excellent command of English language (written and
                        spoken);
                      </li>
                      <li>Strong English-language legal drafting skills;</li>
                      <li>Strong communication and negotiation skills;</li>
                      <li>Superior analytical and writing skills;</li>
                      <li>Strong organizational and time management skills;</li>
                      <li>Detail-oriented;</li>
                      <li>
                        Ability to learn fast, desire to gain experience, and
                        improve skills in the legal area.
                      </li>
                    </ul>
                    <h5>GREAT ADVANTAGE WILL BE:</h5>
                    <ul>
                      <li>
                        Additional specialization(s) in international law;
                      </li>
                      <li>Experience with digital service providers;</li>
                      <li>Experience with foreign jurisdictions;</li>
                      <li>Second foreign language (Spanish or German).</li>
                    </ul>
                    <h5>WHAT WE OFFER:</h5>
                    <ul>
                      <li>Attractive salary with achievement bonus;</li>
                      <li>Opportunity for personal and professional growth;</li>
                      <li>Fast-paced and constantly changing environment;</li>
                      <li>
                        A diverse team of passionate and self-motivated
                        professionals;
                      </li>
                      <li>
                        Friendly company culture built entirely around people's
                        happiness;
                      </li>
                      <li>
                        Excellent working conditions with lots of benefits;
                      </li>
                      <li>Free Meals from Monday to Friday in the office;</li>
                      <li>
                        Carefully designed office environment to stimulate your
                        productivity, including spacious game room;
                      </li>
                      <li>Reduced working hours every Friday.</li>
                    </ul>

                    <a
                      className="btn btn--apply"
                      href="https://jobs.lever.co/siteground/1cd0d828-8ce6-4774-8117-64f5d57681f2/apply"
                      target="_blank"
                    >
                      Apply For This Job
                    </a>
                  </div>
                </div>

                <div
                  id="senior-legal-advisor-attorney-at-law-sofia"
                  className="job wow fadeInUp"
                  data-wow-delay="0.3s"
                  data-location="sofia"
                >
                  <div className="job__header">
                    <div>
                      <div className="job__title">
                        <h4>Senior Legal Advisor/Attorney-at-Law</h4>
                        <div className="job__link">
                          <input
                            type="text"
                            name="copy-95584271-7f58-4b2d-959c-0e45940d71c4"
                            value="https://careers.siteground.com/#senior-legal-advisor-attorney-at-law-sofia"
                            className="copy-link hidden-input"
                          />
                          <button
                            id="copy-95584271-7f58-4b2d-959c-0e45940d71c4"
                            className="copy-button"
                          >
                            <span className="tooltip-text">
                              Copy to clipboard
                            </span>
                            Get Link
                          </button>
                        </div>
                      </div>
                      <span className="job__location">Sofia</span>
                    </div>
                    <span className="btn btn--details">View Details</span>
                    <span className="btn btn--details btn--details--active">
                      Close Details
                    </span>
                  </div>

                  <div className="job__content">
                    <h5>YOUR ROLE:</h5>
                    <ul>
                      <li>
                        Due to the rapid growth and expansion of company
                        operations, currently, we are looking for an experienced
                        and highly skilled
                        <b>Senior Legal Advisor/Attorney-at-Law</b>
                        to join our team of dedicated professionals in our Sofia
                        office.
                      </li>
                    </ul>
                    <h5>YOUR RESPONSIBILITIES:</h5>
                    <ul>
                      <li>
                        Providing general day to day support to the management
                        in managing the corporate affairs of the SiteGround
                        Group and its subsidiaries in Bulgaria, USA, UK, and
                        Spain;
                      </li>
                      <li>
                        Drafting, reviewing, and negotiating different types of
                        agreements, incl. IT/outsourcing agreements;
                      </li>
                      <li>
                        Preparing statements, minutes, reports, internal
                        policies, procedures, etc.;
                      </li>
                      <li>Advising on general company’s matters;&nbsp;</li>
                      <li>
                        Providing&nbsp; the full range of legal services which
                        apply to M&amp;A transactions;
                      </li>
                      <li>
                        Continuously monitoring compliance with statutory
                        obligations and advising management accordingly;
                      </li>
                      <li>
                        Responding to ad hoc queries to include identification,
                        analysis, and evaluation of risks in order to provide
                        appropriate legal solutions.
                      </li>
                    </ul>
                    <h5>OUR EXPECTATIONS:</h5>
                    <ul>
                      <li>Master’s Degree in Law;</li>
                      <li>
                        At least 5 years experience in the area of civil and
                        corporate law;
                      </li>
                      <li>
                        Еxcellent knowledge of Bulgarian civil and commercial
                        law;
                      </li>
                      <li>
                        Excellent command of English language (written and
                        spoken);
                      </li>
                      <li>Strong English-language legal drafting skills;</li>
                      <li>Superior problem-solving skills;&nbsp;</li>
                      <li>Strong communication and negotiation skills;</li>
                      <li>Superior analytical and writing skills;</li>
                      <li>Strong organizational and time management skills;</li>
                      <li>Detail-oriented.</li>
                    </ul>
                    <h5>GREAT ADVANTAGE WILL BE:</h5>
                    <ul>
                      <li>
                        Additional specialization(s) in international law;
                      </li>
                      <li>Experience in IT services industry;</li>
                      <li>Experience with foreign jurisdictions.</li>
                    </ul>
                    <h5>WHAT WE OFFER:</h5>
                    <ul>
                      <li>Attractive salary with achievement bonus;</li>
                      <li>Opportunity for personal and professional growth;</li>
                      <li>Fast-paced and constantly changing environment;</li>
                      <li>
                        A diverse team of passionate and self-motivated
                        professionals;
                      </li>
                      <li>
                        Friendly company culture built entirely around people's
                        happiness;
                      </li>
                      <li>
                        Excellent working conditions with lots of benefits;
                      </li>
                      <li>Free Meals from Monday to Friday in the office;</li>
                      <li>
                        Carefully designed office environment to stimulate your
                        productivity, including spacious game room;
                      </li>
                      <li>Reduced working hours every Friday.</li>
                    </ul>

                    <a
                      className="btn btn--apply"
                      href="https://jobs.lever.co/siteground/95584271-7f58-4b2d-959c-0e45940d71c4/apply"
                      target="_blank"
                    >
                      Apply For This Job
                    </a>
                  </div>
                </div>

                <div
                  id="tax-expert-sofia"
                  className="job wow fadeInUp"
                  data-wow-delay="0.5s"
                  data-location="sofia"
                >
                  <div className="job__header">
                    <div>
                      <div className="job__title">
                        <h4>Tax Expert</h4>
                        <div className="job__link">
                          <input
                            type="text"
                            name="copy-08c9b9b5-c1d2-41db-9cbe-e282654d00a4"
                            value="https://careers.siteground.com/#tax-expert-sofia"
                            className="copy-link hidden-input"
                          />
                          <button
                            id="copy-08c9b9b5-c1d2-41db-9cbe-e282654d00a4"
                            className="copy-button"
                          >
                            <span className="tooltip-text">
                              Copy to clipboard
                            </span>
                            Get Link
                          </button>
                        </div>
                      </div>
                      <span className="job__location">Sofia</span>
                    </div>
                    <span className="btn btn--details">View Details</span>
                    <span className="btn btn--details btn--details--active">
                      Close Details
                    </span>
                  </div>

                  <div className="job__content">
                    <h5>YOUR ROLE:</h5>
                    <ul>
                      <li>
                        Due to the rapid growth and expansion of company
                        operations, currently, we are looking for an experienced
                        and highly skilled
                        <b>Tax Expert</b> to join our team of dedicated
                        professionals in our Sofia office. As a{" "}
                        <b>Tax Expert, </b>you will be responsible for
                        performing analyzes of financial information and
                        analyzing the processes concerning the tax policy and
                        cases of the Company and its counterparties. You will be
                        controlling and participating in the preparation of
                        declarations and various types of tax reports and
                        analyses, making proposals for implementation or change
                        in tax policy, including for contractors of the Company.
                      </li>
                    </ul>
                    <h5>YOUR RESPONSIBILITIES:</h5>
                    <ul>
                      <li>
                        Assist the Tax Manager and control the preparation of
                        all tax returns and other tax documents of the Company
                        and its counterparties;
                      </li>
                      <li>
                        Monitor and guarantee the timely submission of tax
                        returns and other tax documents of the Company and its
                        counterparties;
                      </li>
                      <li>
                        Monitor and inform about changes in European and global
                        tax legislation regarding the taxation of web services;
                      </li>
                      <li>
                        Determine the tax risk and controls and minimize it
                        through cooperation with the Legal Department at the
                        stage of negotiations and preparation of contracts;
                      </li>
                      <li>
                        Make proposals and implement changes in taxation
                        processes;
                      </li>
                      <li>
                        Maintain effective control over the tax processes taking
                        place in the Company and its counterparties;
                      </li>
                      <li>
                        Participate in conducting the annual audits of the
                        Company and its contractors;
                      </li>
                      <li>
                        Assist in preparing opinions to clients of
                        counterparties in connection with their issues related
                        to taxes when invoicing services;
                      </li>
                      <li>
                        Give opinions on tax cases that have arisen in the
                        course of the operational activity of the Company.
                      </li>
                    </ul>
                    <h5>OUR EXPECTATIONS:</h5>
                    <ul>
                      <li>
                        At least 3 years of experience in the field of tax
                        legislation;
                      </li>
                      <li>Fluent English (both written and spoken);</li>
                      <li>
                        Computer literacy (MS Word, Excel, Internet, etc.);
                      </li>
                      <li>
                        Еxcellent knowledge of tax legislation and strong
                        accounting background;
                      </li>
                      <li>
                        Great communication skills, organizational skills, and
                        strong analytical and problem-solving skills;
                      </li>
                      <li>
                        Results-oriented person and be an engaging teammate.
                      </li>
                    </ul>
                    <h5>WHAT WE OFFER:</h5>
                    <ul>
                      <li>Attractive salary with achievement bonus;</li>
                      <li>Opportunity for personal and professional growth;</li>
                      <li>Fast-paced and constantly changing environment;</li>
                      <li>
                        A diverse team of passionate and self-motivated
                        professionals;
                      </li>
                      <li>
                        A friendly company culture built entirely around
                        people's happiness;
                      </li>
                      <li>
                        Excellent working conditions with lots of benefits;
                      </li>
                      <li>Free Meals from Monday to Friday in the office;</li>
                      <li>
                        Carefully designed office environment to stimulate your
                        productivity, including spacious game room;
                      </li>
                      <li>Reduced working hours every Friday.</li>
                    </ul>

                    <a
                      className="btn btn--apply"
                      href="https://jobs.lever.co/siteground/08c9b9b5-c1d2-41db-9cbe-e282654d00a4/apply"
                      target="_blank"
                    >
                      Apply For This Job
                    </a>
                  </div>
                </div>

                <p className="no-jobs-found">
                  There are no jobs available for the selected region!
                </p>
              </div>

              <div
                id="web-design"
                className="department"
                data-department="web-design"
              >
                <h3>Web Design</h3>

                <div
                  id="motion-graphic-designer-sofia"
                  className="job wow fadeInUp"
                  data-wow-delay="0.1s"
                  data-location="sofia"
                >
                  <div className="job__header">
                    <div>
                      <div className="job__title">
                        <h4>Motion Graphic Designer</h4>
                        <div className="job__link">
                          <input
                            type="text"
                            name="copy-7d729612-59c6-4145-9f1f-e5e390fc97a2"
                            value="https://careers.siteground.com/#motion-graphic-designer-sofia"
                            className="copy-link hidden-input"
                          />
                          <button
                            id="copy-7d729612-59c6-4145-9f1f-e5e390fc97a2"
                            className="copy-button"
                          >
                            <span className="tooltip-text">
                              Copy to clipboard
                            </span>
                            Get Link
                          </button>
                        </div>
                      </div>
                      <span className="job__location">Sofia</span>
                    </div>
                    <span className="btn btn--details">View Details</span>
                    <span className="btn btn--details btn--details--active">
                      Close Details
                    </span>
                  </div>

                  <div className="job__content">
                    <h5>Your Role:</h5>
                    <ul>
                      <li>
                        Due to the rapid growth and expansion of company
                        operations, currently, we are looking for more people to
                        join our team as
                        <b>Motion Graphic Designer</b>.
                      </li>
                    </ul>
                    <h5>Your Responsibilities:</h5>
                    <ul>
                      <li>
                        Design cutting edge motion graphics using variety of
                        software to bring our videos to life - some may be
                        integrated overlays with live action, and others may be
                        full-scale animated videos;
                      </li>
                      <li>
                        Ability to comprehend and uphold brand style guidelines,
                        producing work of a suitable style;
                      </li>
                      <li>Assist in designing and creating storyboards;</li>
                      <li>
                        Assist in selecting appropriate audio, graphic, and
                        animation styles for the project;
                      </li>
                      <li>Conceptualize and pitch videos to the team;</li>
                      <li>
                        Encode, convert and edit raw videos and add
                        effects/elements to enhance motion graphics;
                      </li>
                      <li>
                        Design promotional materials for the company’s online
                        marketing campaigns;
                      </li>
                      <li>
                        Edit and create long-form video content utilizing,
                        original footage, CG animations, stock footage, and
                        in-house graphics;
                      </li>
                      <li>
                        Keep abreast of advancements in animation as well as new
                        technologies and techniques, latest and greatest trends
                        in production design to deliver cutting edge work.
                      </li>
                    </ul>
                    <h5>Our Expectations:</h5>
                    <ul>
                      <li>3+ years experience as a Motion Graphic Designer;</li>
                      <li>
                        Drawing talent and skills both by hand and digital pen
                        is a must;
                      </li>
                      <li>
                        Excellent knowledge of Adobe Creative Suite - After
                        Effects,&nbsp; Premiere Pro as well as Photoshop and
                        Illustrator;
                      </li>
                      <li>
                        Strong design portfolio highlighting motion graphics,
                        illustrations, and examples of creative excellence;
                      </li>
                      <li>Good command of English;</li>
                      <li>Strong communication skills;</li>
                      <li>Great attention to detail;</li>
                      <li>Ability to give, receive and act upon feedback;</li>
                      <li>Good time management and multitasking skills.</li>
                    </ul>
                    <h5>Great advantage will be:</h5>
                    <ul>
                      <li>Experience with video shooting;&nbsp;</li>
                      <li>
                        Experience editing various video projects and inserting
                        sound effects, music and transitions;&nbsp;
                      </li>
                      <li>
                        Experience with micro-interactions and animations for
                        web.
                      </li>
                    </ul>
                    <h5>What we offer:</h5>
                    <ul>
                      <li>Working with the latest technologies;</li>
                      <li>Attending IT conferences worldwide;</li>
                      <li>Competitive salary with achievement bonus;</li>
                      <li>Opportunity for personal and professional growth;</li>
                      <li>Fast-paced and constantly changing environment;</li>
                      <li>
                        Young and diverse team of passionate and self-motivated
                        professionals;
                      </li>
                      <li>
                        Friendly company culture built entirely around people's
                        happiness;
                      </li>
                      <li>
                        Excellent working conditions with lots of benefits;
                      </li>
                      <li>Free Meals from Monday to Friday in the office;</li>
                      <li>
                        Carefully designed office environment to stimulate your
                        productivity, including spacious game room;
                      </li>
                      <li>Reduced working hours every Friday.</li>
                    </ul>

                    <Link
                      className="btn btn--apply"
                      to="/job-details"
                      target="_blank"
                    >
                      Apply For This Job
                    </Link>
                  </div>
                </div>

                <p className="no-jobs-found">
                  There are no jobs available for the selected region!
                </p>
              </div>

              <div
                id="product-development"
                className="department"
                data-department="product-development"
              >
                <h3>Product Development</h3>

                <div
                  id="product-owner-e-commerce-solution-sofia"
                  className="job wow fadeInUp"
                  data-wow-delay="0.1s"
                  data-location="sofia"
                >
                  <div className="job__header">
                    <div>
                      <div className="job__title">
                        <h4>Product Owner (e-commerce solution)</h4>
                        <div className="job__link">
                          <input
                            type="text"
                            name="copy-f7f15061-9210-4dc0-a23c-7dae8e0dbc7a"
                            value="https://careers.siteground.com/#product-owner-e-commerce-solution-sofia"
                            className="copy-link hidden-input"
                          />
                          <button
                            id="copy-f7f15061-9210-4dc0-a23c-7dae8e0dbc7a"
                            className="copy-button"
                          >
                            <span className="tooltip-text">
                              Copy to clipboard
                            </span>
                            Get Link
                          </button>
                        </div>
                      </div>
                      <span className="job__location">Sofia</span>
                    </div>
                    <span className="btn btn--details">View Details</span>
                    <span className="btn btn--details btn--details--active">
                      Close Details
                    </span>
                  </div>

                  <div className="job__content">
                    <h5>YOUR ROLE:</h5>
                    <ul>
                      <li>
                        We are looking for a <b>Product Owner</b> for an
                        exciting new project:<b> an e-commerce solution</b> that
                        will allow our clients to easily set up their own online
                        stores. As a Product Owner, you will be responsible for
                        creating the user stories and writing the requirements
                        for the features on our new solution and be part of a
                        fast-paced development process, following the best
                        practices in the agile methodology.&nbsp;
                      </li>
                    </ul>
                    <h5>YOUR RESPONSIBILITIES:</h5>
                    <ul>
                      <li>
                        Perform the preliminary business research, in relation
                        with each feature that need to be developed;
                      </li>
                      <li>
                        Define the business logic and objectives for the
                        development of the features of our e-commerce solution;
                      </li>
                      <li>
                        Prepare documentation related to the project: user
                        stories, requirements specifications, acceptance
                        criteria, meeting agendas, etc.;
                      </li>
                      <li>
                        Create the texts required for the user interfaces that
                        are part of the project;
                      </li>
                      <li>
                        Work with designers to create user-friendly interfaces;
                      </li>
                      <li>
                        Work with all departments and external parties involved
                        for the successful implementation of the project:
                        developers, designers, QA, marketing team, billing,
                        server administrators, partner institutions, etc.
                      </li>
                    </ul>
                    <h5>OUR EXPECTATIONS:</h5>
                    <ul>
                      <li>
                        At least 1 year of experience on a similar position in
                        e-commerce related projects;
                      </li>
                      <li>
                        Knowledge in gathering and processing software
                        requirements;
                      </li>
                      <li>
                        Background with JIRA and agile software methodologies;
                      </li>
                      <li>
                        Great communication skills to transfer knowledge between
                        the development and the domain teams;
                      </li>
                      <li>Strong analytical and problem-solving skills;</li>
                      <li>Fluent English (both written and spoken);</li>
                      <li>Results-oriented person.</li>
                    </ul>
                    <h5>WHAT WE OFFER:</h5>
                    <ul>
                      <li>Attractive salary with achievement bonus;</li>
                      <li>Opportunity for personal and professional growth;</li>
                      <li>Fast-paced and constantly changing environment;</li>
                      <li>
                        A diverse team of passionate and self-motivated
                        professionals;
                      </li>
                      <li>
                        Friendly company culture built entirely around people's
                        happiness;
                      </li>
                      <li>
                        Excellent working conditions with lots of benefits;
                      </li>
                      <li>Free Meals from Monday to Friday in the office;</li>
                      <li>
                        Carefully designed office environment to stimulate your
                        productivity, including spacious game room;
                      </li>
                      <li>Reduced working hours every Friday.</li>
                    </ul>

                    <Link
                      className="btn btn--apply"
                      to="/job-details"
                      target="_blank"
                    >
                      Apply For This Job
                    </Link>
                  </div>
                </div>

                <div
                  id="product-owner-web-hosting-projects-sofia"
                  className="job wow fadeInUp"
                  data-wow-delay="0.3s"
                  data-location="sofia"
                >
                  <div className="job__header">
                    <div>
                      <div className="job__title">
                        <h4>Product Owner (web hosting projects)</h4>
                        <div className="job__link">
                          <input
                            type="text"
                            name="copy-6f7a2f8c-c2d8-4a25-8802-656b23c01afd"
                            value="https://careers.siteground.com/#product-owner-web-hosting-projects-sofia"
                            className="copy-link hidden-input"
                          />
                          <button
                            id="copy-6f7a2f8c-c2d8-4a25-8802-656b23c01afd"
                            className="copy-button"
                          >
                            <span className="tooltip-text">
                              Copy to clipboard
                            </span>
                            Get Link
                          </button>
                        </div>
                      </div>
                      <span className="job__location">Sofia</span>
                    </div>
                    <span className="btn btn--details">View Details</span>
                    <span className="btn btn--details btn--details--active">
                      Close Details
                    </span>
                  </div>

                  <div className="job__content">
                    <h5>YOUR ROLE:</h5>
                    <ul>
                      <li>
                        We are looking for someone to join the SiteGround{" "}
                        <b>Product Development team</b> as a{" "}
                        <b>Product Owner </b>and be responsible for creating the
                        user stories and writing the requirements for multiple
                        exciting software projects related with the web hosting
                        service we provide.
                      </li>
                    </ul>
                    <h5>YOUR RESPONSIBILITIES:</h5>
                    <ul>
                      <li>
                        Be part of different projects for enhancement in the web
                        systems used by the company customers and employees;
                      </li>
                      <li>
                        Perform preliminary research, in relation with the
                        assigned projects;
                      </li>
                      <li>
                        Define the business logic and objectives for the
                        development of new products, service enhancements, and
                        interface designs;
                      </li>
                      <li>
                        Prepare documentation related to the projects: user
                        stories, requirements specifications, acceptance
                        criteria, meeting agendas, etc.;
                      </li>
                      <li>
                        Create the texts required for the interfaces that are
                        part of the project;
                      </li>
                      <li>
                        Work with designers to create user-friendly interfaces;
                      </li>
                      <li>
                        Work with all departments and external parties involved
                        for the successful implementation of the project:
                        developers, designers, QA, marketing team, billing,
                        server administrators, partner institutions, etc.;
                      </li>
                      <li>
                        Assist in the marketing campaigns for launching and
                        popularizing the new products and services launched;
                      </li>
                      <li>
                        Evaluate the success rate of projects that were
                        performed under your lead.&nbsp;
                      </li>
                    </ul>
                    <h5>OUR EXPECTATIONS:</h5>
                    <ul>
                      <li>
                        At least 1 year of experience in a similar position;
                      </li>
                      <li>
                        Knowledge in gathering and processing software
                        requirements;
                      </li>
                      <li>
                        Background with JIRA and agile software methodologies;
                      </li>
                      <li>
                        Great communication skills to transfer knowledge between
                        the development and the domain teams;
                      </li>
                      <li>Strong analytical and problem-solving skills;</li>
                      <li>Fluent English (both written and spoken);</li>
                      <li>Results-oriented person.</li>
                    </ul>
                    <h5>WHAT WE OFFER:</h5>
                    <ul>
                      <li>Education: intensive training session;</li>
                      <li>Attractive salary with achievement bonus;</li>
                      <li>Opportunity for personal and professional growth;</li>
                      <li>Fast-paced and constantly changing environment;</li>
                      <li>
                        A diverse team of passionate and self-motivated
                        professionals;
                      </li>
                      <li>
                        Friendly company culture built entirely around people's
                        happiness;
                      </li>
                      <li>
                        Excellent working conditions with lots of benefits;
                      </li>
                      <li>Free Meals from Monday to Friday in the office;</li>
                      <li>
                        Carefully designed office environment to stimulate your
                        productivity, including spacious game room;
                      </li>
                      <li>Reduced working hours every Friday.</li>
                    </ul>

                    <Link
                      className="btn btn--apply"
                      to="/job-details"
                      target="_blank"
                    >
                      Apply For This Job
                    </Link>
                  </div>
                </div>

                <p className="no-jobs-found">
                  There are no jobs available for the selected region!
                </p>
              </div>

              <div
                id="information-systems-operations"
                className="department"
                data-department="information-systems-operations"
              >
                <h3>Information Systems (Operations)</h3>

                <div
                  id="senior-qa-engineer-sofia"
                  className="job wow"
                  data-wow-delay="0.1s"
                  data-location="sofia"
                >
                  <div className="job__header">
                    <div>
                      <div className="job__title">
                        <h4>Senior QA Engineer</h4>
                        <div className="job__link">
                          <input
                            type="text"
                            name="copy-94190104-62fc-4c58-85a4-feedde60a45f"
                            value="https://careers.siteground.com/#senior-qa-engineer-sofia"
                            className="copy-link hidden-input"
                          />
                          <button
                            id="copy-94190104-62fc-4c58-85a4-feedde60a45f"
                            className="copy-button"
                          >
                            <span className="tooltip-text">
                              Copy to clipboard
                            </span>
                            Get Link
                          </button>
                        </div>
                      </div>
                      <span className="job__location">Sofia</span>
                    </div>
                    <span className="btn btn--details">View Details</span>
                    <span className="btn btn--details btn--details--active">
                      Close Details
                    </span>
                  </div>

                  <div className="job__content">
                    <h5>Your Role:</h5>
                    <ul>
                      <li>
                        Due to the rapid growth and expansion of company
                        operations, currently we are looking for a{" "}
                        <b>System Test Engineer</b> to join our DevOps team. The
                        System Test Engineer will work on testing proprietary
                        applications and APIs.
                      </li>
                    </ul>
                    <h5>Your Responsibilities:</h5>
                    <ul>
                      <li>
                        Define and execute test cases against system software
                        and APIs;
                      </li>
                      <li>
                        Occasionally assist DevOps with unit-test automation;
                      </li>
                      <li>Create functional tests with unit framework;</li>
                      <li>
                        Automation of setup using Ansible; testing Ansible
                        playbooks;
                      </li>
                      <li>
                        Coordinate testing with your fellow DevOps Engineers and
                        other members of the QA team;
                      </li>
                      <li>Writing declarative pipelines on Jenkins.</li>
                    </ul>
                    <h5>Our Tech Stack:</h5>
                    <ul>
                      <li>Linux</li>
                      <li>Apache/ Nginx exim/ dovecot</li>
                      <li>Prometheus/ Grafana/ Alertmanager</li>
                      <li>Ansible</li>
                      <li>Go lang, Perl, Bash</li>
                      <li>Centos/ RedHat/ Fedora</li>
                      <li>MySQL/ PostgreSQL/ SQLite/ Redis</li>
                      <li>REST API, JSON</li>
                      <li>Jenkins</li>
                    </ul>
                    <h5>Our Expectations:</h5>
                    <ul>
                      <li>
                        Passionate about delivering high quality results, great
                        attention to detail, strong analytical skills;
                      </li>
                      <li>
                        Experience in writing functional tests, test cases and
                        test plans;
                      </li>
                      <li>
                        Good understanding of arrays and hash/dictionaries in
                        programming languages;
                      </li>
                      <li>Experience in working with containers;</li>
                      <li>Experience in working with KVM;</li>
                      <li>
                        Using standard Linux services, managing Linux users,
                        doing server setup and networking;
                      </li>
                      <li>Experience in working with REST API/JSON;</li>
                      <li>Excellent command of Perl, Bash, Go lang;</li>
                      <li>
                        Excellent command of Linux (CentOS/Fedora) and
                        experience in working with Nginx, Apache, named;
                      </li>
                      <li>
                        Good understanding of the RPM package manager, yum/dnf;
                      </li>
                      <li>
                        Experience in working with Prometheus, Grafana,
                        Alertmanager;
                      </li>
                      <li>
                        Experience in working with MySQL, PostgreSQL, SQLite,
                        Redis;
                      </li>
                      <li>
                        Good understanding of Perl or other programming
                        language;
                      </li>
                      <li>Fluency in English.</li>
                    </ul>
                    <h5>What We Offer:</h5>
                    <ul>
                      <li>Education: very strong and detailed training;</li>
                      <li>Working with the latest technologies;</li>
                      <li>Attending IT conferences worldwide;</li>
                      <li>Competitive salary with achievement bonus;</li>
                      <li>Opportunity for personal and professional growth;</li>
                      <li>Fast-paced and constantly changing environment;</li>
                      <li>
                        Young and diverse team of passionate and self-motivated
                        professionals;
                      </li>
                      <li>
                        Friendly company culture built entirely around people's
                        happiness;
                      </li>
                      <li>
                        Excellent working conditions with lots of benefits;
                      </li>
                      <li>
                        Carefully designed office environment to stimulate your
                        productivity, including spacious game room;
                      </li>
                      <li>Reduced working hours every Friday.</li>
                    </ul>

                    <Link
                      className="btn btn--apply"
                      to="/job-details"
                      target="_blank"
                    >
                      Apply For This Job
                    </Link>
                  </div>
                </div>

                <p className="no-jobs-found">
                  There are no jobs available for the selected region!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
