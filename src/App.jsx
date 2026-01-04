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
import Maintenance from "./Pages/Maintenance";


function App() {
    const location = useLocation();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Show loader on route change
        setLoading(true);
        const startTime = Date.now();
        const minDisplayTime = 300; // Minimum time to show loader (prevents flickering)

        const handleLoad = () => {
            const elapsedTime = Date.now() - startTime;
            const remainingTime = Math.max(0, minDisplayTime - elapsedTime);

            setTimeout(() => {
                setLoading(false);
                window.scrollTo(0, 0);
            }, remainingTime);
        };

        // Wait for all resources to load
        if (document.readyState === 'complete') {
            // Page already loaded
            handleLoad();
        } else {
            // Wait for page to load
            window.addEventListener('load', handleLoad);
        }

        return () => {
            window.removeEventListener('load', handleLoad);
        };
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
                <Route path="/gallery/corporateheadshots" element={<CorporateHeadshots />} title="Corporate Headshots" />
                <Route path="/corporate-photography" element={<CorporatePhotography />} title="Corporate Photography" />
                <Route path="/gallery/portrait" element={<Portraits />} title="Portraits" />
                <Route path="/contact" element={<Contact />} title="Contact" />
                <Route path="/video-production" element={<VideoProduction />} title="Video Production" />
                <Route path="/why-choose-us" element={<WhyChooseUs />} title="Why Choose Us" />
                <Route path="/blog" element={<Blog />} title="Blog" />
            </Routes>
            <Footer />
        </>

        // <section className="coming bg1 d-flex text-light align-items-center justify-content-center">
        //     <div className="text-center container">
        //         <h1>Site Under Maintenance</h1>
        //         <p>We are currently working on improving our website. Please check back soon!</p>
        //     </div>
        // </section>
    );
}

export default App
