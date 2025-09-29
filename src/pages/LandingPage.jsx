// src/pages/LandingPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';

const LandingPage = () => {
  // Define styles for the background and container
  const landingPageStyle = {
    // Set the background image (ensure 'landing-bg.jpg' is in public/images)
    backgroundImage: 'url("/paradise-nursery/images/landing-bg.jpg")', 
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed', // Optional: makes the background scroll with the viewport
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    // We remove the Hero content styling from here as it's now in the Hero component
  };

  return (
    <div style={landingPageStyle}>
      <Hero 
        companyName="Paradise Nursery"
        paragraph="Your online haven for finding the perfect houseplant. We cultivate health, happiness, and greenery in every home. Start growing your jungle today!"
        getStartedLink="/paradise-nursery/products"
      />
    </div>
  );
};
export default LandingPage;