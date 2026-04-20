import React from "react";
import "./Product.css";
import ProImage from "../../assets/images/ProImage.webp";

export default function Product() {
  return (
    <section class="product">
      <div class="product-text">
        <h2>A New Standard Of Beauty, On Your Terms</h2>
        <p>
          Traditional beauty products weren't doing us any good. They all tried
          to cover up or change who we are, instead of improving our health and
          giving us glow.
        </p>
        <button>Get Started</button>
      </div>
      <div class="product-img">
        <img src={ProImage} alt="product" />
      </div>
    </section>
  );
}
