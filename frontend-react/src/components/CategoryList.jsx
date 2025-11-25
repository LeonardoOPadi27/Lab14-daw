import React, { useEffect, useState } from "react";
import Api from "../Api";
import { Link } from "react-router-dom";

const CategoryList = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    Api.get("/categories").then((res) => setItems(res.data));
  }, []);

  return (
    <div>
      <h2 style={styles.title}>Lista de Categorías</h2>

      <Link to="/categories/new" style={styles.newBtn}>Nueva Categoría</Link>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Nombre</th>
          </tr>
        </thead>

        <tbody>
          {items.map((c) => (
            <tr key={c.id}>
              <td style={styles.td}>{c.id}</td>
              <td style={styles.td}>{c.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  title: { marginBottom: "20px", fontSize: "24px" },
  newBtn: {
    display: "inline-block",
    marginBottom: "15px",
    padding: "10px 15px",
    background: "#16a34a",
    color: "white",
    borderRadius: "5px",
    textDecoration: "none",
  },
  table: {
    width: "60%",
    margin: "0 auto",
    borderCollapse: "collapse",
    background: "white",
  },
  th: {
    background: "#e5e7eb",
    padding: "12px 10px",
    textAlign: "left",
    fontWeight: "bold",
    borderBottom: "2px solid #9ca3af",
  },
  td: {
    padding: "12px 10px",
    borderBottom: "1px solid #d1d5db",
  },
};

export default CategoryList;
