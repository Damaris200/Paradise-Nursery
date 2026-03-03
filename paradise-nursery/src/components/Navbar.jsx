// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>Paradise Nursery</h2>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/plants" style={styles.link}>Plants</Link>
        <Link to="/cart" style={styles.link}>
          Cart ({totalItems})
        </Link>
      </div>
    </nav>
  );
};

const styles = {
  nav: { display: "flex", justifyContent: "space-between", padding: "15px 50px", backgroundColor: "#4CAF50", color: "#fff", alignItems: "center" },
  logo: { margin: 0 },
  links: { display: "flex", gap: "20px" },
  link: { color: "#fff", textDecoration: "none", fontWeight: "bold" }
};

export default Navbar;