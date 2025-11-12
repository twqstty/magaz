import React, { useState } from "react";
import "./ProductCard.css";
import { FaHeart } from "react-icons/fa";

const ProductCard = ({ name, price, oldPrice, discount, tag, tagColor, image }) => {
  const [isFavourite, setIsFavourite] = useState(false);

  const toggleFavourite = () => {
    setIsFavourite(!isFavourite);
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        {tag && (
          <div className="product-tag" style={{ backgroundColor: tagColor }}>
            {tag}
          </div>
        )}
        <img src={image} alt={name} className="product-image" />
        <button
          className={`favorite-btn ${isFavourite ? "active" : ""}`}
          onClick={toggleFavourite}
        >
          <FaHeart />
        </button>
      </div>

      <div className="product-info">
        <div className="product-price">
          <span className="price">{price.toLocaleString()} ₽</span>
          {oldPrice && (
            <span className="old-price">{oldPrice.toLocaleString()} ₽</span>
          )}
          {discount && <span className="discount">{discount}</span>}
        </div>
        <div className="product-name">{name}</div>
        <button className="select-btn">Выбрать</button>
      </div>
    </div>
  );
};

export default ProductCard;