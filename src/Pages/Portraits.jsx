import "../css/wedding.css";
import { Link } from 'react-router-dom';
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import SEO from '../components/SEO';

function Portraits() {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "ImageGallery",
        "name": "Portrait Photography Gallery - Vibes Effect Media",
        "description": "Browse our portrait photography portfolio capturing unique stories and emotions. Professional individual and family portrait sessions in Nigeria.",
        "provider": {
            "@type": "ProfessionalService",
            "name": "Vibes Effect Media"
        }
    };
    
    return (
        <>
            <SEO 
                title="Portrait Photography - Capture Your Unique Story"
                description="Explore our portrait photography portfolio. Vibes Effect Media creates visually striking and deeply personal portraits that capture the essence of individuals and families in Nigeria."
                keywords="portrait photography Nigeria, professional portraits, family portraits, individual portraits, portrait photographer, headshot photography"
                url="/gallery/portrait"
                image="/selected1.jpg"
                structuredData={structuredData}
            />
            <section id="portfolio" className="py-5 hero hero1">
                <div className="container py-5">
                    <div className="row justify-content-center text-center mb-5">
                        <div className="col-md-8">
                            {/* <h2 className="display-5 section-header">Portrait Photography</h2> */}
                            <h2 className="display-5 section-header">Headshots</h2>
                        </div>
                    </div>
                </div>
            </section>

            <div className="container">
                <p className="lead text-center">
                    Explore our corporate headshots portfolio, where each image delves into the unique stories and emotions of its subject. Our work aims to capture the essence of individuals, creating portraits that are both visually striking and deeply personal.
                </p>
            </div>

            <section className="images-display">
                <div className="layout-container container-fluid">
                    {[
                        // "/selected1.jpg",
                        // "/CORPORATEHEADSHOTS/BOSS-MANASSEH-PORTRAIT-2a-636b36e2-2500.webp",
                        // "/selected5.jpg",
                        // "/MISS-ADUN-PORTRAIT-3.jpg",
                        // "/t1 (6).jpg",
                        // "/hh (1).jpg",
                        // "/DSC_7906-1.jpg",
                        // "/DSC_7140.jpg",
                        // "/DSC_8530a-30a41397-2500.jpg",
                        // "/index1.webp",
                        // "/selected4.jpg",
                        // "/selected7.jpg",
                        // "/MRS-FOLUKE-OLAJIDE-PORTRAIT-4-35b74d58-1000.webp",
                        // "/MISS-GLORY-PORTAIT-1.webp",
                        // "/VIB_4400.webp",
                        // "/VIB_4422.webp",
                        // "/selected2.jpg",
                        // "/selected3.jpg",
                        // "/selected6.jpg",
                        "/Headshot1.jpg",
                        "/CORPORATEHEADSHOTS/DIMGBAH-JOY-PORTRAIT-3A-4cb7dada-2500.webp",
                        "/Headshot2.jpg",
                        "/Headshot4.jpg",
                        "/CORPORATEHEADSHOTS/MR-ONIFADE-PORTRAIT-3a-6ef9cb71-2500.webp",
                        "/CORPORATEHEADSHOTS/VIB_0816.webp",
                        "/CORPORATEHEADSHOTS/VIB_1151.webp",
                        "/CORPORATEHEADSHOTS/VIB_1140.webp",
                        "/CORPORATEHEADSHOTS/VIB_1175.webp",
                        "/Headshot3.jpg",
                        "/CORPORATEHEADSHOTS/BOSS-MANASSEH-PORTRAIT-2a-636b36e2-2500.webp"



                    ].map((src, index) => (
                        <LazyLoadImage
                            key={index}
                            src={src}
                            alt={`Portrait Image ${index + 1}`}
                            effect="blur"
                            width="100%"
                            height="auto"
                            className="portfolio-img"
                        />
                    ))}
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
                    <p className="tagline">Vibes Effect Studio, Where energy meets elegance, and every picture tells your story.</p>
                </div>
            </section>
        </>
    );
}

export default Portraits;
