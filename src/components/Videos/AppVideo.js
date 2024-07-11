import React from "react";

export default function AppVideo() {
  return (
    <section className="app-video-area">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="app-video-wrapp">
              <a
                className="play-btn"
                data-fancybox=""
                href="https://www.youtube.com/watch?v=eNrCEqucHb4"
              >
                <i className="fas fa-play"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
