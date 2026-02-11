import React from 'react';
import { View } from '../types';

interface FooterProps {
  setActiveView: (view: View) => void;
}

const Footer: React.FC<FooterProps> = ({ setActiveView }) => {
  const currentYear = new Date().getFullYear();
  const footerNavItems = [
    View.Disclaimer, 
    View.PrivacyPolicy, 
    View.TermsOfUse,
    View.CookieNotice,
    View.DataTermsOfUse,
    View.ModernSlaveryAct,
    View.Sitemap, 
    View.Feedback,
    View.ReportSecurityConcern,
    View.Settings,
  ];

  return (
    <footer className="w-full text-center border-t border-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <nav className="mb-6 flex justify-center items-center flex-wrap gap-x-2 gap-y-2">
          {footerNavItems.map((view) => (
            <button
              key={view}
              onClick={() => setActiveView(view)}
              className="px-3 py-1 text-base text-gray-600 hover:text-black hover:underline transition-colors duration-200"
            >
              {view}
            </button>
          ))}
        </nav>
        <div className="text-gray-500">
          <p className="text-base">
            Copyright © 1970 - {currentYear} Chetty & Son, Inc. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;