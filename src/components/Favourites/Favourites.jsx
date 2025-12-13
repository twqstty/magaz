import React from "react";
import "./Favourites.css";
import FavouriteProductCard from "../FavouriteProductCard/FavouriteProductCard";

const Favourites = ({ favouriteItems, setFavouritesActive, addToCart }) => {
  const handleClose = () => {
    setFavouritesActive(false);
  };

  return (
    <div className="favourites-overlay">
      <div className="favourites-header">
        <h2>Лайкнутые товары</h2>
        <button className="close-btn" onClick={handleClose}>
          ✕
        </button>
      </div>
      
      {favouriteItems.length === 0 ? (
        <div className="empty-favourites">
          <p>Нет лайкнутых товаров</p>
          <button className="back-btn" onClick={handleClose}>
            Вернуться к покупкам
          </button>
        </div>
      ) : (
        <div className="favourites-content">
          <div className="favourites-grid">
            {favouriteItems.map((product) => (
              <FavouriteProductCard 
                key={product.id} 
                name={product.name}
                price={product.price}
                oldPrice={product.oldPrice}
                discount={product.discount}
                tag={product.tag}
                tagColor={product.tagColor}
                image={product.image}
                addToCart={() => addToCart(product)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Favourites;