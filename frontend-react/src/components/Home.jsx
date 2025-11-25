import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Bienvenido al Sistema de Gestión</h1>

      <p style={styles.subtitle}>
        Administra tus productos y categorías de manera sencilla y rápida.
      </p>

      <div style={styles.buttons}>
        <Link style={styles.btnBlue} to="/products">📦 Gestionar Productos</Link>
        <Link style={styles.btnGreen} to="/categories">📂 Gestionar Categorías</Link>
      </div>

      <footer style={styles.footer}>
      </footer>
    </div>
  );
};

const styles = {
  container: { textAlign: "center", marginTop: "40px" },
  title: { fontSize: "32px", fontWeight: "600" },
  subtitle: { fontSize: "18px", color: "#555", marginTop: "10px" },
  buttons: {
    marginTop: "30px",
    display: "flex",
    justifyContent: "center",
    gap: "20px",
  },
  btnBlue: {
    background: "#2563eb",
    color: "white",
    padding: "12px 20px",
    borderRadius: "6px",
    textDecoration: "none",
  },
  btnGreen: {
    background: "#16a34a",
    color: "white",
    padding: "12px 20px",
    borderRadius: "6px",
    textDecoration: "none",
  },
  footer: {
    marginTop: "50px",
    color: "#aaa",
    fontSize: "14px",
  },
};

export default Home;
