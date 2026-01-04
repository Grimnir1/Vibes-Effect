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

        // Function to check if all images are loaded
        const waitForImages = () => {
            return new Promise((resolve) => {
                // Get all images on the page
                const images = document.querySelectorAll('img');

                if (images.length === 0) {
                    // No images, resolve immediately
                    resolve();
                    return;
                }

                let loadedCount = 0;
                const totalImages = images.length;

                const imageLoaded = () => {
                    loadedCount++;
                    if (loadedCount === totalImages) {
                        resolve();
                    }
                };

                images.forEach((img) => {
                    if (img.complete && img.naturalHeight !== 0) {
                        // Image already loaded
                        imageLoaded();
                    } else {
                        // Wait for image to load
                        img.addEventListener('load', imageLoaded);
                        img.addEventListener('error', imageLoaded); // Count errors as loaded to prevent hanging
                    }
                });
            });
        };

        // Wait for both window load and images
        const handlePageLoad = async () => {
            // Wait for all images to load
            await waitForImages();

            // Small delay for smooth transition
            setTimeout(() => {
                setLoading(false);
                window.scrollTo(0, 0);
            }, 300);
        };

        // Check if document is already loaded
        if (document.readyState === 'complete') {
            handlePageLoad();
        } else {
            window.addEventListener('load', handlePageLoad);
        }

        // Fallback timeout to prevent infinite loading (max 10 seconds)
        const fallbackTimer = setTimeout(() => {
            setLoading(false);
            window.scrollTo(0, 0);
        }, 10000);

        return () => {
            window.removeEventListener('load', handlePageLoad);
            clearTimeout(fallbackTimer);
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
