import "../css/wedding.css";
import { Link } from "react-router-dom";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import SEO from '../components/SEO';

function CorporateHeadshots() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "name": "Corporate Headshots Gallery - Vibes Effect Media",
    "description": "Professional corporate headshot photography for businesses and professionals in Nigeria. High-quality headshots that enhance your professional image.",
    "provider": {
      "@type": "ProfessionalService",
      "name": "Vibes Effect Media"
    }
  };
  
  return (
    <>
      <SEO 
        title="Corporate Headshots - Professional Business Photography"
        description="Professional corporate headshot photography by Vibes Effect Media. High-quality business headshots for executives, professionals, and corporate teams in Nigeria."
        keywords="corporate headshots Nigeria, professional headshots, business photography, executive portraits, corporate photography, LinkedIn headshots"
        url="/gallery/corporateheadshots"
        image="/CORPORATEHEADSHOTS/MR-ONIFADE-PORTRAIT-3a-6ef9cb71-2500.webp"
        structuredData={structuredData}
      />
      <section id="portfolio" className="py-5 hero hero1">
        <div className="container py-5">
          <div className="row justify-content-center text-center mb-5">
            <div className="col-md-8">
              <h2 className="display-5 section-header">Corporate Headshots</h2>
            </div>
          </div>
        </div>
      </section>

      <section className="images-display">
        <div className="layout-container container-fluid">
            
          <LazyLoadImage
            src="/CORPORATEHEADSHOTS/MR-ONIFADE-PORTRAIT-3a-6ef9cb71-2500.webp"
            alt="Professional headshot of Mr. Onifade"
            effect="blur"
          />
          <LazyLoadImage
            src="/CORPORATEHEADSHOTS/BOSS-MANASSEH-PORTRAIT-2a-636b36e2-2500.webp"
            alt="Professional headshot of Boss Manasseh"
            effect="blur"
          />
          <LazyLoadImage
            src="/CORPORATEHEADSHOTS/16-3ae66cc0-2500.webp"
            alt="Corporate headshot"
            effect="blur"
          />
          <LazyLoadImage
            src="/CORPORATEHEADSHOTS/VIB_1175.webp"
            alt="Professional portrait photography"
            effect="blur"
          />
          <LazyLoadImage
            src="/CORPORATEHEADSHOTS/VIB_1140.webp"
            alt="Business headshot"
            effect="blur"
          />
          <LazyLoadImage
            src="/CORPORATEHEADSHOTS/VIB_1151.webp"
            alt="Professional corporate portrait"
            effect="blur"
          />
          <LazyLoadImage
            src="/CORPORATEHEADSHOTS/VIB_0816.webp"
            alt="Business professional headshot"
            effect="blur"
          />
          <LazyLoadImage
            src="/CORPORATEHEADSHOTS/DIMGBAH-JOY-PORTRAIT-3A-4cb7dada-2500.webp"
            alt="Professional headshot of Dimgbah Joy"
            effect="blur"
          />
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>Let's Create Magic</h2>
          <p>Ready to book your session or ask a question? We're just a click away.</p>
          <div className="cta-buttons">
            <Link to="/booking" className="button">Book Now</Link>
            <Link to="/contact" className="button2">Contact Us</Link>
          </div>
          <p className="tagline">
            Vibes Effect Studio – Where energy meets elegance, and every picture tells your story.
          </p>
        </div>
      </section>
    </>
  );
}

export default CorporateHeadshots;
