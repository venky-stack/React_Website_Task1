import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <section class="footer">
      <div class="footer-left">
        <h3>Contact Info</h3>
        <p>Phno: +919848692657</p>
        <p>Email: kanalavenkatesh@kej.in</p>
      </div>

      <div class="footer-links">
        <div>
          <h3>Hot links</h3>
          <a href="#">Home</a>
          <a href="#">Shop</a>
          <a href="#">Blog</a>
          <a href="#">Contact</a>
        </div>
        <div>
          <h3>More info</h3>
          <a href="#">How it works</a>
          <a href="#">About us</a>
          <a href="#">Clinical studies</a>
          <a href="#">Terms & Conditions</a>
        </div>
        <div>
          <h3>Customer care</h3>
          <a href="#">FAQ</a>
          <a href="#">Terms of use</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Discount system</a>
        </div>
      </div>
    </section>
  );
}
