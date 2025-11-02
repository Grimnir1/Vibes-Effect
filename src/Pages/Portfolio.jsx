import React from 'react';
import { Link } from 'react-router-dom';
import '../css/portfolio.css';
import SEO from '../components/SEO';

const Portfolio = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Photography Portfolio - Vibes Effect Media",
    "description": "Browse our complete photography portfolio featuring weddings, portraits, corporate headshots, and event coverage.",
    "provider": {
      "@type": "ProfessionalService",
      "name": "Vibes Effect Media"
    }
  };
  
  return (
    <>
      <SEO 
        title="Portfolio - Our Photography Gallery"
        description="Explore Vibes Effect Media's photography portfolio. View our work in wedding photography, portrait sessions, corporate headshots, and event coverage across Nigeria."
        keywords="photography portfolio, wedding gallery, portrait gallery, event photography gallery, Nigerian Photographer portfolio"
        url="/gallery"
        structuredData={structuredData}
      />
      <section 
        id="portfolio" 
        className="py-5 hero d-flex align-items-center justify-content-center"
      >
        <div className="container py-5">
          <div className="row justify-content-center text-center mb-5">
            <h2 className="display-5 section-header">Our Portfolio</h2>
            {/* <p className="lead">We believe that every moment holds a story waiting to be told. With a passion for capturing the essence of life's most cherished occasions, we specialize in portrait, event, and wedding photography, delivering images that are as timeless as the moments they represent.</p> */}
          </div>
        </div>
      </section>
      
      <section 
        className="container-fluid corporate text-light d-flex align-items-center justify-content-center" 
        style={{ minHeight: '40dvh', backgroundColor: '#318FF3' }}
      >
        <div 
          className="d-flex rounded container align-items-center justify-content-center" 
          style={{ minHeight: '50dvh' }}
        >
          <div className="container text-center">
            <h2 className="p-3 main-title">Corporate Headshots</h2>
            <p className="p-3"></p>
            <Link to="/gallery/corporateheadshots" className="portfolio-button">
              Explore
            </Link>
          </div>
        </div>
      </section>
      
      <section 
        className="container-fluid portraits text-light d-flex align-items-center justify-content-center" 
        style={{ minHeight: '40dvh', backgroundColor: '#318FF3' }}
      >
        <div 
          className="d-flex rounded container align-items-center justify-content-center" 
          style={{ minHeight: '50dvh' }}
        >
          <div className="container text-center">
            <h2 className="p-3 main-title">Portrait Photography</h2>
            {/* <p className="p-3">Every Face Tells A Unique Story</p> */}
            <Link to="/gallery/portrait" className="portfolio-button">
              Explore
            </Link>
          </div>
        </div>
      </section>
      
      <section 
        className="container-fluid events text-light d-flex align-items-center justify-content-center" 
        style={{ minHeight: '40dvh', backgroundColor: '#318FF3' }}
      >
        <div 
          className="d-flex rounded container align-items-center justify-content-center" 
          style={{ minHeight: '50dvh' }}
        >
          <div className="container text-center">
            <h2 className="p-3 main-title">Event Photography</h2>
            {/* <p className="p-3"> We Capture The Atmosphere, And the Key Moments of your Events</p> */}
            <Link to="/gallery/event" className="portfolio-button">
              Explore
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Portfolio;