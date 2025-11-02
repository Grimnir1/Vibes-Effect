import About from "./Pages/About";
import Navbar from "./Pages/Navbar";
import Footer from "./Pages/Footer";
import { Route, Routes, useLocation } from "react-router-dom";
import Portfolio from "./Pages/Portfolio";
import Services from "./Pages/Services";
import Home from "./Pages/Home";
import Wedding from "./Pages/Wedding";
import CorporateHeadshots from "./Pages/CorporateHeadshots";
import Portraits from "./Pages/Portraits";
import Event from "./Pages/Event.jsx";
import Contact from "./Pages/Contact.jsx";
import PageLoader from "./components/PageLoader";
import { useEffect, useState } from "react";
import NigTeaFest from "./Sections/NigTeaFest";
import PradoPower from "./Sections/PradoPower";
import IWomensDay from "./Sections/IWomensDay";
import CorporatePhotography from "./Pages/CorporatePhotography.jsx";
import VideoProduction from "./Pages/VideoProduction.jsx";
import WhyChooseUs from "./Pages/WhyChooseUs";
import Blog from "./Pages/Blog";


function App() {
    const location = useLocation();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Show loader on route change
        setLoading(true);
        const timer = setTimeout(() => {
            setLoading(false);
            window.scrollTo(0, 0);
        }, 600);

        return () => clearTimeout(timer);
    }, [location.pathname]);

    return (
        <>
            {loading && (
                <PageLoader />
            )}
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} title="Home" />
                <Route path="/about" element={<About />} title="About" />
                {/* <Route path="/gallery" element={<Portfolio />} title="Gallery" /> */}
                {/* <Route path="/services" element={<Services />} title="Services" /> */}
                {/* <Route path="/gallery/wedding" element={<Wedding />} title="Wedding" /> */}
                <Route path="/gallery/corporateheadshots" element={<CorporateHeadshots />} title="Corporate Headshots" />
                <Route path="/corporate-photography" element={<CorporatePhotography />} title="Corporate Photography" />
                <Route path="/gallery/portrait" element={<Portraits />} title="Portraits"/>
                {/* <Route path="/gallery/event" element={<Event />} title="Event"/> */}
                {/* <Route path="/gallery/event/nig-tea-fest" element={<NigTeaFest />} title="Nig Tea Fest"/> */}
                {/* <Route path="/gallery/event/prado-power" element={<PradoPower />} title="Prado Power"/> */}
                {/* <Route path="/gallery/event/iwd" element={<IWomensDay />} title="IWD"/> */}
                <Route path="/contact" element={<Contact />} title="Contact"/>
                <Route path="/video-production" element={<VideoProduction />} title="Video Production" />
                <Route path="/why-choose-us" element={<WhyChooseUs />} title="Why Choose Us" />
                <Route path="/blog" element={<Blog />} title="Blog" />
            </Routes>
            <Footer />
        </>
        
        // <section className="coming bg1 d-flex align-items-center justify-content-center">
        //     <div className="text-center">
        //         <h1>Not Available</h1>
        //         <p>we are working on it</p>
        //         {/* <button className="button">contact us</button> */}
        //     </div>
        // </section>
    );
}

export default App
