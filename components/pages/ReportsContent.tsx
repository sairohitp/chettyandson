import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const ReportLink: React.FC<{ year: number; type: 'Annual' | 'Interim' }> = ({ year, type }) => (
  <a href="#" className="text-blue-900 hover:underline">
    {year} {type} Report
  </a>
);

const ReportsContent: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 15 }, (_, i) => currentYear - i);

  return (
    <ContentSection title={View.Reports}>
      <p className="mb-8 text-gray-700">
        You can view the Annual and Interim reports of Chetty & Son below. These reports are provided for informational purposes only.
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-4">
        {years.map(year => (
          <div key={year} className="flex flex-col space-y-2">
            <h3>{year}</h3>
            <ReportLink year={year} type="Annual" />
            <ReportLink year={year} type="Interim" />
          </div>
        ))}
      </div>
    </ContentSection>
  );
};

export default ReportsContent;