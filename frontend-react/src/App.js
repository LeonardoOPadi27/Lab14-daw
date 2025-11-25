import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./components/Home";
import CategoryList from "./components/CategoryList";
import ProductEdit from "./components/ProductEdit";
import Footer from "./components/Footer";

import CategoryForm from "./components/CategoryForm";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";

function App() {
  return (
    <Router>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/categories" element={<CategoryList />} />
          <Route path="/categories/new" element={<CategoryForm />} />
          <Route path="/products/edit/:id" element={<ProductEdit />} />


          <Route path="/products" element={<ProductList />} />
          <Route path="/products/new" element={<ProductForm />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
