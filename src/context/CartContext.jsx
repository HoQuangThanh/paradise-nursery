// src/context/CartContext.jsx
import React, { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]); // Array of { id, name, price, quantity }

  // 1. Add/Increase Item
  const addToCart = (plant) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === plant.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === plant.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...plant, quantity: 1 }];
      }
    });
  };

  // 2. Decrease Item Quantity
  const decreaseQuantity = (plantId) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === plantId);

      if (existingItem.quantity === 1) {
        return prevCart.filter(item => item.id !== plantId); // Remove if quantity is 1
      } else {
        return prevCart.map(item =>
          item.id === plantId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }
    });
  };

  // 3. Remove Item
  const removeItem = (plantId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== plantId));
  };

  // 4. Calculate total number of items
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  // 5. Calculate total cost
  const totalCost = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0).toFixed(2);

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      decreaseQuantity,
      removeItem,
      totalItems,
      totalCost
    }}>
      {children}
    </CartContext.Provider>
  );
};