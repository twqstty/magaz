import React, { useState } from "react";
import Header from "./components/Header/Header";
import Promo from "./components/Promo/promo";
import Categories from "./components/Categories/Categories";
import ProductGrid from "./components/ProductGrid/ProductGrid";
import Footer from "./components/Footer/Footer";
import SearchOverlay from "./components/SearchOverlay/SearchOverlay";
import Cart from "./components/Cart/Cart";
import Favourites from "./components/Favourites/Favourites";
import Profile from "./components/Profile/Profile";
import "./App.css";

function App() {
  const [searchActive, setSearchActive] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [cartActive, setCartActive] = useState(false);
  const [favouritesActive, setFavouritesActive] = useState(false);
  const [profileActive, setProfileActive] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [favouriteItems, setFavouriteItems] = useState([]);
  const [activeTab, setActiveTab] = useState(0);

  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseInt(item.price) || 0;
      return total + (price * item.quantity);
    }, 0);
  };

  const toggleFavourite = (product) => {
    setFavouriteItems(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.filter(item => item.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  };

  const isProductFavourite = (productId) => {
    return favouriteItems.some(item => item.id === productId);
  };

  return (
    <div className="app">
      <Header
        setSearchActive={setSearchActive}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      {searchActive && (
        <SearchOverlay
          searchTerm={searchTerm}
          setSearchActive={setSearchActive}
          addToCart={addToCart}
          toggleFavourite={toggleFavourite}
          isProductFavourite={isProductFavourite}
        />
      )}

      {cartActive && (
        <Cart
          cartItems={cartItems}
          setCartActive={setCartActive}
          removeFromCart={removeFromCart}
          updateQuantity={updateQuantity}
          total={calculateTotal()}
        />
      )}

      {favouritesActive && (
        <Favourites
          favouriteItems={favouriteItems}
          setFavouritesActive={setFavouritesActive}
          addToCart={addToCart}
        />
      )}

      {profileActive && (
        <Profile
          setProfileActive={setProfileActive}
        />
      )}

      {!searchActive && !cartActive && !favouritesActive && !profileActive && (
        <>
          <Promo />
          <Categories />
          <ProductGrid 
            searchTerm=""
            addToCart={addToCart}
            toggleFavourite={toggleFavourite}
            isProductFavourite={isProductFavourite}
          />
        </>
      )}

      <Footer 
        setActiveTab={setActiveTab}
        activeTab={activeTab}
        setCartActive={setCartActive}
        setFavouritesActive={setFavouritesActive}
        setProfileActive={setProfileActive}
        cartItems={cartItems}
        favouriteItems={favouriteItems}
      />
    </div>
  );
}

export default App;