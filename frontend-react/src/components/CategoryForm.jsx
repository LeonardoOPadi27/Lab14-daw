import React, { useState } from "react";
import Api from "../Api";

const CategoryForm = () => {
  const [name, setName] = useState("");

  const saveCategory = async () => {
    await Api.post("/categories", { name });
    alert("Categoría registrada");
    setName("");
  };

  return (
    <div>
      <h2>Nueva Categoría</h2>

      <input
        type="text"
        placeholder="Nombre categoría"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={saveCategory}>Guardar</button>
    </div>
  );
};

export default CategoryForm;
