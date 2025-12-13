import React from "react";
import "./Cart.css";

const Cart = ({ 
  cartItems, 
  setCartActive, 
  removeFromCart, 
  updateQuantity,
  total 
}) => {
  return (
    <div className="cart">
      <button onClick={() => setCartActive(false)}>✕ Закрыть</button>
      <h2>Корзина</h2>
      
      {cartItems.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-info">
                <h4>{item.name}</h4>
                <p>{item.price} ₽ × {item.quantity} = {parseInt(item.price) * item.quantity} ₽</p>
                <div className="quantity-controls">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="remove-btn"
                  >
                    Удалить
                  </button>
                </div>
              </div>
            </div>
          ))}
          
          <div className="cart-total">
            <h3>Итого: {total} ₽</h3>
            <button className="checkout-btn">Оформить заказ</button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;