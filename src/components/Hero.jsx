// src/components/Hero.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Hero = ({ companyName, paragraph, getStartedLink }) => {
  return (
    // Style applied directly for clarity on the landing page requirements
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh', 
      textAlign: 'center',
      color: 'white', // Text color suitable for a background image
      backgroundImage: 'url(/images/hero-bg.jpg)', // Ensure you have this image in /public/images
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      padding: '20px'
    }}>
      {/* Overlay to make text readable over the background image */}
      <div style={{
          backgroundColor: 'rgba(0, 0, 0, 0.4)',
          padding: '40px',
          borderRadius: '10px'
      }}>
          {/* Company Name */}
          <h1 style={{ fontSize: '3em', marginBottom: '20px' }}>
              {companyName} 🌱
          </h1>

          {/* Paragraph about the company */}
          <p style={{ fontSize: '1.2em', maxWidth: '600px', margin: '0 auto 30px' }}>
              {paragraph}
          </p>

          {/* Get Started Button linking to the product page */}
          <Link to={getStartedLink}>
              <button style={{
                  padding: '10px 30px',
                  fontSize: '1.2em',
                  cursor: 'pointer',
                  backgroundColor: '#4CAF50', // Green color
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  textDecoration: 'none'
              }}>
                  Get Started
              </button>
          </Link>
      </div>
    </div>
  );
};

export default Hero;