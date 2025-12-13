import React from "react";
import "./FavouriteProductCard.css";

const FavouriteProductCard = ({ 
  name, 
  price, 
  oldPrice, 
  discount, 
  tag, 
  tagColor, 
  image,
  addToCart 
}) => {
  return (
    <div className="favourite-product-card">
      <div className="favourite-product-image-container">
        <img src={image} alt={name} className="favourite-product-image" />
        {tag && (
          <div className="favourite-product-tag" style={{ backgroundColor: tagColor }}>
            {tag}
          </div>
        )}
      </div>

      <div className="favourite-product-info">
        <div className="favourite-product-name">{name}</div>
        <div className="favourite-product-price">
          <span className="favourite-price">{price} ₽</span>
          {oldPrice && (
            <span className="favourite-old-price">{oldPrice} ₽</span>
          )}
        </div>
        <button 
          className="favourite-add-to-cart-btn"
          onClick={addToCart}
        >
          В корзину
        </button>
      </div>
    </div>
  );
};

export default FavouriteProductCard;