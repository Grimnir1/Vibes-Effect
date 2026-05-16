import { useEffect } from 'react';
import { useLoading } from '../context/LoadingContext';
import '../css/loader.css';

const PageLoader = () => {
  const { isLoading, stopLoading } = useLoading();

  useEffect(() => {
    if (!isLoading) return;

    // Wait for DOM to be fully ready
    const handleLoadComplete = () => {
      // Get all images on the page
      const images = Array.from(document.querySelectorAll('img'));
      
      if (images.length === 0) {
        stopLoading();
        return;
      }

      let loadedCount = 0;

      const checkAllLoaded = () => {
        loadedCount++;
        if (loadedCount === images.length) {
          stopLoading();
        }
      };

      images.forEach((img) => {
        if (img.complete) {
          // Image already loaded from cache
          checkAllLoaded();
        } else {
          // Wait for image to load
          img.addEventListener('load', checkAllLoaded);
          img.addEventListener('error', checkAllLoaded); // Count failed images too
        }
      });
    };

    // Check when DOM is ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', handleLoadComplete);
      return () => document.removeEventListener('DOMContentLoaded', handleLoadComplete);
    } else {
      // DOM already loaded, check immediately
      setTimeout(handleLoadComplete, 0);
    }
  }, [isLoading, stopLoading]);

  if (!isLoading) return null;

  return (
    <div className="page-loader">
      <div className="loader-container">
        <div className="spinner-loader">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>
        <p className="loader-text text-blue-700">Vibes Effect Media</p>
      </div>
    </div>
  );
};

export default PageLoader;
