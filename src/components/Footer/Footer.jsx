import React from "react";
import "./Footer.css";
import icon1 from "../Img/Vector.svg";
import icon2 from "../Img/catalog.svg";
import icon3 from "../Img/like.svg";
import icon4 from "../Img/cart.svg";
import icon5 from "../Img/account.svg";

const Footer = () => {
  const icons = [icon1, icon2, icon3, icon4, icon5];

  return (
    <div className="footer">
      {icons.map((icon, index) => (
        <img key={index} src={icon} alt={`icon-${index}`} className="footer-icon" />
      ))}
    </div>
  );
};

export default Footer;