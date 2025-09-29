// src/components/Header.jsx (UPDATED)
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
// Assuming you are using an icon library like react-icons or a simple text icon

const Header = () => {
  const { totalItems } = useCart();

  return (
    <header className="header">
      <nav>
        <Link to="/" className="nav-link" style={{ fontSize: '1.4em', fontWeight: 'bold' }}>
          Paradise Nursery
        </Link>
        <Link to="/products" className="nav-link">
          Shop
        </Link>
      </nav>
      <Link to="/cart" className="cart-icon">
        {/* Use a proper icon here, e.g., <FaShoppingCart /> */}
        🛒 
        {/* Dynamic Cart Count */}
        {totalItems > 0 && (
            <span className="cart-count">{totalItems}</span>
        )}
      </Link>
    </header>
  );
};
export default Header;