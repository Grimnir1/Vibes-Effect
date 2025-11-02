import SEO from "../components/SEO";

function WhyChooseUs() {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Why Choose Us - Vibes Effect Media",
        "description": "Why choose Vibes Effect Media for your photography and video production needs? Discover our commitment to quality, creativity, and customer satisfaction.",
        "provider": {
            "@type": "ProfessionalService",
            "name": "Vibes Effect Media"
        }
    };
    return (
        <>
            <SEO 
                title="Why Choose Us - Vibes Effect Media"
                description="Why choose Vibes Effect Media for your photography and video production needs? Discover our commitment to quality, creativity, and customer satisfaction."
                keywords="why choose us, photography, video production, corporate photography, event photography, professional photography"
                url="/why-choose-us"
                image="/tea12.webp"
                structuredData={structuredData}
            />
            
            <section id="portfolio" className="py-5 hero hero1">
                <div className="container py-5">
                    <div className="row justify-content-center text-center mb-5">
                        <div className="col-md-8">
                            <h2 className="display-5 section-header">Why Choose Us</h2>
                        </div>
                    </div>
                </div>
            </section>

            <section>
                <div className="container text-center text-primary">
                    <div className="row">
                        <div className="col-md-12 mb-5">
                            <h2>Why Chose Us</h2>
                            {/* <p>Here are some reasons why you should choose Vibes Effect Media:</p> */}
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-md-12">
                        <p className="mb-5">
                            What makes us different is the way we connect with our clients. We take time to understand your goals, your audience, and what truly matters to you. We care about your success and always deliver a personalized, high-quality experience that makes you feel valued and understood.
                        </p>
                        <p className="mb-5">
                            Professionalism is at the heart of how we work. From how we dress to how we speak and deliver our projects, we present ourselves in a way that represents your brand well. You can count on us to show up, be prepared, focused, and respectful at every event.
                        </p>
                        <p className="mb-5">
                            We also know that time is important in the corporate world. That’s why we make sure to deliver your photos and videos quickly without compromising on quality, so you can keep your post-event energy and momentum going strong.
                        </p>
                        <p className="mb-5">
                            When you hire Vibes Effect Media, you’re not just getting a media team; you’re gaining a trusted partner. We are as committed to your success as you are. We pay attention to every detail, and we go above and beyond to make sure you’re proud of the final results.
                        </p>
                        <p className="mb-5">
                            From crisp, professional photos to powerful, engaging videos, our work is designed to help your brand stand out and make a lasting impression. We are not just vendors. We are your partners dedicated to making your event or project a success.
                        </p>
                        <p className="mb-5">
                            That’s why companies choose Vibes Effect Media because we connect, we care, and we deliver excellence with heart.
                        </p>
                    </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default WhyChooseUs;
