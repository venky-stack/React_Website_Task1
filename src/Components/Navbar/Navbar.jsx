import React from "react";
import "./Navbar.css";
import Logo from "../../assets/images/logo.webp";

export default function Navbar() {
  return (
    <header class="navbar">
      <div class="logo">
        <img src={Logo} alt="Logo" />
        <h4>Acme</h4>
      </div>
      <nav>
        <a href="#">Home</a>
        <a href="#">Shop</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
        <a class="search-icon">🔍</a>
      </nav>
    </header>
  );
}
