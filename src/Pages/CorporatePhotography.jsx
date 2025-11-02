import "../css/wedding.css";
import { Link } from "react-router-dom";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import SEO from '../components/SEO';


function CorporatePhotography() {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "ImageGallery",
        "name": "Corporate Photography Gallery - Vibes Effect Media",
        "description": "Professional corporate photography services capturing corporate events, celebrations, conferences, and special occasions across Nigeria.",
        "provider": {
            "@type": "ProfessionalService",
            "name": "Vibes Effect Media"
        }
    };
    return (



        <>
            <SEO
                title="Corporate Photography - Capture Every Moment"
                description="Professional corporate photography by Vibes Effect Media. We capture corporate events, celebrations, conferences, and special occasions with elegance and precision across Nigeria."
                keywords="corporate photography Nigeria, corporate event photographer, conference photography, celebration photography, corporate coverage, professional corporate photography"
                url="/gallery/corporate-photography"
                image="/tea.webp"
            structuredData={structuredData}
            />

            <section id="portfolio" className="py-5 hero hero1">
                <div className="container py-5">
                    <div className="row justify-content-center text-center mb-5">
                        <div className="col-md-8">
                            <h2 className="display-5 section-header">Photography</h2>
                        </div>
                    </div>
                </div>
            </section>


            <section className="py-5 text-primary">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            {/* <h2>Photography</h2> */}
                            <p className="text-center">At Vibes Effect Media, we take pride in capturing the energy, connections, and memorable moments that make each conference and corporate event unique. Our team specializes in professional event photography, traveling across the country to document gatherings of all sizes and industries. From intimate leadership retreats to large-scale conventions and trade shows, we bring a detail-oriented and creative approach to every event.</p>
                        </div>
                    </div>
                </div>
            </section>


            <section className="images-display">
                <div>
                    <h2 className="text-center text-primary py-5">International Women's Day</h2>
                    <div className="layout-container container-fluid py-5">
                        {[
                            "/EVENT/IWD/IMG-20250313-WA0024.webp",
                            "/EVENT/IWD/VIB_8844.webp",
                            "/EVENT/IWD/IMG-20250313-WA0012.webp",
                            "/EVENT/IWD/VIB_8870.webp",
                            "/EVENT/IWD/IMG-20250313-WA0007.webp",
                            "/EVENT/IWD/IMG-20250313-WA0006.webp",
                            "/EVENT/IWD/IMG-20250313-WA0029.webp",
                            "/EVENT/IWD/IMG-20250313-WA0021.webp",
                        ]
                            .map((src, i) => (
                                <LazyLoadImage
                                    key={i}
                                    src={src}
                                    alt={`Prado Power Retreat 2025 ${i + 1}`}
                                    className="img-fluid"
                                    effect="blur"
                                />
                            ))}
                    </div>
                </div>
                
                <div>
                    <h2 className="text-center text-primary py-5">Prado Power Retreat</h2>
                    <div className="layout-container container-fluid py-5">
                        {[
                            // "/EVENT/PRADO/VIB_1253.webp",
                            "/EVENT/PRADO/new1.jpg",
                            "/EVENT/PRADO/new3.jpg",
                            "/EVENT/PRADO/new5.jpg",
                            "/EVENT/PRADO/VIB_0839.webp",
                            "/EVENT/PRADO/VIB_0916.webp",
                            "/EVENT/PRADO/VIB_1242.webp",
                            "/EVENT/PRADO/new.jpg",
                            "/EVENT/PRADO/VIB_0844.webp",
                            "/EVENT/PRADO/new2.jpg",
                            "/EVENT/PRADO/VIB_1103.webp",
                            "/EVENT/PRADO/new4.jpg"
                        ]
                            .map((src, i) => (
                                <LazyLoadImage
                                    key={i}
                                    src={src}
                                    alt={`Prado Power Retreat 2025 ${i + 1}`}
                                    className="img-fluid"
                                    effect="blur"
                                />
                            ))}
                    </div>
                </div>

                <div>
                    <h2 className="text-center text-primary py-5">International Tea Festival</h2>
                    <div className="layout-container container-fluid py-5">
                        {[
                            "/tea8.webp",
                            "/tea11.webp",
                            // "/tea6.webp",
                            "/tea10.webp",
                            "/tea2.webp",
                            "/tea12.webp",
                            "/tea1.webp",
                            "/tea9.webp",
                            "/tea7.webp",
                            "/tea4.webp",
                            "/tea5.webp",
                            "/tea3.webp",
                            "/tea13.webp",

                        ]
                            .map((src, i) => (
                                <LazyLoadImage
                                    key={i}
                                    src={src}
                                    alt={`Prado Power Retreat 2025 ${i + 1}`}
                                    className="img-fluid"
                                    effect="blur"
                                />
                            ))}
                    </div>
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

export default CorporatePhotography;