// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import LandingPage from './pages/LandingPage';
import ProductListingPage from './pages/ProductListingPage';
import ShoppingCartPage from './pages/ShoppingCartPage';

function App() {
  return (
    <Router>
      <CartProvider>
        <Routes>
          <Route path="/paradise-nursery/" element={<LandingPage />} />
          <Route path="/paradise-nursery/products" element={<ProductListingPage />} />
          <Route path="/paradise-nursery/cart" element={<ShoppingCartPage />} />
        </Routes>
      </CartProvider>
    </Router>
  );
}
export default App;