// src/pages/ShoppingCartPage.jsx (UPDATED)
import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import CartItem from '../components/CartItem';
import { useCart } from '../context/CartContext';

const ShoppingCartPage = () => {
  const { cart, totalItems, totalCost } = useCart();

  return (
    <div>
      <Header />
      <main className="container">
        <h1>Shopping Cart</h1>
        {cart.length === 0 ? (
          <p>Your cart is empty. <Link to="/paradise-nursery/products">Start shopping!</Link></p>
        ) : (
          <div>
            <div className="cart-summary">
              <p>Total Plants in Cart: <strong>{totalItems}</strong></p>
              
              <div className="cart-list">
                {cart.map(item => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>
              
              <div className="cart-actions">
                <h2>Total Cost: ${totalCost}</h2>
                <Link to="/paradise-nursery/products">
                  <button className="btn btn-secondary">Continue Shopping</button>
                </Link>
                <button 
                  className="btn btn-primary"
                  onClick={() => alert('Proceeding to Checkout!')}
                >
                  Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
export default ShoppingCartPage;