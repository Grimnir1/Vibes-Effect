import "../css/wedding.css";
import { Link } from 'react-router-dom';
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import SEO from '../components/SEO';

function Event() {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "ImageGallery",
        "name": "Event Photography Gallery - Vibes Effect Media",
        "description": "Professional event photography services capturing corporate events, celebrations, conferences, and special occasions across Nigeria.",
        "provider": {
            "@type": "ProfessionalService",
            "name": "Vibes Effect Media"
        }
    };
    
    return (
        <>
            <SEO 
                title="Event Photography - Capture Every Moment"
                description="Professional event photography by Vibes Effect Media. We capture corporate events, celebrations, conferences, and special occasions with elegance and precision across Nigeria."
                keywords="event photography Nigeria, corporate event photographer, conference photography, celebration photography, event coverage, professional event photography"
                url="/gallery/event"
                image="/tea.webp"
                structuredData={structuredData}
            />
            <section id="portfolio" className="py-5 hero">
                <div className="container py-5">
                    <div className="row justify-content-center text-center mb-5">
                        <div className="col-md-8">
                            <h2 className="display-5 section-header">Our Event Coverage</h2>
                        </div>
                    </div>
                </div>
            </section>

            <div className="container">
                <p className="lead">
                    From intimate gatherings to grand celebrations, our event photography services ensure that every detail is preserved with elegance and precision. We understand the importance of capturing the atmosphere, emotions, and key moments of your event. Our goal is to create a visual narrative that reflects the energy and significance of your special occasion, allowing you to relive the day through vivid and heartfelt imagery.
                </p>
            </div>

            <section className="text-primary container card-section">
                <div className="event-card hero4">
                    <Link to="/gallery/event/nig-tea-fest" className="event-card-link">
                        <div className="event-card-overlay">
                            <h3 className="event-card-title">Nigerian International Tea Festival</h3>
                            <p className="event-card-description">A celebration of culture, tradition, and community</p>
                            <span className="event-card-cta">View Gallery →</span>
                        </div>
                    </Link>
                </div>
                <div className="event-card hero2">
                    <Link to="/gallery/event/prado-power" className="event-card-link">
                        <div className="event-card-overlay">
                            <h3 className="event-card-title">Prado Power Retreat</h3>
                            <p className="event-card-description">Corporate excellence and team building moments</p>
                            <span className="event-card-cta">View Gallery →</span>
                        </div>
                    </Link>
                </div>
                <div className="event-card hero3">
                    <Link to="/gallery/event/iwd" className="event-card-link">
                        <div className="event-card-overlay">
                            <h3 className="event-card-title">International Women's Day</h3>
                            <p className="event-card-description">Empowering women, celebrating achievements</p>
                            <span className="event-card-cta">View Gallery →</span>
                        </div>
                    </Link>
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
                    <p className="tagline">Vibes Effect Studio – Where energy meets elegance, and every picture tells your story.</p>
                </div>
            </section>
        </>
    );
}

export default Event;
