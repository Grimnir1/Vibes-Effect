import SEO from "../components/SEO";



function Blog() {
    return (
        <>
            <SEO 
                title="Blog - Vibes Effect Media"
                description="Read our latest blog posts about photography, videography, and other creative topics."
                keywords="photography, videography, blog, Vibes Effect Media"
                url="/blog"
                image="/selected1.jpg"
            />
            <section id="blog" className="py-5 hero hero1">
                <div className="container py-5">
                    <div className="row justify-content-center text-center mb-5">
                        <div className="col-md-8">
                            <h2 className="display-5 section-header">Blog</h2>
                            <h2 className="">Vibes Effect Media</h2>
                        </div>
                    </div>
                </div>
            </section>


            <section className="awards-section py-5 bg1 text-light">
                <div className="container-fluid">
                    <div className="row justify-content-center text-center mb-5">
                        <div className="col-lg-8">
                            <h2 className="display-5 mb-3">Awards & Recognition</h2>
                            <p className="lead" id="lead">
                                Our work speaks for itself, and we're honored to be recognized for the impact we create.
                            </p>
                        </div>
                    </div>

                    <div className="row justify-content-center">
                        <div className="col-lg-10">
                            <div className="award-card">
                                <div className="row align-items-center g-4">
                                    <div className="col-md-4 text-center">
                                        <img
                                            src="/award.jpg"
                                            alt="Best Photographer Award from Next GEN RESCO Program 2024"
                                            className="award-image"
                                        />
                                    </div>
                                    <div className="col-md-8">
                                        <div className="award-content">
                                            <h3 className="award-title">Best Photographer Award</h3>
                                            <p className="award-organization">Next GEN RESCO Program</p>
                                            <p className="award-description">
                                                For the past 5 weeks, the Vibes Effect Media team has been behind the scenes documenting the Renewable Energy Training Program called Next GEN RESCO Program organized by the National Power Training Institute of Nigeria (NAPTIN) in collaboration with Prado Power, REA, and EIEI.
                                            </p>
                                            <p className="award-description">
                                                This first-of-its-kind cohort trained young graduates in solar installation, maintenance, planning, and mini-grid development to prepare them to step into the renewable energy sector with knowledge, confidence, and real opportunities. After the training, participants will begin one-year internships with leading companies, with the goal of being fully absorbed into the industry. 🌍⚡
                                            </p>
                                            <p className="award-description">
                                                Our contribution went far beyond photography. The visuals we created became part of official reports and milestone documentation, serving as concrete evidence of progress and transformation.
                                            </p>
                                            <div className="award-highlight">
                                                <i className="fas fa-quote-left"></i>
                                                <p className="award-quote">
                                                    This isn't just our first award. It's a reminder that at Vibes Effect Media, we don't just capture moments — we document history, empower brands, and celebrate transformation.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Blog;
