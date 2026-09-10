import { 
  // Route, 
  Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PageLoader from "./components/PageLoader";
import { useLoading } from "./context/LoadingContext";

// import Home from "./pages/Home";
// import AboutUs from "./pages/AboutUs";
// import Service from "./pages/Service";
// import Portfolio from "./pages/Portfolio";
// import PageWCU from "./pages/PageWCU";
// import Contact from "./pages/Contact";
// import Testimonials from "./pages/Testimonials";

function App() {
  const location = useLocation();
  const { startLoading } = useLoading();

  // Trigger loading on route change
  useEffect(() => {
    startLoading();
  }, [location.pathname, startLoading]);

  return (
    <>
      <PageLoader />
      <Navbar />
      <div>
        This is sparta
      </div>
      <Routes>
        {/* <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/services" element={<Service />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/whychoseus" element={<PageWCU />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/testimonials" element={<Testimonials />} /> */}
      </Routes>
      <Footer />
    </>
  )
}

export default App
