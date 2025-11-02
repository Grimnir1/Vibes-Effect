import "../css/home.css";
import { Link } from 'react-router-dom';

function ServiceHome() {
    return (
        <>
            <section id="services" className="py-5 text-primary">
                <div className="container glass-effect py-5">
                    <div className="row justify-content-center text-center mb-5">
                        <div className="col-md-8">
                            <h2 className="display-5 section-header">Our Services</h2>
                            <p className="lead">
                                We offer high quality photography services tailored to your needs
                            </p>
                        </div>
                    </div>

                    <div className="row text-center justify-content-center g-4">
                        {/* Service Card - Portraits */}
                        <Link to="/gallery/portrait" className="col-lg-4 col-md-6">
                            <div className="service-card card-border-hover p-4">
                                <div className="service-icon align-items-center">
                                    <i className="fa-solid fa-camera"></i>
                                </div>
                                <h4 className="p-2">Headshots</h4>
                                {/* <h6 className="p-2">Capturing the essence of you.</h6> */}
                                <p className="text-primary p-2 mb-4"></p>
                                <div style={{ height: "40dvh", overflow: "hidden" }}>
                                    <img
                                        src="/index1.webp"
                                        className="img-fluid rounded-3"
                                        alt="Event Photography"
                                        style={{
                                            objectFit: "cover",
                                            objectPosition: "top",
                                            width: "100%",
                                            height: "100%",
                                        }}
                                    />
                                </div>
                            </div>
                        </Link>

                        <Link to="/corporate-photography" className="col-lg-4 col-md-6">
                            <div className="service-card card-border-hover p-4">
                                <div className="service-icon">
                                    <i className="fa-solid fa-heart"></i>
                                </div>
                                <h4 className="p-2">Corporate Photography</h4>
                                <h6 className="p-2"></h6>
                                <p className="text-primary p-2 mb-4"></p>
                                <div style={{ height: "40dvh", overflow: "hidden" }}>
                                    <img
                                        src="/EVENT/PRADO/VIB_1103.webp"
                                        className="img-fluid rounded-3"
                                        alt="Wedding Photography"
                                        style={{
                                            objectFit: "cover",
                                            width: "100%",
                                            height: "100%",
                                        }}
                                    />
                                </div>
                            </div>
                        </Link>
                        
                        
                        <Link to="/gallery" className="col-lg-4 col-md-6">
                            <div className="service-card card-border-hover p-4">
                                <div className="service-icon">
                                    <i className="fa-solid fa-calendar"></i>
                                </div>
                                <h4 className="p-2">Video Production</h4>
                                {/* <h6 className="p-2">Relive the Energy.</h6> */}
                                <p className="text-primary p-2 mb-4"></p>
                                <div style={{ height: "40dvh", overflow: "hidden" }}>
                                    <img
                                        src="/tea2.webp"
                                        className="img-fluid rounded-3"
                                        alt="Event Photography"
                                        style={{
                                            objectFit: "cover",
                                            width: "100%",
                                            height: "100%",
                                        }}
                                    />
                                </div>
                            </div>
                        </Link>

                        {/* <div className="col-lg-4 col-md-6">
                            <div className="service-card card-border-hover p-4">
                                <div className="service-icon">
                                    <i className="fa-solid fa-calendar"></i>
                                </div>
                                <h4 className="p-2">Corporate Branding & Communication</h4>
                                <h6 className="p-2">Executive and staff portraits, Workplace culture documentation.</h6>
                                <p className="text-primary p-2 mb-4"></p>
                                <div style={{ height: "40dvh", overflow: "hidden" }}>
                                    <img
                                        src="/office.jpg"
                                        // src="/tea13.webp"
                                        className="img-fluid rounded-3"
                                        alt="Event Photography"
                                        style={{
                                            objectFit: "cover",
                                            width: "100%",
                                            height: "100%",
                                        }}
                                    />
                                </div>
                            </div>
                        </div> */}

                    </div>
                </div>
            </section>
        </>
    );
}

export default ServiceHome;