import "../css/servicehome.css";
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

                        <Link to="/video-production" className="col-lg-4 col-md-6">
                            <div className="video">
                                <h2>Video Production</h2>
                            </div>
                        </Link>


                        <Link to="/gallery/portrait" className="col-lg-4 col-md-6">
                            <div className="headshots">
                                <h2>Headshots</h2>
                            </div>
                        </Link>

                        <Link to="/corporate-photography" className="col-lg-4 col-md-6">
                            <div className="photography">
                                <h2>Photography</h2>
                                {/* <p className="overlay">Professional photography services for your business</p> */}
                            </div>
                        </Link>

                    </div>
                </div>
            </section>
        </>
    );
}

export default ServiceHome;