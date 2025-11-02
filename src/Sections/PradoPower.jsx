import "../css/wedding.css";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";

function PradoPower() {
    return (
        <>
            <section id="portfolio" className="py-5 hero hero2">
                <div className="container py-5">
                    <div className="row justify-content-center text-center mb-5">
                        <div className="col-md-8">
                            <h2 className="display-5 section-header">Prado Power Retreat 2025</h2>
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <div className="container-fluid mb-5">
                    <div className="container mb-5">
                        <p className="lead">In February 2025, Prado Power — a leading player in Nigeria’s renewable energy sector — held its annual Staff Retreat in Abuja, and Vibes Effect Media was commissioned to document the entire experience.</p>
                        <p className="lead">Our coverage went beyond traditional event photography. We documented strategic sessions, team-building activities, and candid interactions, highlighting collaboration, leadership, and company culture.</p>
                    </div>

                    <div className="layout-container container-fluid">
                        {[
                            "/EVENT/PRADO/VIB_0847.webp", "/EVENT/PRADO/VIB_0916.webp", "/EVENT/PRADO/VIB_1103.webp",
                            "/EVENT/PRADO/VIB_1248.webp", "/EVENT/PRADO/VIB_0844.webp", "/EVENT/PRADO/VIB_1253.webp",
                            "/EVENT/PRADO/VIB_1242.webp", "/EVENT/PRADO/VIB_0839.webp", "/EVENT/PRADO/VIB_0967.webp",
                            "/EVENT/PRADO/new.jpg", "/EVENT/PRADO/new1.jpg", "/EVENT/PRADO/new2.jpg", "/EVENT/PRADO/new3.jpg", "/EVENT/PRADO/new4.jpg", "/EVENT/PRADO/new5.jpg" 
                        ].map((src, i) => (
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
        </>
    );
}

export default PradoPower;
