import React from "react";

export default function NewsLetterTwo() {
  return (
    <section className="cta-area-four pt-105 pb-105 wow fadeInUp animate__fast">
      <div className="bg-shape">
        <div
          className="shape"
          data-parallax='{"x": 0, "y": 40, "rotateY": 0}'
        ></div>
        <div
          className="shape"
          data-parallax='{"x": 0, "y": 0, "rotateX": 0}'
        ></div>
        <div
          className="shape"
          data-parallax='{"x": 0, "y": 0, "rotateZ": 200}'
        ></div>
        <div
          className="shape"
          data-parallax='{"x": 0, "y": 0, "rotateZ": 100}'
        ></div>
        <div
          className="shape"
          data-parallax='{"x": 0, "y": 0, "rotateY": 200}'
        ></div>
        <div
          className="shape"
          data-parallax='{"x": 0, "y": -40, "rotateY":0}'
        ></div>
        <div
          className="shape"
          data-parallax='{"x": 0, "y": 0, "rotateZ": 100}'
        ></div>
        <div
          className="shape"
          data-parallax='{"x": 0, "y": 0, "rotateY": 0}'
        ></div>
      </div>
      <div className="container">
        <div className="row">
          <div className="col-12 text-center">
            <div className="section-title-center">
              <h2 className="mt-n3 mt-md-n4">Get free for 14 Days</h2>
              <p>
                Aenean amet netus aliquam elit eu, sagittis id natoque id. Purus
                augue fermentum dui aliquam dui vel.
              </p>
            </div>
            <form className="form-group mx-auto mt-0">
              <input type="email" placeholder="Enter your email to book demo" />
              <button type="submit" className="btn btn-red">
                Book A Demo
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
