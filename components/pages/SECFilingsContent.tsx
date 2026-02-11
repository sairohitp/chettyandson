import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const FilingLink: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <li>
    <a href="#" className="text-blue-900 hover:underline flex items-center">
      <i data-feather="external-link" className="w-4 h-4 mr-2 flex-shrink-0"></i>
      {children}
    </a>
  </li>
);

const SECFilingsContent: React.FC = () => {
  return (
    <ContentSection title={View.SECFilings}>
      <p className="mb-8 text-gray-700">
        Chetty & Son's filings with the U.S. Securities and Exchange Commission (SEC) are available here. These documents provide detailed financial and operational information about the company. All links direct to the SEC's EDGAR database.
      </p>
      <ul className="space-y-3">
        <FilingLink>Annual Reports (Form 10-K)</FilingLink>
        <FilingLink>Quarterly Reports (Form 10-Q)</FilingLink>
        <FilingLink>Current Reports (Form 8-K)</FilingLink>
        <FilingLink>Proxy Statements (Form DEF 14A)</FilingLink>
        <FilingLink>Ownership Reports (Forms 3, 4, 5)</FilingLink>
      </ul>
    </ContentSection>
  );
};

export default SECFilingsContent;