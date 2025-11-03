import SEO from "../components/SEO";
import "../css/VideoProduction.css";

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
                        <div className="col-md-12 mb-5 text-center border-bottom text-primary">
                            {/* <h2>Video Production</h2> */}
                            <p>At Vibes Effect Media, we specialize in crafting compelling corporate videos that capture the essence of your brand and events. From engaging promotional content to impactful event recap videos, our team ensures your story is told with creativity and professionalism. Whether it's a conference, seminar, or company milestone, we bring your vision to life with stunning visuals and seamless storytelling. Let us help you make a lasting impression.</p>
                        </div>
                    </div>
                </div>

                <div className="container mb-5">
                    <h3 className="text-center text-primary mt-2 mb-5">Interviews</h3>
                    <p className="text-center text-primary">Showcase authentic stories with professional interviews that connect and inspire. At Vibes Effect Media , we craft compelling interview videos that capture the essence of your message, whether you're sharing customer testimonials, employee stories, or expert insights. From pre-production planning to final editing, we ensure every detail is perfect, delivering high-quality content that highlights the human side of your brand. Let us help you create interviews that resonate with your audience and leave a lasting impression.</p>
                    <div className="video-container container">
                        {/* <div>
                            <video src="/Video/HALHAD Foundation.mp4" 
                                    controls
                                    autoPlay
                                    muted
                            ></video>
                        </div> */}
                        <div>
                            <video src="/Video/HALHAD Foundation Founders Speech.mp4" 
                                    controls
                                    autoPlay
                                    muted
                            ></video>
                        </div>
                    </div>
                </div>

                <div className="container mb-5">
                    <h3 className="text-center text-primary mt-2 mb-5">Brand Videos</h3>
                    <p className="text-center text-primary">Bring your vision to life with impactful brand videos that tell your story and elevate your image. At Vibes Effect Media , we specialize in producing visually stunning and emotionally engaging videos that showcase your business, mission, and values. Whether you need a product showcase, a behind-the-scenes look, or a bold promotional video, we tailor every project to align with your goals. Trust us to deliver professional content that enhances your brand and captivates your audience.</p>
                    <div className="video-container container">
                        <div>
                            <video src="/Video/HALHAD Foundation.mp4" 
                                    controls
                                    autoPlay
                                    muted
                            ></video>
                        </div>
                        {/* <div>
                            <video src="/Video/HALHAD Foundation Founders Speech.mp4" 
                                    controls
                                    autoPlay
                                    muted
                            ></video>
                        </div> */}
                    </div>
                </div>
            </section>

        
        </>


    );
}

export default VideoProduction;
