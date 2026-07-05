import { useEffect, useState } from 'react';
import kmrlLogo from '../../assets/kmrl_logo.svg';
import './Loader.css';

export default function Loader() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let isMounted = true;
    let hideTimer;

    let openTimer;

    // Reset state on location change
    setIsOpen(false);
    setIsHidden(false);
    setIsReady(false);

    // Create a promise that resolves when fonts are ready OR after 3 seconds (fallback)
    const fontsReady = Promise.race([
      document.fonts.ready,
      new Promise(resolve => setTimeout(resolve, 3000))
    ]);

    // Wait only for fonts to be ready before turning windows into glass (no artificial delay)
    Promise.all([
      fontsReady
    ]).then(() => {
      if (!isMounted) return;
      
      setIsReady(true);
      
      // Open doors instantly
      openTimer = setTimeout(() => {
        if (isMounted) setIsOpen(true);
      }, 0);
      
      // Hide loader entirely from DOM 1 second after opening
      hideTimer = setTimeout(() => {
        if (isMounted) setIsHidden(true);
      }, 1400);
    });

    return () => {
      isMounted = false;
      clearTimeout(openTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (isHidden) return null;

  return (
    <div className={`loader-overlay ${isOpen ? 'open' : ''} ${isReady ? 'ready' : ''}`}>
      <div className="metro-door left-door">
        <div className="window-wrapper">
          <div className="door-window"></div>
        </div>
        <div className="door-logo">
          <img src={kmrlLogo} alt="KMRL Logo" style={{ height: '32px' }} />
          <span>Kochi Metro</span>
        </div>
      </div>
      
      <div className="metro-door right-door">
        <div className="window-wrapper">
          <div className="door-window"></div>
        </div>
      </div>
      
      <div className="loader-center-line"></div>
    </div>
  );
}
