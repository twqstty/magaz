import React from "react";
import "./ProductGrid.css";
import ProductCard from "../ProductCard/ProductCard";
import tshirtt from "../Img/tshirtt.svg";
import sweatshirt from "../Img/sweatshirt.svg";
import hat from "../Img/hat.svg";
import keychain from "../Img/keychain.svg";
import shortss from "../Img/shortss.svg";
import yamall from "../Img/yamall.svg";
import ii from "../Img/ii.webp";
import nine from "../Img/nine.webp";
import pivo from "../Img/pivo.jpg";
import campus from "../Img/campus.jpg";
import alaska from "../Img/alaska.jpg";
import style from "../Img/style.jpg";


export const products = [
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
    {
        id: 7,
        name: "ТермоКоробка",
        price: "10000",
        tag: "ПРЕМИУМ",
        tagColor: "rgba(41, 41, 40, 1)",
        image: ii,
    },
    {
        id: 8,
        name: "Куртка Женская",
        price: "23000",
        tag: "ПРЕМИУМ",
        tagColor: "rgba(41, 41, 40, 1)",
        image: nine,
    },
    {
        id: 9,
        name: "Футболка Пивозавр",
        price: "2000",
        tag: "New",
        tagColor: "#45B649",
        image: pivo,
    },
    {
        id: 10,
        name: "Adidas Campus",
        price: "22000",
        tag: "SchoolBoy",
        tagColor: "rgb(8, 26, 142)",
        image: campus,
    },
    {
        id: 11,
        name: "Balenciaga Alaska",
        price: "120000",
        tag: "Элит",
        tagColor: "rgb(163, 163, 8)",
        image: alaska,
    },
    {
        id: 12,
        name: "Футболка Style",
        price: "7000",
        tag: "ПРЕМИУМ",
        tagColor: "rgba(41, 41, 40, 1)",
        image: style,
    },
    {
        id: 13,
        name: "Сертификат Yamal 10000",
        price: "10000",
        tag: "ПРЕМИУМ",
        tagColor: "rgba(41, 41, 40, 1)",
        image: yamall,
    },
    {
        id: 14,
        name: "Сертификат Yamal 10000",
        price: "10000",
        tag: "ПРЕМИУМ",
        tagColor: "rgba(41, 41, 40, 1)",
        image: yamall,
    },
    {
        id: 15,
        name: "Сертификат Yamal 10000",
        price: "10000",
        tag: "ПРЕМИУМ",
        tagColor: "rgba(41, 41, 40, 1)",
        image: yamall,
    },
    {
        id: 16,
        name: "Сертификат Yamal 10000",
        price: "10000",
        tag: "ПРЕМИУМ",
        tagColor: "rgba(41, 41, 40, 1)",
        image: yamall,
    },
    {
        id: 17,
        name: "Сертификат Yamal 10000",
        price: "10000",
        tag: "ПРЕМИУМ",
        tagColor: "rgba(41, 41, 40, 1)",
        image: yamall,
    },
    {
        id: 18,
        name: "Сертификат Yamal 10000",
        price: "10000",
        tag: "ПРЕМИУМ",
        tagColor: "rgba(41, 41, 40, 1)",
        image: yamall,
    },
    {
        id: 19,
        name: "Сертификат Yamal 10000",
        price: "10000",
        tag: "ПРЕМИУМ",
        tagColor: "rgba(41, 41, 40, 1)",
        image: yamall,
    },
];

const ProductGrid = ({ searchTerm, addToCart, toggleFavourite, isProductFavourite }) => {
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="product-grid">
            {filteredProducts.map((product) => (
                <ProductCard
                    key={product.id}
                    id={product.id}
                    name={product.name}
                    price={product.price}
                    oldPrice={product.oldPrice}
                    discount={product.discount}
                    tag={product.tag}
                    tagColor={product.tagColor}
                    image={product.image}
                    addToCart={() => addToCart(product)}
                    toggleFavourite={toggleFavourite}
                    isProductFavourite={isProductFavourite}
                />
            ))}
        </div>
    );
};

export default ProductGrid;