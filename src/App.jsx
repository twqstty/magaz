import React, { useState } from "react";
import Header from "./components/Header/Header";
import Promo from "./components/Promo/promo";
import Categories from "./components/Categories/Categories";
import "./App.css";
import ProductGrid from "./components/ProductGrid/ProductGrid";
import Footer from "./components/Footer/Footer";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  return (
    <div className="app">
      <Header onSearch={handleSearch} />
      <Promo />
      <Categories />
      <ProductGrid searchTerm={searchTerm} />
      <Footer />
    </div>
  );
}

export default App;