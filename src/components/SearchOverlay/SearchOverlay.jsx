import React, { useEffect } from "react";
import "./SearchOverlay.css";
import { products } from "../ProductGrid/ProductGrid";

const SearchOverlay = ({ 
  searchTerm, 
  setSearchActive, 
  addToCart,
  toggleFavourite,
  isProductFavourite 
}) => {

  useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, []);

  const handleClose = () => {
    setSearchActive(false);
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="search-overlay">
      <button className="close-btn" onClick={handleClose}>
        ✕
      </button>

      {searchTerm ? (
        <div className="search-results">
          {filteredProducts.length ? (
            filteredProducts.map((product) => (
              <div key={product.id} className="search-product-item">
                <div className="search-product-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="search-product-info">
                  <div className="search-product-name">{product.name}</div>
                  <div className="search-product-bottom">
                    <div className="search-product-price">{product.price} ₽</div>
                    <div className="searсh-product-oldPrice">{product.oldPrice}</div>
                    <div className="search-product-actions">{product.discount}</div>
                  </div>
                </div>
              </div>
            ))  
          ) : (
            <p className="no-results">Товар не найден</p>
          )}
        </div>
      ) : (
        <div className="search-suggestions">
          <h3>Часто ищут</h3>
          <ul>
            <li onClick={() => setSearchActive(false)}>Футболка</li>
            <li onClick={() => setSearchActive(false)}>Свитшот</li>
            <li onClick={() => setSearchActive(false)}>Шорты</li>
            <li onClick={() => setSearchActive(false)}>Сертификат</li>
            <li onClick={() => setSearchActive(false)}>Шапка</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default SearchOverlay;