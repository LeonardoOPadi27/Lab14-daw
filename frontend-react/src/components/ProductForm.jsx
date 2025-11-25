import React, { useEffect, useState } from "react";
import Api from "../Api";
import { Link } from "react-router-dom";

const ProductForm = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    Api.get("/categories").then((res) => setCategories(res.data));
  }, []);

  const saveProduct = async () => {
    if (!name || !price || !categoryId) {
      alert("Complete todos los campos");
      return;
    }

    await Api.post("/products", {
      name,
      price,
      category: { id: categoryId },
    });

    alert("Producto registrado");
    setName("");
    setPrice("");
    setCategoryId("");
  };

  return (
    <div style={styles.container}>
      <h2>Registrar Producto</h2>

      <div style={styles.form}>
        <label style={styles.label}>Nombre:</label>
        <input
          style={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label style={styles.label}>Precio:</label>
        <input
          style={styles.input}
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <label style={styles.label}>Categoría:</label>
        <select
          style={styles.input}
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
        >
          <option value="">Seleccione</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <button style={styles.btn} onClick={saveProduct}>Guardar</button>

        <Link to="/products" style={styles.back}>⬅ Volver</Link>
      </div>
    </div>
  );
};

const styles = {
  container: { textAlign: "center", marginTop: "40px" },
  form: {
    width: "350px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  label: { textAlign: "left" },
  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  btn: {
    padding: "10px",
    background: "#2563eb",
    color: "white",
    borderRadius: "5px",
    cursor: "pointer",
  },
  back: { marginTop: "15px", color: "#2563eb" },
};

export default ProductForm;
