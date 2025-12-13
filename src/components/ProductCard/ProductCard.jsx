import React, { useState, useEffect } from "react";
import "./ProductCard.css";
import { FaHeart } from "react-icons/fa";

const ProductCard = ({ 
  id,
  name, 
  price, 
  oldPrice, 
  discount, 
  tag, 
  tagColor, 
  image,
  addToCart,
  toggleFavourite,
  isProductFavourite
}) => {
  const [isFavourite, setIsFavourite] = useState(false);

  useEffect(() => {
    if (isProductFavourite && id) {
      setIsFavourite(isProductFavourite(id));
    }
  }, [id, isProductFavourite]);

  const handleToggleFavourite = () => {
    const product = {
      id,
      name,
      price,
      oldPrice,
      discount,
      tag,
      tagColor,
      image
    };
    
    const newFavouriteState = !isFavourite;
    setIsFavourite(newFavouriteState);
    
    if (toggleFavourite) {
      toggleFavourite(product);
    }
  };

  const handleAddToCart = () => {
    if (addToCart) {
      const product = {
        id,
        name,
        price,
        oldPrice,
        discount,
        tag,
        tagColor,
        image
      };
      addToCart(product);
    }
  };

  const formattedPrice = typeof price === 'string' ? parseInt(price) : price;
  const formattedOldPrice = oldPrice ? (typeof oldPrice === 'string' ? parseInt(oldPrice) : oldPrice) : null;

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
          onClick={handleToggleFavourite}
        >
          <FaHeart />
        </button>
      </div>

      <div className="product-info">
        <div className="product-price">
          <span className="price">{formattedPrice.toLocaleString()} ₽</span>
          {formattedOldPrice && (
            <span className="old-price">{formattedOldPrice.toLocaleString()} ₽</span>
          )}
          {discount && <span className="discount">{discount}</span>}
        </div>
        <div className="product-name">{name}</div>
        <button 
          className="select-btn"
          onClick={handleAddToCart}
        >
          Выбрать
        </button>
      </div>
    </div>
  );
};

export default ProductCard;