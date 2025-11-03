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
                <p className="text-center text-primary">
                    At Vibes Effect Media, we understand that first impressions matter—especially in the corporate world. Your headshot is often the first introduction to potential clients, partners, or employers. That’s why we specialize in creating high-quality, professional headshots that convey confidence, approachability, and professionalism. Whether you’re building your company’s website, updating LinkedIn profiles, or refreshing your marketing materials, our corporate headshots are designed to help you and your team stand out.
                </p>
            </div>

            <section className="images-display">
                <div className="layout-container container-fluid">
                    {[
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

                <div className="container text-center text-primary mt-5">
                    <p>Our headshot sessions are tailored to meet the unique needs of your business. We collaborate with you to ensure the images align with your brand identity and communicate the values of your organization. From lighting and background selection to posing guidance, we pay attention to every detail to deliver polished results that represent your team at its best. Whether you’re a small business or a large corporation, we can accommodate teams of all sizes, offering both individual and group headshot packages.</p>
                    <p>The process is streamlined and efficient because we know your time is valuable. We create a comfortable, stress-free environment, ensuring every team member feels at ease in front of the camera. For added convenience, we offer both in-studio and on-location sessions, allowing us to work around your schedule and preferences.</p>
                    <p>Our corporate headshots aren’t just about taking great pictures they’re about telling a story. Each image showcases professionalism while reflecting the unique personality of the individual and the company they represent. The result? Headshots that leave a memorable impression and elevate your professional presence.</p>
                    <p>Partner with Vibes Effect Media to create corporate headshots that set you apart. Contact us today to learn more about our services or to schedule a session for your team. Let us help you make an impression that lasts!</p>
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
                    <p className="tagline">Vibes Effect Studio, Where energy meets elegance, and every picture tells your story.</p>
                </div>
            </section>
        </>
    );
}

export default Portraits;
