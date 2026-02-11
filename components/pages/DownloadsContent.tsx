import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const DownloadLink: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <li>
    <a href="#" className="text-blue-900 hover:underline flex items-center">
      <i data-feather="download" className="w-4 h-4 mr-2 flex-shrink-0"></i>
      {children}
    </a>
  </li>
);

const DownloadsContent: React.FC = () => {
  return (
    <ContentSection title={View.Downloads}>
      <p className="mb-8">
        This section provides access to all necessary documents for our investors and distributors. All documents are in PDF format.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h3 className="mb-4">Investor Forms</h3>
          <ul className="space-y-3">
            <DownloadLink>Account Application Form</DownloadLink>
            <DownloadLink>Transaction Form</DownloadLink>
            <DownloadLink>Change of Details Form</DownloadLink>
          </ul>
        </div>
        <div>
          <h3 className="mb-4">Scheme Documents</h3>
          <ul className="space-y-3">
            <DownloadLink>Latest Monthly Factsheet</DownloadLink>
            <DownloadLink>Investment Outlook Report</DownloadLink>
            <DownloadLink>Scheme Information Document (SID / KIM / SAI)</DownloadLink>
            <DownloadLink>Addendums & Notices</DownloadLink>
          </ul>
        </div>
      </div>
    </ContentSection>
  );
};

export default DownloadsContent;