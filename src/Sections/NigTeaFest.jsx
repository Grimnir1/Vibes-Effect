import "../css/wedding.css";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";

function NigTeaFest() {
    return (
        <>
            <section id="portfolio" className="py-5 hero hero4">
                <div className="container py-5">
                    <div className="row justify-content-center text-center mb-5">
                        <div className="col-md-8">
                            <h2 className="display-5 section-header">Nigerian International Tea Festival Ceremony</h2>
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <div className="mt-5 mb-5">

                    <div className="layout-container container-fluid">
                        {[
                            "/tea.webp", "/tea1.webp", "/tea2.webp", "/tea3.webp", "/tea4.webp",
                            "/tea5.webp", "/tea6.webp", "/tea7.webp", "/tea8.webp", "/tea9.webp",
                            "/tea10.webp", "/tea11.webp", "/tea12.webp", "/tea13.webp"
                        ].map((src, i) => (
                            <LazyLoadImage
                                key={i}
                                src={src}
                                alt={`Tea Festival Event ${i + 1}`}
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

export default NigTeaFest;
