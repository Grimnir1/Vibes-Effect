import React from 'react';
import { Link } from 'react-router-dom';
import '../css/services.css';
import SEO from '../components/SEO';

function Services() {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "Service",
        "serviceType": "Corporate Visual Documentation Services",
        "provider": {
            "@type": "ProfessionalService",
            "name": "Vibes Effect Media",
            "description": "Professional corporate visual documentation and storytelling services for businesses and organizations.",
            "address": {
                "@type": "PostalAddress",
                "addressLocality": "Abuja",
                "addressRegion": "FCT",
                "addressCountry": "Nigeria"
            },
            "areaServed": {
                "@type": "Country",
                "name": "Nigeria"
            },
            "url": "https://vibeseffectmedia.com"
        },
        "areaServed": "Nigeria",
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
                        "name": "Project Documentation",
                        "description": "Professional project documentation services for organizations and individuals"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Corporate Headshots"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Corporate Headshots"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Event Photography"
                    }
                }
            ]
        }
    };

    return (
        <>
            <SEO
                title="Photography Services - Wedding, Portrait & Event Photography"
                description="Vibes Effect Studio offers professional photography services in Abuja, Nigeria. Specializing in weddings, portraits, corporate headshots, branding shoots, and event coverage."
                keywords="photography services Nigeria, Abuja photographer, wedding photography services, portrait photography, corporate headshots, event photography, branding photography"
                url="/services"
                structuredData={structuredData}
            />
            <section className="hero-section">
                <div className="container">
                    <h1>Abuja's Most Trusted Studio for Story-Driven, Feel-Good Photography</h1>
                </div>
            </section>

            {/* About Us Section */}
            <section className="about-section text-light bg1">
                <div className="container">
                    <h2>About Us</h2>
                    <div>
                        <p>Vibes Effect Media is a corporate photography and storytelling company that helps organizations prove their impact, build trust, and strengthen communication with stakeholders through high-quality visuals
                        </p>
                        <p>At Vibes Effect Studio, we believe that photography should feel as good as it looks.Based in the heart of Abuja, we specialize in creating timeless images that tell stories. Whether it's a wedding, birthday, branding shoot, or a family session, we offer an experience that is vibrant, professional, and uniquely yours.
                        </p>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="service-section">
                <div className="container text-primary">
                    <h2 className="text-center mb-5">What We Offer</h2>

                    {/* Corporate Events & Conferences */}
                    <div className="mb-4">
                        <div className="bg2 text-primary p-3 mb-3 rounded">
                            <h3 className="text-center text-light bg1 p-2 mb-0">Corporate Events & Conferences</h3>
                        </div>
                        <ul className="list-unstyled ps-4">
                            <li className="mb-2">• Professional coverage of board meetings, summits, AGMs, product launches, and conferences.</li>
                            <li className="mb-2">• Same-day teasers and highlights for social media and press releases.</li>
                        </ul>
                    </div>

                    {/* Training & Capacity Building Programs */}
                    <div className="mb-4">
                        <div className="bg2 text-primary p-3 mb-3 rounded">
                            <h3 className="text-center text-light bg1 p-2 mb-0">Training & Capacity Building Programs</h3>
                        </div>
                        <ul className="list-unstyled ps-4">
                            <li className="mb-2">• End-to-end documentation of training sessions and workshops.</li>
                            <li className="mb-2">• Visual reports used for donor updates, milestones, and stakeholder presentations.</li>
                            <li className="mb-2">• Storytelling photography that highlights learning, participation, and impact.</li>
                        </ul>
                    </div>

                    {/* CSR & Impact Storytelling */}
                    <div className="mb-4">
                        <div className="bg2 text-primary p-3 mb-3 rounded">
                            <h3 className="text-center text-light bg1 p-2 mb-0">CSR & Impact Storytelling</h3>
                        </div>
                        <ul className="list-unstyled ps-4">
                            <li className="mb-2">• Visual documentation of CSR projects.</li>
                            <li className="mb-2">• Photos and videos designed for reports, websites, and annual publications.</li>
                            <li className="mb-2">• Story-driven visuals that show real transformation and results.</li>
                        </ul>
                    </div>

                    {/* Project Documentation */}
                    <div className="mb-4">
                        <div className="bg2 text- p-3 mb-3 rounded">
                            <h3 className="text-center text-light bg1 p-2 mb-0">Project Documentation</h3>
                        </div>
                        <ul className="list-unstyled ps-4">
                            <li className="mb-2">• End-to-end documentation of training sessions and workshops.</li>
                            <li className="mb-2">• Visual reports used for donor updates, milestones, and stakeholder presentations.</li>
                            <li className="mb-2">• Storytelling photography that highlights learning, participation, and impact.</li>
                        </ul>
                    </div>

                    {/* Corporate Branding & Communication */}
                    <div className="mb-4">
                        <div className="bg2 text-primary p-3 mb-3 rounded">
                            <h3 className="text-center text-light bg1 p-2 mb-0">Corporate Branding & Communication</h3>
                        </div>
                        <ul className="list-unstyled ps-4">
                            <li className="mb-2">• Executive and staff portraits.</li>
                            <li className="mb-2">• Workplace culture documentation.</li>
                            <li className="mb-2">• Photography tailored for websites, LinkedIn, brochures, and annual reports.</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Why Trust Us Section */}
            <section className="trust-section bg1">
                <div className="container text-light">
                    <h2>Why Clients Trust Us</h2>

                    <p className="text-center">Our contribution go far beyond photography. The visuals we create become part of official reports and milestone documentation, serving as concrete evidence of progress and transformation.
                    </p>
                    <p className="text-center">Vibes Effect Media, we don’t just capture moments — we document history, empower brands, and celebrate transformation.</p>
                    <div className="trust-grid">
                        <div className="trust-item">
                            <i className="fas fa-camera-retro"></i>
                            <p>We don’t just “snap pictures”, we create visual evidence.</p>
                        </div>
                        <div className="trust-item">
                            <i className="fas fa-file-alt"></i>
                            <p>Our work has been used in official reports, donor documentation, and milestone records.</p>
                        </div>
                        <div className="trust-item">
                            <i className="fas fa-clock"></i>
                            <p>We deliver fast teasers and ready-to-use content for immediate communication.</p>
                        </div>
                        <div className="trust-item">
                            <i className="fas fa-handshake"></i>
                            <p>We understand corporate needs and tailor our visuals for reports, investor decks, and media.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Portfolio Preview Section */}
            <section className="portfolio-section text-primary">
                <div className="container">
                    <h2 className="text-primary">Portfolio Preview</h2>
                    <p>Explore our visual stories:</p>
                    <div className="portfolio-grid">
                        <div className="portfolio-item">
                            <img src="/EVENT/TEE_5638.jpg" alt="Wedding Portfolio - Gift & Daniel 8" />
                            <h3>Corporate Branding & Communication</h3>
                        </div>
                        <div className="portfolio-item">
                            <img src="/MISS-GLORY-PORTAIT-3.jpg" alt="Portrait Portfolio - Miss Glory 3" />
                            <h3>Portrait Sessions</h3>
                        </div>
                        <div className="portfolio-item">
                            <img src="/tea10.webp" alt="Event Portfolio - Tea 10" />
                            <h3>Corporate Events & Conferences</h3>
                        </div>
                    </div>
                    <button className="button">View Full Portfolio</button>
                </div>
            </section>

            {/* CTA Section */}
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
    )
}

export default Services;
