// src/pages/ProductListingPage.jsx (UPDATED)
import React from 'react';
import Header from '../components/Header';
import PlantCard from '../components/PlantCard';
import { plantsData } from '../data/plantsData';

const ProductListingPage = () => {
  // Group plants by category
  const categories = plantsData.reduce((acc, plant) => {
    acc[plant.category] = acc[plant.category] || [];
    acc[plant.category].push(plant);
    return acc;
  }, {});

  return (
    <div>
      <Header />
      <main className="container product-page-content">
        <h1>Our Houseplant Collection</h1>
        {Object.entries(categories).map(([category, plants]) => (
          <section key={category} className="product-category">
            <h2>{category}</h2>
            <div className="product-list">
              {plants.map(plant => (
                <PlantCard key={plant.id} plant={plant} />
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
};
export default ProductListingPage;