import React, { useState } from "react";
import "./ProductGrid.css";
import ProductCard from "../ProductCard/ProductCard";
import tshirtt from "../Img/tshirtt.svg";
import sweatshirt from "../Img/sweatshirt.svg";
import hat from "../Img/hat.svg";
import keychain from "../Img/keychain.svg";
import shortss from "../Img/shortss.svg";
import yamall from "../Img/yamall.svg";

const products = [
    {
        id: 1,
        name: "Футболка мужская Комары",
        price: "2800",
        oldPrice: "3500",
        discount: "-20%",
        tag: "ХИТ",
        tagColor: "#FF6723",
        image: tshirtt,
    }, 
    {
        id: 2,
        name: "Свитшот женский укороченный Yamal est.2017",
        price: "2700",
        oldPrice: "3000",
        discount: "-10%",
        tag: "ПРЕМИУМ",
        tagColor: "rgb(30, 30, 22)",
        image: sweatshirt,
    }, 
    {
        id: 3,
        name: "Шапка Yamal комбинация с бумбономапша",
        price: "1550",
        tag: "NEW",
        tagColor: "#45B649",
        image: hat,
    }, 
    {
        id: 4,
        name: "Брелок фирменный «Созвездие»",
        price: "640",
        oldPrice: "800",
        discount: "-20%",
        tag: "SALE",
        tagColor: "#FFCA28",
        image: keychain,
    }, 
    {
        id: 5,
        name: "Шорты мужские Yamal",
        price: "3850",
        tag: "NEW",
        tagColor: "#45B649",
        image: shortss,
    }, 
    {
        id: 6,
        name: "Сертификат Yamal 10000",
        price: "10000",
        tag: "ПРЕМИУМ",
        tagColor: "rgba(41, 41, 40, 1)",
        image: yamall,
    }, 
];

const ProductGrid = ({ searchTerm }) => {
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="product-grid">
            {filteredProducts.map((product) => (
                <ProductCard key={product.id} {...product}/>
            ))}
        </div>
    );
};

export default ProductGrid;