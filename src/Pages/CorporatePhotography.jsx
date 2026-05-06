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
                <div className="layout-container/ container-fluid py-5">
                    {[
                        // "/EVENT/IWD/IMG-20250313-WA0024.webp",
                        // "/tea8.webp",
                        // "/EVENT/PRADO/VIB_1253.webp",
                        // "/tea11.webp",
                        // "/EVENT/IWD/VIB_8844.webp",
                        // "/EVENT/PRADO/new1.jpg",
                        // "/EVENT/IWD/IMG-20250313-WA0012.webp",
                        // "/tea6.webp",
                        // "/EVENT/PRADO/new3.jpg",
                        // "/tea10.webp",
                        // "/EVENT/IWD/VIB_8870.webp",
                        // "/EVENT/PRADO/new5.jpg",
                        // "/EVENT/PRADO/VIB_0839.webp",
                        // "/EVENT/IWD/IMG-20250313-WA0007.webp",
                        // "/EVENT/PRADO/VIB_0916.webp",
                        // "/EVENT/PRADO/VIB_1242.webp",
                        // "/EVENT/IWD/IMG-20250313-WA0006.webp",
                        // "/tea2.webp",
                        // "/tea12.webp",
                        // "/EVENT/PRADO/new.jpg",
                        // "/tea2.webp",
                        // "/EVENT/IWD/IMG-20250313-WA0029.webp",
                        // "/EVENT/PRADO/VIB_0844.webp",
                        // "/tea9.webp",
                        // "/EVENT/IWD/IMG-20250313-WA0021.webp",
                        // "/EVENT/PRADO/new2.jpg",
                        // "/tea7.webp",
                        // "/tea4.webp",
                        // "/tea5.webp",
                        // "/EVENT/PRADO/VIB_1103.webp",
                        // "/EVENT/PRADO/new4.jpg",
                        // "/tea3.webp"
                        
                        // "OUR PORTFILIO (20).jpg",
                        // "OUR PORTFILIO (21).jpg",
                        // "OUR PORTFILIO (22).jpg",
                        // "OUR PORTFILIO (23).jpg",
                        // "OUR PORTFILIO (24).jpg",
                        // "OUR PORTFILIO (25).jpg",
                        // "OUR PORTFILIO (1).jpg",
                        // "OUR PORTFILIO (2).jpg",
                        // "OUR PORTFILIO (3).jpg",
                        // "OUR PORTFILIO (4).jpg",
                        // "OUR PORTFILIO (5).jpg",
                        // "OUR PORTFILIO (6).jpg",
                        // "OUR PORTFILIO (7).jpg",
                        // "OUR PORTFILIO (8).jpg",
                        // "OUR PORTFILIO (9).jpg",
                        // "OUR PORTFILIO (10).jpg",
                        // "OUR PORTFILIO (11).jpg",
                        // "OUR PORTFILIO (12).jpg",
                        // "OUR PORTFILIO (13).jpg",
                        // "OUR PORTFILIO (14).jpg",
                        // "OUR PORTFILIO (15).jpg",
                        // "OUR PORTFILIO (16).jpg",
                        // "OUR PORTFILIO (17).jpg",
                        // "OUR PORTFILIO (18).jpg",
                        // "OUR PORTFILIO (19).jpg",

                        "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778064130/OUR_PORTFILIO_4_pvemyq.jpg",
                        "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778064130/OUR_PORTFILIO_17_orzytd.jpg",
                        "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778064131/OUR_PORTFILIO_15_huye5j.jpg",
                        "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778064132/OUR_PORTFILIO_20_nazw5x.jpg",
                        "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778064134/OUR_PORTFILIO_21_sslmbo.jpg",
                        "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778064134/OUR_PORTFILIO_23_u0neeo.jpg",
                        "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778064135/OUR_PORTFILIO_18_ha7ji5.jpg",
                        "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778064135/OUR_PORTFILIO_14_srjrfq.jpg",
                        "https://res.cloudinary.com/dzdnu1rsc/image/upload/q_auto/f_auto/v1778064136/OUR_PORTFILIO_24_k4beio.jpg"
                    ]

                        .map((src, i) => (
                            <img
                                key={i}
                                src={src}
                                alt={`Corporate Photography ${i + 1}`}
                                className="img-fluid"
                                effect="blur"
                            />
                        ))}
                </div>

                <div className="container text-center text-primary mt-5">
                    <p>Our portfolio highlights the diversity of events we’ve had the privilege to photograph, showcasing everything from keynote speakers, panel discussions, and breakout sessions to networking receptions and award ceremonies. We understand that corporate events are more than just meetings; they’re about fostering relationships, sharing ideas, and celebrating achievements. That’s why we aim to capture the essence of your event while preserving the finer details that often go unnoticed.</p>
                    <p>With years of experience working in fast-paced environments, our team knows how to blend seamlessly into the background to capture candid, authentic moments while still being ready to step in for planned shots when needed. Our use of high-quality Sony cameras and professional-grade equipment ensures crisp, vibrant images that reflect the professionalism and sophistication of your event.</p>
                    <p>By partnering with Vibes Effect Media , you’ll receive a tailored photography experience designed to meet your specific needs. Whether you’re looking to create a visual archive, boost your marketing efforts, or provide attendees with lasting memories, our images will deliver lasting value.</p>
                    <p>Take a look at the conferences and events we’ve captured across the country and see how we can elevate your next event. When you’re ready to work with a dedicated team that understands the importance of exceptional imagery, contact Vibes Effect Media  and let us bring your event to life through our lens.</p>
                </div>


            </section>

            <section className="cta-section">
                <div className="container">
                    <h2>Let's Create Magic</h2>
                    <p>Ready to book your session or ask a question? We're just a click away.</p>
                    <div className="cta-buttons">
                        <Link to="/booking" className="button">Book Now</Link>
                        {/* <Link to="/contact" className="button2">Contact Us</Link> */}
                    </div>
                    <p className="tagline">
                        Vibes Effect Media, Where energy meets elegance, and every picture tells your story.
                    </p>
                </div>
            </section>


        </>
    );
}

export default CorporatePhotography;