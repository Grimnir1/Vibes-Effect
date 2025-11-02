import { useState, useEffect } from 'react';
import '../css/loader.css';

const PageLoader = ({ children }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate page load
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800); // Adjust duration as needed

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="page-loader">
        <div className="loader-container">
          {/* <img src="/logo.png" alt="" /> */}
          <div className='spinner-loader'>
            <div className='dot'></div>
            <div className='dot'></div>
            <div className='dot'></div>

          </div>
          <p className="loader-text">Vibes Effect Media</p>
        </div>
      </div>
    );
  }

  return children;
};

export default PageLoader;
