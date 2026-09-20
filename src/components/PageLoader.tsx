import { useEffect } from 'react';
import { useLoading } from '../context/LoadingContext';
import '../css/loader.css';

const PageLoader = () => {
  const { isLoading, stopLoading } = useLoading();

  useEffect(() => {
    if (!isLoading) return;

    let cancelled = false;
    const cleanupTasks: Array<() => void> = [];

    const handleLoadComplete = () => {
      const images = Array.from(document.querySelectorAll('img'));
      
      if (images.length === 0) {
        stopLoading();
        return;
      }

      let loadedCount = 0;

      const checkAllLoaded = () => {
        if (cancelled) return;
        loadedCount++;
        if (loadedCount === images.length) {
          stopLoading();
        }
      };

      images.forEach((img) => {
        if (img.complete) {
          checkAllLoaded();
        } else {
          const removeListeners = () => {
            img.removeEventListener('load', checkAllLoaded);
            img.removeEventListener('error', checkAllLoaded);
          };

          img.addEventListener('load', checkAllLoaded);
          img.addEventListener('error', checkAllLoaded);
          cleanupTasks.push(removeListeners);
        }
      });
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', handleLoadComplete);
      cleanupTasks.push(() => document.removeEventListener('DOMContentLoaded', handleLoadComplete));
    } else {
      const timeoutId = window.setTimeout(handleLoadComplete, 0);
      cleanupTasks.push(() => window.clearTimeout(timeoutId));
    }

    return () => {
      cancelled = true;
      cleanupTasks.forEach((cleanup) => cleanup());
    };
  }, [isLoading, stopLoading]);

  if (!isLoading) return null;

  return (
    <div className="page-loader" role="status" aria-live="polite" aria-label="Loading Vibes Effect Media">
      <div className="loader-glow" aria-hidden="true" />
      <div className="loader-container">
        <div className="loader-mark">
          <span className="loader-orbit loader-orbit-one" />
          <span className="loader-orbit loader-orbit-two" />
          <img src="/logo.png" alt="Vibes Effect Media" className="loader-logo" />
        </div>
        <div className="loader-copy">
          {/* <p className="loader-kicker">Vibes Effect Media</p> */}
          <p className="loader-text">Preparing your visual experience</p>
        </div>
        <div className="loader-progress" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  );
};

export default PageLoader;
