import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Api from "../Api";

const ProductList = () => {
  const [items, setItems] = useState([]);

  const loadData = () => {
    Api.get("/products").then((res) => setItems(res.data));
  };

  useEffect(() => {
    loadData();
  }, []);

  const deleteProduct = async (id) => {
    if (window.confirm("¿Seguro que deseas eliminar este producto?")) {
      await Api.delete(`/products/${id}`);
      loadData();
    }
  };

  return (
    <div>
      <h2 style={styles.title}>Lista de Productos</h2>

      <Link to="/products/new" style={styles.newBtn}>Nuevo Producto</Link>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Nombre</th>
            <th style={styles.th}>Precio</th>
            <th style={styles.th}>Categoría</th>
            <th style={styles.th}>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {items.map((p) => (
            <tr key={p.id}>
              <td style={styles.td}>{p.id}</td>
              <td style={styles.td}>{p.name}</td>
              <td style={styles.td}>S/ {p.price}</td>
              <td style={styles.td}>{p.category?.name}</td>
              <td style={styles.td}>
                <Link to={`/products/edit/${p.id}`} style={styles.edit}>Editar</Link>
                <button style={styles.delete} onClick={() => deleteProduct(p.id)}>
                  Eliminar
                </button>
              </td>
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
    background: "#2563eb",
    color: "white",
    borderRadius: "5px",
    textDecoration: "none",
  },
  table: {
    width: "80%",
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
  edit: {
    background: "#f59e0b",
    padding: "6px 10px",
    color: "white",
    borderRadius: "5px",
    marginRight: "10px",
    textDecoration: "none",
  },
  delete: {
    background: "#dc2626",
    padding: "6px 10px",
    color: "white",
    borderRadius: "5px",
    border: "none",
    cursor: "pointer",
  },
};

export default ProductList;
