// components/pages/CareersContent.tsx
import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const CareersContent: React.FC = () => {
  return (
    <ContentSection title={View.Careers}>
      <p className="mb-8 text-gray-700">
        Chetty & Son seeks to attract and retain talented individuals who share our commitment to long-term value, integrity, and disciplined investing. Our culture is one of intellectual honesty, continuous learning, and a relentless focus on results for our partners and shareholders.
      </p>

      <div className="mt-12 pt-8 border-t border-gray-200">
        <h3 className="mb-4">Our Values</h3>
        <ul className="list-disc list-inside space-y-2 text-gray-800">
          <li><strong>Stewardship:</strong> We treat our clients' capital as our own, with a profound sense of responsibility.</li>
          <li><strong>Integrity:</strong> We operate with unwavering ethical standards and transparency in all our dealings.</li>
          <li><strong>Long-Term Perspective:</strong> We make decisions based on decades, not quarters, fostering a stable and patient environment.</li>
          <li><strong>Meritocracy:</strong> We value intellectual curiosity and rigorous analysis, and we reward performance based on merit.</li>
        </ul>
      </div>

      <div className="mt-12 pt-8 border-t border-gray-200">
        <div className="p-8 border border-gray-200 bg-gray-50/50 text-center">
            <h3 className="mb-4 text-2xl">Current Openings</h3>
            <p className="max-w-3xl mx-auto text-gray-800">
                We are always interested in hearing from exceptional individuals with a background in finance, analysis, and operations who align with our philosophy. While there are no specific roles open at this time, we encourage qualified candidates to submit their credentials for future consideration.
            </p>
            <div className="mt-6 font-semibold space-y-1">
                <p>Please direct correspondence to:</p>
                <p className="mt-2 font-mono">(212) 555-1403</p>
                <p><a href="mailto:careers@chettyandson.com" className="text-blue-900 hover:underline">careers@chettyandson.com</a></p>
            </div>
            <p className="text-sm text-gray-600 mt-4 max-w-3xl mx-auto">
                (Note: Chetty & Son is an equal opportunity employer. We do not respond to unsolicited inquiries from recruitment agencies.)
            </p>
        </div>
      </div>
    </ContentSection>
  );
};

export default CareersContent;