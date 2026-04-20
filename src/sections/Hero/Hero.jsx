import React from "react";
import "./Hero.css";
import Beauty from "../../assets/images/beauty3.jpg";
import Dove from "../../assets/images/dove.png";
import Nivia from "../../assets/images/Nivia.svg";
import Lotus from "../../assets/images/lotus.webp";

export default function Hero() {
  return (
    <section class="hero">
      <div class="hero-text">
        <h1>
          Explore the new <br />
          beauty trends for <br />
          this season
        </h1>
        <p>
          We believe that beauty and health work best when they're supported by
          science.
        </p>
        <button>Get Started</button>
        <div className="hero-text-companies">
          <p>Trusted by 10+ companies worldwide</p>
          <div className="hero-text-companies-img">
            <img src={Dove} alt="Dove" />
            <img src={Nivia} alt="Nivia" />
            <img src={Lotus} alt="Lotus" />
          </div>
        </div>
      </div>
      <div class="hero-img">
        <img src={Beauty} alt="model" />
      </div>
    </section>
  );
}
