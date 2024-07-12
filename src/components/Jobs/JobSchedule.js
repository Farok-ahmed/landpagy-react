import React from "react";

export default function JobSchedule() {
  return (
    <div className="single-sidebar-widget mt-60 widget-border">
      <div className="widget-title">
        <h5>Job Schedule</h5>
      </div>
      <div className="widget-content pt-20 pb-20 pr-20 pl-20">
        <div className="form-check form-check-inline mr-30">
          <input
            className="form-check-input"
            type="radio"
            name="inlineRadioOptions"
            id="fulltime"
            value="option1"
          />
          <label className="form-check-label" for="fulltime">
            Full-time
          </label>
        </div>
        <div className="form-check form-check-inline mr-30">
          <input
            className="form-check-input"
            type="radio"
            name="inlineRadioOptions"
            id="parttime"
            value="option2"
          />
          <label className="form-check-label" for="parttime">
            Part Time
          </label>
        </div>
      </div>
    </div>
  );
}
