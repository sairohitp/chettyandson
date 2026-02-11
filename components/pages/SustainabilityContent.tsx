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

const SustainabilityContent: React.FC = () => {
  return (
    <ContentSection title={View.Sustainability}>
      <p className="mb-8 text-gray-700">
        At Chetty & Son, our long-term perspective naturally aligns with sustainable business practices. We believe that responsible stewardship of environmental, social, and governance (ESG) factors is essential for creating durable value for our stakeholders and the communities in which our operating companies do business.
      </p>
       <p className="mb-8 text-gray-700">
        Our decentralized model empowers the management of our subsidiaries to identify and manage the ESG risks and opportunities most relevant to their specific industries. We provide oversight and resources to support these efforts.
      </p>
      <ul className="space-y-3">
        <DocLink>Annual Sustainability Report</DocLink>
        <DocLink>Climate Stewardship Policy</DocLink>
        <DocLink>Diversity and Inclusion Statement</DocLink>
      </ul>
    </ContentSection>
  );
};

export default SustainabilityContent;