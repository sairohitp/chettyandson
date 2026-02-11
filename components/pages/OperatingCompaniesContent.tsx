import React from 'react';
import ContentSection from '../ContentSection';
import { View, OperatingCompany } from '../../types';
import { operatingCompanies } from '../../data/operatingCompanies';

interface OperatingCompaniesContentProps {
  onSelectCompany: (company: OperatingCompany) => void;
}

const CompanyItem: React.FC<{ company: OperatingCompany; onSelectCompany: (company: OperatingCompany) => void; }> = ({ company, onSelectCompany }) => (
  <div className="py-6 border-b border-gray-200">
    <h3>{company.name}</h3>
    <p className="mt-2 text-gray-700">{company.brief}</p>
    <div className="mt-3">
      <button onClick={() => onSelectCompany(company)} className="text-blue-900 hover:underline flex items-center text-sm font-semibold">
        View Details
        <i data-feather="arrow-right" className="w-4 h-4 ml-1"></i>
      </button>
    </div>
  </div>
);

const OperatingCompaniesContent: React.FC<OperatingCompaniesContentProps> = ({ onSelectCompany }) => {

  return (
    <ContentSection title={View.OperatingCompanies}>
      <p className="mb-8 text-gray-700">
        Chetty & Son is a holding company for a diverse range of subsidiary businesses. Each company operates with significant autonomy under the direction of its own management team. Below is a list of our principal operating companies.
      </p>
      
      <div className="space-y-4">
        {operatingCompanies.map(company => (
            <CompanyItem key={company.id} company={company} onSelectCompany={onSelectCompany} />
        ))}
      </div>

       <p className="mt-8 pt-4 border-t border-gray-200 text-sm text-gray-600">
        For reports related to specific subsidiaries, such as our energy presentations, please refer to the respective company's official communications.
      </p>
    </ContentSection>
  );
};

export default OperatingCompaniesContent;