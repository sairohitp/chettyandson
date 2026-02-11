import React from 'react';
import { useLocation } from 'react-router-dom';

declare const feather: any;

const ScrollToTop = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);

    // Re-initialize feather icons on route change
    // A slight delay may be needed for icons in newly rendered components to be in the DOM
    setTimeout(() => {
      if (typeof feather !== 'undefined') {
        feather.replace();
      }
    }, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;