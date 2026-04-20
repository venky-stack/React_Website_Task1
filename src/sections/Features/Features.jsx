import React from "react";
import "./Features.css";

export default function Features() {
  return (
    <section class="features">
      <h2>We added superfoods to boost benefits</h2>
      <p>
        We've added superfoods to boost benifits in your overall health, mental
        well-being, skin, and hair. Plus, they taste naturally delicius.
      </p>

      <div class="feature-cards">
        <div class="card">
          <h3>Matcha Green Tea</h3>
          <p>
            A potent green tea made from the entire green tea leaf for a
            piethora of antioxidant benefits.
          </p>
        </div>
        <div class="card">
          <h3>Cacao Superfood Power</h3>
          <p>Cacao is a powerhouse of anti-aging and antioxidant properties.</p>
        </div>
        <div class="card">
          <h3>Horsetail a powerful herb</h3>
          <p>
            Has sisca and antioxidant compounds to aid with the synthesis of
            collagon production.
          </p>
        </div>
      </div>
    </section>
  );
}
