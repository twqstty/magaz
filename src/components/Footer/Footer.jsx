import React from "react";
import "./Footer.css";
import icon1 from "../Img/Vector.svg";
import icon2 from "../Img/catalog.svg";
import icon3 from "../Img/like.svg";
import icon4 from "../Img/cart.svg";
import icon5 from "../Img/account.svg";

const Footer = ({ 
  setActiveTab, 
  activeTab, 
  setCartActive, 
  setFavouritesActive,
  setProfileActive,
  cartItems, 
  favouriteItems 
}) => {
  const icons = [icon1, icon2, icon3, icon4, icon5];

  const handleIconClick = (index) => {
    setActiveTab(index);
    
    if (index === 2) {
      // Лайкнутые
      setFavouritesActive(prev => !prev);
      setCartActive(false);
      setProfileActive(false);
    } else if (index === 3) {
      // Корзина
      setCartActive(prev => !prev);
      setFavouritesActive(false);
      setProfileActive(false);
    } else if (index === 4) {
      // Профиль
      setProfileActive(prev => !prev);
      setCartActive(false);
      setFavouritesActive(false);
    } else {
      // Главная или каталог
      setCartActive(false);
      setFavouritesActive(false);
      setProfileActive(false);
    }
  };

  const totalCartItems = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);

  return (
    <div className="footer">
      {icons.map((icon, index) => (
        <div key={index} className="footer-icon-wrapper">
          <img
            src={icon}
            alt={`icon-${index}`}
            className={`footer-icon ${activeTab === index ? "active" : ""}`}
            onClick={() => handleIconClick(index)}
          />
          {index === 2 && favouriteItems.length > 0 && (
            <span className="favourite-count">{favouriteItems.length}</span>
          )}
          {index === 3 && totalCartItems > 0 && (
            <span className="cart-count">{totalCartItems}</span>
          )}
        </div>
      ))}
    </div>
  );
};

export default Footer;