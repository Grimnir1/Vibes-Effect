import "../css/wedding.css";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";

function IWomensDay() {
    return (
        <>
            <section id="portfolio" className="py-5 hero hero3">
                <div className="container py-5">
                    <div className="row justify-content-center text-center mb-5">
                        <div className="col-md-8">
                            <h2 className="display-5 section-header">International Women's Day with Dr. Naomi Osemedua</h2>
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <div className="mt-5 mb-5">

                    <div className="layout-container container-fluid">
                        {[
                            "/EVENT/IWD/IMG-20250313-WA0006.webp", "/EVENT/IWD/IMG-20250313-WA0007.webp",
                            "/EVENT/IWD/IMG-20250313-WA0012.webp", "/EVENT/IWD/VIB_8836.webp",
                            "/EVENT/IWD/IMG-20250313-WA0021.webp", "/EVENT/IWD/IMG-20250313-WA0024.webp",
                            "/EVENT/IWD/IMG-20250313-WA0029.webp", "/EVENT/IWD/VIB_8870.webp",
                            "/EVENT/IWD/VIB_8844.webp"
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

export default IWomensDay;
