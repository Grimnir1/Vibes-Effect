import SEO from "../components/SEO";


function VideoProduction() {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "ImageGallery",
        "name": "Video Production Gallery - Vibes Effect Media",
        "description": "Professional video production services capturing corporate events, celebrations, conferences, and special occasions across Nigeria.",
        "provider": {
            "@type": "ProfessionalService",
            "name": "Vibes Effect Media"
        }
    };

    return (
        <>
            <div>
                <SEO 
                    title="Video Production - Capture Every Moment"
                    description="Professional video production services by Vibes Effect Media. We create engaging and memorable videos for corporate events, celebrations, and special occasions across Nigeria."
                    keywords="video production Nigeria, corporate video production, event video production, celebration video production, professional video production"
                    url="/video-production"
                    image="/tea12.webp"
                    structuredData={structuredData}
                />
            </div>

            <section id="portfolio" className="py-5 hero hero1">
                <div className="container py-5">
                    <div className="row justify-content-center text-center mb-5">
                        <div className="col-md-8">
                            <h2 className="display-5 section-header">Video Production</h2>
                        </div>
                    </div>
                </div>
            </section>

            <section>
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <h2>Video Production</h2>
                            <p>Professional video production services by Vibes Effect Media. We create engaging and memorable videos for corporate events, celebrations, and special occasions across Nigeria.</p>
                        </div>
                    </div>
                </div>

                <div>
                    
                </div>
            </section>
        
        </>


    );
}

export default VideoProduction;
