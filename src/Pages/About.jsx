import React from "react";
import "../css/about.css";
import { Link } from "react-router-dom";
import SEO from '../components/SEO';

function About() {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "mainEntity": {
            "@type": "Organization",
            "name": "Vibes Effect Media",
            "description": "Professional corporate visual storytelling and documentation service provider, specializing in corporate events, training programs, CSR initiatives, brand storytelling, and project documentation across Nigeria.",
            "foundingDate": "2020",
            "address": {
                "@type": "PostalAddress",
                "addressCountry": "Nigeria"
            },
            "url": "https://vibeseffectmedia.com",
            "logo": "https://vibeseffectmedia.com/logo.png",
            "slogan": "Transforming Corporate Narratives Through Visual Excellence",
            "makesOffer": [
                "Corporate Events & Conferences Coverage",
                "Training & Capacity-Building Documentation",
                "CSR & Impact Storytelling",
                "Corporate Branding & Communication",
                "Project Documentation & Reporting"
            ],
            "areaServed": "Nigeria",
            "knowsAbout": [
                "Corporate Photography",
                "Event Documentation",
                "Brand Storytelling",
                "Impact Documentation",
                "Corporate Communication"
            ]
        }
    };

    return (
        <>
            <SEO
                title="About Us - Corporate Visual Storytellers"
                description="Vibes Effect Media is Nigeria's premier corporate visual documentation partner, specializing in professional coverage of corporate events, training programs, and CSR initiatives. We transform business narratives into compelling visual stories."
                keywords="corporate events Nigeria, business event coverage, corporate photography, executive portraits, training documentation, CSR storytelling, brand communication, project documentation, corporate visual content, Nigeria business photography"
                url="/about"
                structuredData={structuredData}
            />
            <div className="banner">
                <div className="container">
                    <h1 className="display-4">About Us</h1>
                    {/* <h1 className="display-4">Vibes Effect Media</h1> */}
                    {/* <p className="lead">Where Stories Find Their Vibe</p> */}
                </div>
            </div>

            <section>
                <div className="container text-primary">
                    <h3 className="display-4 text-center border-bottom">Learn More About Who You’ll Be Working With.</h3>
                </div>
                <div className="container text-primary column-direction d-flex">
                    <div className="p-2">
                        <img className="left-image" src="/Edward.jpg" alt="" />
                        <p className="text-center mt-2">Edward Atunlese, Founder</p>
                    </div>
                    <div className="p-2 who-we-are">
                        {/* <h2>Who We Are</h2> */}
                        <p className="py-2 lead2">Edward Atunlese is a professional corporate visual storyteller with over 5 years of experience in the industry. He has worked with some of the biggest companies in Nigeria and has a passion for capturing the essence of corporate events and training programs.</p>
                        <p className="py-2 lead2">He is a certified corporate photographer and has a keen eye for detail and a talent for storytelling. He is also a skilled editor and has a passion for creating visually stunning content that tells your story.</p>
                        <p className="py-2 lead2">If you are interested in booking with Vibes Effect Media, have any questions about pricing or deliverables, I’m available by phone or email.</p>

                        <div className="py-5 text-center ">
                            <p><a href="tel:+2348123456789">+234 812 345 6789</a> | <a href="mailto:edward@vibeseffectmedia.com">edward@vibeseffectmedia.com</a></p>

                            <button className="button-transparent">Book Now</button>
                        </div>
                    </div>
                </div>
            </section>

            <section>
                <div className="container">
                    <p className="lead2">We believe every client deserves more than just photos or videos, they deserve a seamless experience that feels professional, collaborative, and stress-free from start to finish. Our work is guided by the belief that clear communication, careful planning, and attention to detail create the foundation for strong and lasting partnerships. Whether we’re documenting a large corporate conference, creating meaningful brand stories, or providing professional headshots that capture authenticity, our ultimate goal is to consistently deliver results that help organizations connect, grow, inspire, and thrive well beyond the event itself.</p>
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
                        Vibes Effect Studio, Where energy meets elegance, and every picture tells your story.
                    </p>
                </div>
            </section>


        </>
    );
}

export default About;
