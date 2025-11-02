import "../css/home.css";
import ServiceHome from "./ServiceHome";
import Testimonials from "./Testimonials";
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

function Home() {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "name": "Vibes Effect Media",
        "image": "https://vibeseffectmedia.com/logo.png",
        "description": "Nigeria's premier corporate visual documentation partner, specializing in professional coverage of corporate events, training programs, CSR initiatives, and brand storytelling.",
        "address": {
            "@type": "PostalAddress",
            "addressCountry": "Nigeria"
        },
        "url": "https://vibeseffectmedia.com",
        "telephone": "+234 812 345 6789",
        "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            "opens": "08:00",
            "closes": "18:00"
        },
        "sameAs": [
            "https://www.instagram.com/vibeseffectstudio/profilecard/?igsh=M3NzeG9ienZvbG9k",
            "https://www.linkedin.com/company/vibes-effect-media/",
            "https://x.com/vibes_effects"
        ],
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Corporate Visual Services",
            "itemListElement": [
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Corporate Events & Conferences",
                        "description": "Professional coverage of board meetings, summits, AGMs, product launches, and corporate conferences with same-day teasers."
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Training & Capacity-Building Programs",
                        "description": "Professional training and capacity-building programs for organizations and individuals"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "CSR & Impact Storytelling",
                        "description": "Professional CSR and impact storytelling services for organizations and individuals"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Corporate Headshots",
                        "description": "Professional corporate headshot photography"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Event Photography",
                        "description": "Corporate and social event photography coverage"
                    }
                }
            ]
        }
    };
    const scrollGallery = (direction) => {
      const scrollContainer = document.getElementById("galleryScroll");
      if (scrollContainer) {
        const scrollAmount = 200; // adjust to your liking
        if (direction === "left") {
          scrollContainer.scrollBy({ left: -scrollAmount, behavior: "smooth" });
        } else {
          scrollContainer.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
      }
    };
    return (
        <>
        <SEO 
            title="Home - Professional Photography Services"
            description="Vibes Effect Media offers professional photography services in Nigeria. Specializing in wedding photography, portrait sessions, corporate headshots, and event coverage. Where Stories Find Their Vibe."
            keywords="photography Nigeria, wedding photographer, portrait photography, corporate headshots, event photography, professional photographer Nigeria, Vibes Effect Media"
            url="/"
            structuredData={structuredData}
        />
        <section className="hero-section" id="home">
            <div className="container">
            <div className="row align-items-center">
                <div className="hero-content">
                <div className="text-light">

                    <h1 className="display-4 mb-4" style={{ width: "50px" }}>
                    Where Stories Find Their Vibe
                    </h1>
                    <div className="d-flex gap-3">
                    <Link to="/contact" className="button rounded-pill">
                        Book a Session
                    </Link>
                    {/* <Link to="/gallery" className="button2 rounded-pill">
                        View Gallery
                    </Link> */}
                    </div>
                </div>
                </div>
            </div>
            </div>
        </section>

        <section>
            <div className="containeri container">
            <div className="left-section">
                <p className="subtitle">GREAT VIBES, GREAT PICTURES</p>
                <p className="description">Every shared moment is a story worth preserving. Vibes Effect Media captures life’s milestones with clarity, emotion, and timeless precision.</p>
                <p className="description">Every story deserves to be told the way it truly feels. With a thoughtful eye and a genuine approach, we capture moments that show your journey, your people, and your progress — just as they are. Because the best stories are the real ones.</p>
                {/* <Link to="/gallery" className="cta-button">
                EXPLORE OUR PORTFOLIO
                </Link> */}
            </div>
            <div className="right-section">
                <div className="image-container">
                <img
                    src="/CORPORATEHEADSHOTS/MR-ONIFADE-PORTRAIT-3a-6ef9cb71-2500.webp"
                    alt="Corporate Headshot Mr. Onifade"
                    className="model-image"
                />
                </div>
            </div>
            </div>
        </section>

        {/* Portfolio Section */}
        <section id="portfolio" className="py-5 text-primary">
            <div className="container py-5">
            <div className="row justify-content-center text-center mb-5">
                <div className="col-md-8">
                <h2 className="display-5 section-header">Our Portfolio</h2>
                <p className="lead">Explore our latest photography projects</p>
                </div>
            </div>
            </div>

            <div className="gallery-wrapper">
            <button
                className="scroll-btn scroll-btn-left"
                onClick={() => scrollGallery("left")}
            >
                <svg viewBox="0 0 24 24">
                <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
                </svg>
            </button>

            <div className="gallery-scroll" id="galleryScroll">
                {[
                { src: "/selected1.jpg", alt: "Wedding Gallery - Gift & Daniel 8" },
                { src: "/MISS-GLORY-PORTAIT-3.jpg", alt: "Portrait Gallery - Miss Glory 3" },
                { src: "/abot.webp", alt: "About Studio Gallery Image" },
                { src: "/tea7.webp", alt: "Internaton tea festival 7" },
                { src: "/portraitsessions.jpg", alt: "Portrait Sessions Gallery" },
                { src: "/VIB_4400.webp", alt: "Studio Portrait VIB 4400" },
                // { src: "/x7pfvyv5.webp", alt: "Creative Portrait x7pfvyv5" },
                { src: "/CORPORATEHEADSHOTS/VIB_1140.webp", alt: "Corporate Headshot VIB 1140" },
                { src: "/CORPORATEHEADSHOTS/DIMGBAH-JOY-PORTRAIT-3A-4cb7dada-2500.webp", alt: "Corporate Headshot Dimgbah Joy" },
                { src: "/CORPORATEHEADSHOTS/16-3ae66cc0-2500.webp", alt: "Corporate headshot" },
                { src: "/WISEST1.webp", alt: "Wedding Gallery - Esther & Wisdom 1" },
                { src: "/tea9.webp", alt: "Wedding Gallery - Pal 4" },
                { src: "/index1.webp", alt: "Portrait Index 1" },
                { src: "/MISS-GLORY-PORTAIT-2.jpg", alt: "Gallery Image 12" },
                { src: "/MRS-FOLUKE-OLAJIDE-PORTRAIT-4-35b74d58-1000.webp", alt: "Gallery Image 13" },
                { src: "/tea6.webp", alt: "Gallery Image 14" },
                ].map((img, i) => (
                <div className="gallery-item" key={i}>
                    <img src={img.src} alt={img.alt} loading="lazy" />
                </div>
                ))}
            </div>

            <button
                className="scroll-btn scroll-btn-right"
                onClick={() => scrollGallery("right")}
            >
                <svg viewBox="0 0 24 24">
                <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                </svg>
            </button>
            </div>

            <div className="d-flex justify-content-center mt-4">
            {/* <Link to="/gallery" className="button">
                View Full Portfolio
            </Link> */}
            </div>
        </section>

                <ServiceHome />
                <Testimonials />

        <section className="cta-section">
            <div className="container">
            <h2>Let's Create Magic</h2>
            <p>Ready to book your session or ask a question? We're just a click away.</p>
            <div className="cta-buttons">
                <Link to="/booking" className="button">Book Now</Link>
                <Link to="/contact" className="button2">Contact Us</Link>
            </div>
            <p className="tagline">
                Vibes Effect Studio, Where energy meets elegance, and every picture tells your story.
            </p>
            </div>
        </section>
        </>
    );
    };

export default Home;
