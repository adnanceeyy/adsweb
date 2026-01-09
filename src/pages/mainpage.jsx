import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import Home from '../components/home';
import About from '../components/about';
import Keys from '../components/keys';
import Footbar from '../components/footbar';
import CoreProducts from '../components/coreProducts';

export default function Mainpage() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Most reliable combination in 2025
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    
    // Extra safety for some stubborn browsers/mobile
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]); // ← This is the key!

  return (
    <div className="behavior">
      <Home  />
      <About />
      <CoreProducts />
      <Keys />
      <Footbar />
    </div>
  );
}