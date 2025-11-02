import "../css/wedding.css";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import SEO from '../components/SEO';

function Wedding() {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "ImageGallery",
        "name": "Wedding Photography Gallery - Vibes Effect Media",
        "description": "Browse our stunning wedding photography portfolio. We specialize in capturing love stories with over 4 years of experience in wedding photography in Nigeria.",
        "provider": {
            "@type": "ProfessionalService",
            "name": "Vibes Effect Media"
        }
    };
    
    return (
        <>
            <SEO 
                title="Wedding Photography - Capture Your Love Story"
                description="Vibes Effect Media specializes in wedding photography in Nigeria. With over 4 years of experience, we capture joyful laughter, tender glances, and unique details that tell your love story."
                keywords="wedding photography Nigeria, wedding photographer, bridal photography, wedding photoshoot, Nigerian wedding photographer, professional wedding photography"
                url="/gallery/wedding"
                image="/g&d1.webp"
                structuredData={structuredData}
            />
            <section id="portfolio" className="py-5 hero hero1">
                <div className="container py-5">
                    <div className="row justify-content-center text-center mb-5">
                        <div className="col-md-8">
                            <h2 className="display-5 section-header">Our Wedding Stories</h2>
                        </div>
                    </div>
                </div>
            </section>

            <div className="container">
                <p className="lead">
                    At Vibes Effect Wedding Stories, We specialize in capturing love stories. Weddings are more than events; they celebrate bonds, emotions, and cherished moments. 
                    We transform these experiences into timeless narratives couples can treasure forever. With over 4 years of experience, we have mastered capturing joyful laughter, 
                    tender glances, and unique details, ensuring every frame tells a story. Our approach fosters comfort and connection, allowing authentic, heartfelt moments to shine.
                </p>
            </div>

            <section className="images-display text-primary">
                {/* Ini & Ola */}
                <div id="i&o">
                    <div className="text-center p-5">
                        <h1>Ini & Ola</h1>
                    </div>
                    <div className="layout-container container-fluid">
                        {[
                            "/iniola (16).jpg",
                            "/iniola (19).jpg",
                            "/iniola (20).jpg",
                            "/iniola (7).jpg",
                            "/iniola (8).jpg",
                            "/iniola (2).jpg",
                            "/iniola (15).jpg",
                            "/iniola (9).jpg",
                            "/iniola (4).jpg",
                            "/iniola (3).jpg",
                            "/iniola (10).jpg",
                            "/iniola (13).jpg",
                        ].map((src, i) => (
                            <LazyLoadImage
                                key={i}
                                src={src}
                                alt={`Ini & Ola Wedding ${i + 1}`}
                                effect="blur"
                                className="portfolio-img"
                                width="100%"
                                height="auto"
                            />
                        ))}
                    </div>
                </div>

                {/* Gift & Daniel */}
                <div id="g&d">
                    <div className="text-center p-5">
                        <h1>Gift & Daniel</h1>
                    </div>
                    <div className="layout-container container-fluid">
                        {[
                            "/g&d1.webp",
                            "/g&d2.webp",
                            "/g&d3.webp",
                            "/g&d4.webp",
                            "/g&d5.webp",
                            "/g&d6.webp",
                            "/g&d7.webp",
                            "/tea1.webp",
                            "/g&d9.webp",
                        ].map((src, i) => (
                            <LazyLoadImage
                                key={i}
                                src={src}
                                alt={`Gift & Daniel Wedding ${i + 1}`}
                                effect="blur"
                                className="portfolio-img"
                                width="100%"
                                height="auto"
                            />
                        ))}
                    </div>
                </div>

                {/* Esther & Wisdom */}
                <div id="wiset">
                    <div className="text-center p-5 mb-5">
                        <h1>Esther & Wisdom</h1>
                    </div>
                    <div className="layout-container container-fluid">
                        {[
                            "/wedding1.webp",
                            "/WISEST2.webp",
                            "/WISEST3.webp",
                            "/WISEST4.webp",
                            "/tea1.webp",
                            "/WISEST5.webp",
                            "/weding7.webp",
                            "/wedding10.webp",
                            "/WISEST1.webp",
                            "/wedding3.webp",
                            "/wedding2.webp",
                        ].map((src, i) => (
                            <LazyLoadImage
                                key={i}
                                src={src}
                                alt={`Esther & Wisdom Wedding ${i + 1}`}
                                effect="blur"
                                className="portfolio-img"
                                width="100%"
                                height="auto"
                            />
                        ))}
                    </div>
                </div>

                {/* Patience & Albert */}
                <div id="pal">
                    <div className="text-center p-5">
                        <h1>Patience & Albert</h1>
                    </div>
                    <div className="layout-container container-fluid">
                        {[
                            "/pal1.webp",
                            "/pal2.webp",
                            "/pal3.webp",
                            "/pal4.webp",
                            "/pal5.webp",
                            "/pal6.webp",
                            "/pal7.webp",
                            "/pal8.webp",
                            "/pal9.webp",
                            "/wedding9.webp",
                        ].map((src, i) => (
                            <LazyLoadImage
                                key={i}
                                src={src}
                                alt={`Patience & Albert Wedding ${i + 1}`}
                                effect="blur"
                                className="portfolio-img"
                                width="100%"
                                height="auto"
                            />
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}

export default Wedding;
