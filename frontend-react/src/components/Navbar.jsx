import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>Gestión CRUD</div>

      <div style={styles.links}>
        <Link style={styles.link} to="/">Inicio</Link>
        <Link style={styles.link} to="/products">Productos</Link>
        <Link style={styles.link} to="/categories">Categorias</Link>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    width: "100%",
    background: "#1f2937",
    padding: "12px 30px",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  logo: {
    fontSize: "20px",
    fontWeight: "bold"
  },
  links: {
    display: "flex",
    gap: "25px"
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px"
  }
};

export default Navbar;
