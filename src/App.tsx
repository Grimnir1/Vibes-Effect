import { 
  Route, 
  Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PageLoader from "./components/PageLoader";
import { useLoading } from "./context/LoadingContext";
import PageNotFound from "./pages/PageNotFound";


import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import BlogPage from "./pages/BlogPage";
import ClientsPage from "./pages/ClientsPage";
import ContactPage from "./pages/ContactPage";
import FaqPage from "./pages/FaqPage";
import HeadshotsPage from "./pages/HeadshotsPage";
import PhotographyPage from "./pages/PhotographyPage";
import ReviewsPage from "./pages/ReviewsPage";
import VideoProductionPage from "./pages/VideoProductionPage";
import WCUpagePage from "./pages/WCUpage";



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
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/clients" element={<ClientsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/headshots" element={<HeadshotsPage />} />
        <Route path="/photography" element={<PhotographyPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/video-production" element={<VideoProductionPage />} />
        <Route path="/why-chose-us" element={<WCUpagePage />} />



        <Route path="*" element={<PageNotFound />} />


      </Routes>
      <Footer />
    </>
  )
}

export default App
