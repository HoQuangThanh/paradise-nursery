// src/components/CartItem.jsx (UPDATED)
import React from 'react';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { addToCart, decreaseQuantity, removeItem } = useCart();
  const { id, name, price, quantity, image } = item;
  const itemTotal = (price * quantity).toFixed(2);

  return (
    <div className="cart-item">
      <div className="cart-item-info">
        <img src={image} alt={name} />
        <div>
          <h4>{name}</h4>
          <p>Unit Price: ${price.toFixed(2)}</p>
        </div>
      </div>

      <div className="cart-quantity-controls">
        <button className="btn-secondary" onClick={() => decreaseQuantity(id)}>-</button>
        <span>{quantity}</span>
        <button className="btn-secondary" onClick={() => addToCart(item)}>+</button>
      </div>

      <p className="cart-total-price">${itemTotal}</p>

      <button 
        className="btn btn-delete" 
        onClick={() => removeItem(id)}
      >
        Delete
      </button>
    </div>
  );
};
export default CartItem;