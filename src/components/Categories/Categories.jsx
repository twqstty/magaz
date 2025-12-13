import React from "react";
import "./Categories.css";
import yamal from "../Img/yamal.svg";
import tshirt from "../Img/tshirt.svg";
import solo from "../Img/solo.svg";
import shorts from "../Img/shorts.svg";
import jeans from "../Img/jeans.svg";
import yamall from "../Img/yamall.svg";

const categories = [
  { id: 1, name: "Аксессуар", img: yamal},
  { id: 2, name: "Футболки", img: tshirt},
  { id: 3, name: "Толстовки", img: solo},
  { id: 4, name: "Куртки", img: shorts},
  { id: 5, name: "Штаны", img: jeans},
  { id: 6, name: "Сертификаты", img: yamall}
];

const Categories = () => {
  return (
      <div className="categories-container">
        <div className="categories-scroll">
          {categories.map((item) => (
            <div key={item.id} className="category-item">
              <img src={item.img} alt={item.name} className="category-image" />
              <div className="category-name">{item.name}</div>
            </div>
          ))}
        </div>
      </div>
  );
};

export default Categories;
