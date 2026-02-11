import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const GovernanceDocument: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <li>
    <a href="#" className="text-blue-900 hover:underline flex items-center">
      <i data-feather="file-text" className="w-4 h-4 mr-2 flex-shrink-0"></i>
      {children}
    </a>
  </li>
);

const GovernanceContent: React.FC = () => {
  return (
    <ContentSection title={View.Governance}>
      <p className="mb-8 text-gray-700">
        Chetty & Son is committed to the highest standards of corporate governance and ethical conduct. Our governance structure is designed to ensure accountability, transparency, and the long-term protection of stakeholder interests.
      </p>
      <ul className="space-y-3">
        <GovernanceDocument>Board of Directors Charter</GovernanceDocument>
        <GovernanceDocument>Code of Business Conduct and Ethics</GovernanceDocument>
        <GovernanceDocument>Audit Committee Charter</GovernanceDocument>
        <GovernanceDocument>Compensation Committee Charter</GovernanceDocument>
        <GovernanceDocument>Nominating and Governance Committee Charter</GovernanceDocument>
      </ul>
    </ContentSection>
  );
};

export default GovernanceContent;
