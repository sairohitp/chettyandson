// components/pages/CorporateCitizenshipContent.tsx
import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const ServiceItem: React.FC<{ icon: string; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="flex items-start gap-4">
    <div className="flex-shrink-0 w-12 h-12 bg-gray-100 border border-gray-200 rounded-full flex items-center justify-center">
      <i data-feather={icon} className="w-6 h-6 text-gray-700"></i>
    </div>
    <div>
      <h3 className="mb-1">{title}</h3>
      <p className="text-gray-700">{children}</p>
    </div>
  </div>
);

const DocLink: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <li>
    <a href="#" className="text-blue-900 hover:underline flex items-center">
      <i data-feather="file-text" className="w-4 h-4 mr-2 flex-shrink-0"></i>
      {children}
    </a>
  </li>
);

const CorporateCitizenshipContent: React.FC = () => {
  return (
    <ContentSection title={View.CorporateCitizenship}>
        <p className="text-xl leading-relaxed text-gray-800 -mt-4 mb-12">
            We believe our responsibility extends far beyond the boardroom and the balance sheet. As a global financial institution, we have a profound duty to contribute to inclusive development and act as responsible stewards of the environment and the communities we serve. Our Corporate Social Responsibility (CSR) initiatives are not an obligation, but a core part of our identity.
        </p>

        <div className="mt-16 pt-8 border-t border-gray-200">
            <div className="p-8 border border-blue-200 bg-blue-50/50 text-center">
                <div className="w-24 h-24 bg-white border border-blue-200 rounded-full mx-auto flex items-center justify-center mb-4">
                    <i data-feather="life-buoy" className="w-12 h-12 text-blue-800"></i>
                </div>
                <h3 className="mb-4 text-2xl text-blue-900">Our Debt Resolution Initiative: A Helping Hand</h3>
                <p className="max-w-3xl mx-auto text-gray-800">
                    Financial hardship should not be a solitary struggle. As a cornerstone of our CSR commitment, we offer a dedicated Debt Resolution service for individuals in financial distress. This is not a business line; it is a lifeline. We do not run from those facing trouble—we work alongside them, providing expert guidance, compassionate support, and tangible solutions to help them regain their financial footing.
                </p>
                 <p className="mt-6 font-semibold">
                    If you or someone you know needs help, please reach out to our dedicated CSR support team at:
                    <br/>
                    <a href="mailto:csr.support@chettyandson.com" className="text-blue-900 hover:underline">csr.support@chettyandson.com</a>
                </p>
            </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="mb-8 text-2xl">Sustainability & Our Footprint</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <ServiceItem icon="archive" title="Minimalist Values in Practice">
                    Our philosophy of "less but better" extends to our operations. We prioritize substance over spectacle, minimizing waste, digitizing processes, and focusing on resource efficiency to reduce our corporate footprint.
                </ServiceItem>
                <ServiceItem icon="wind" title="Green & Sustainable Spaces">
                    Our global offices are designed to be low-impact, high-efficiency environments. We invest in LEED-certified buildings, renewable energy sources, and sustainable materials to create healthy, productive workspaces that respect our planet.
                </ServiceItem>
            </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="mb-8 text-2xl">Community Engagement & Philanthropy</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <ServiceItem icon="users" title="NGO Partnerships & Events">
                    We actively partner with and sponsor non-governmental organizations on a local and global scale, supporting events and initiatives focused on education, healthcare, and sustainable development.
                </ServiceItem>
                <ServiceItem icon="award" title="Employee Volunteer Programs">
                    We empower and encourage our employees to give back to their communities by providing paid volunteer days and matching charitable contributions to causes they are passionate about.
                </ServiceItem>
            </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="mb-8 text-2xl">Reports & Policies</h3>
             <p className="mb-8 text-gray-700">
                Our commitment to corporate citizenship is documented in our public reports and internal policies, ensuring transparency and accountability.
            </p>
            <ul className="space-y-3">
                <DocLink>Annual Corporate Citizenship Report</DocLink>
                <DocLink>Climate Stewardship Policy</DocLink>
                <DocLink>Diversity and Inclusion Statement</DocLink>
                <DocLink>Community Investment Program</DocLink>
            </ul>
        </div>
    </ContentSection>
  );
};

export default CorporateCitizenshipContent;