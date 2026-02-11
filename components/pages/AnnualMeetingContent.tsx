import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const DocLink: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <li>
    <a href="#" className="text-blue-900 hover:underline flex items-center">
      <i data-feather="file-text" className="w-4 h-4 mr-2 flex-shrink-0"></i>
      {children}
    </a>
  </li>
);

const AnnualMeetingContent: React.FC = () => {
  return (
    <ContentSection title={View.AnnualMeeting}>
      <p className="mb-4">
        The Chetty & Son Annual General Meeting is held each year to provide stakeholders with an opportunity to hear from management, ask questions, and vote on corporate matters.
      </p>
      <div className="p-4 border border-gray-200 bg-gray-50/50">
        <h3>2025 Annual General Meeting</h3>
        <p className="mt-2 text-gray-700">
          The meeting will take place on Saturday, May 3, 2025, at 9:00 AM Central Time. Further details regarding the location and webcast will be provided in the 2024 Annual Report and Proxy Statement.
        </p>
      </div>
      <div className="mt-8">
        <h3 className="mb-4">Meeting Materials</h3>
        <ul className="space-y-3">
          <DocLink>2024 Proxy Statement</DocLink>
          <DocLink>2023 Annual Report</DocLink>
          <DocLink>Visitor's Guide and Credentials Request</DocLink>
        </ul>
      </div>
    </ContentSection>
  );
};

export default AnnualMeetingContent;