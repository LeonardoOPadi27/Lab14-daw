import React, { useEffect, useState } from "react";
import Api from "../Api";
import { useParams, Link } from "react-router-dom";

const ProductEdit = () => {
  const { id } = useParams();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    Api.get("/categories").then((res) => setCategories(res.data));
    Api.get(`/products/${id}`).then((res) => {
      setName(res.data.name);
      setPrice(res.data.price);
      setCategoryId(res.data.category.id);
    });
  }, [id]);

  const updateProduct = async () => {
    await Api.put(`/products/${id}`, {
      name,
      price,
      category: { id: categoryId },
    });

    alert("Producto actualizado");
  };

  return (
    <div style={styles.container}>
      <h2>Editar Producto</h2>

      <div style={styles.form}>
        <label style={styles.label}>Nombre:</label>
        <input style={styles.input} value={name} onChange={(e) => setName(e.target.value)} />

        <label style={styles.label}>Precio:</label>
        <input style={styles.input} value={price} type="number" onChange={(e) => setPrice(e.target.value)} />

        <label style={styles.label}>Categoría:</label>
        <select style={styles.input} value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>

        <button style={styles.btn} onClick={updateProduct}>Actualizar</button>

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

export default ProductEdit;
