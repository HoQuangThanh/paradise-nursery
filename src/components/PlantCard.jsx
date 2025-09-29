// src/components/PlantCard.jsx (UPDATED)
import React from 'react';
import { useCart } from '../context/CartContext';

const PlantCard = ({ plant }) => {
  const { addToCart } = useCart();
  const { name, price, image } = plant;

  return (
    <div className="plant-card">
      <img src={image} alt={name} className="plant-card-img" />
      <h3>{name}</h3>
      <p>${price.toFixed(2)}</p>
      <button 
        className="btn btn-primary"
        onClick={() => addToCart(plant)}
      >
        Add to Cart
      </button>
    </div>
  );
};
export default PlantCard;