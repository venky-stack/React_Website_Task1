import React from "react";
import "./Testimonials.css";
import TestImage1 from "../../assets/images/TestImage1.jpg";
import TestImage2 from "../../assets/images/TestImage2.jpg";
import TestImage3 from "../../assets/images/TestImage3.jpg";

export default function Testimonials() {
  return (
    <section class="testimonials">
      <h2>Client testimonials</h2>
      <div class="testimonial-box">
        <div class="testimonial">
          <img src={TestImage1} alt="TestImage2" />
          <p>"Amazing experience! My1skin feels fresh and glowing."</p>
          <h4>Martha Smith</h4>
        </div>
        <div class="testimonial">
          <img src={TestImage2} alt="TestImage2" />
          <p>"Genius products. I noticed results within a month!"</p>
          <h4>Alley Holzer</h4>
        </div>
        <div class="testimonial">
          <img src={TestImage3} alt="TestImage3" />
          <p>"Limited skincare! Consistent quality worldwide."</p>
          <h4>Anupaman</h4>
        </div>
      </div>
    </section>
  );
}
