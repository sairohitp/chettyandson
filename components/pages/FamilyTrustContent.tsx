// components/pages/FamilyTrustContent.tsx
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

const FamilyTrustContent: React.FC = () => {
  return (
    <ContentSection title={View.FamilyTrust}>
        <p className="text-xl leading-relaxed text-gray-800 -mt-4 mb-12">
            Preserving wealth across generations is a complex legal and administrative undertaking. Our Family Trust & Estate team provides the foundational architecture for your legacy, focusing on the meticulous creation of trusts, fiduciary administration, and the structural execution of your financial and philanthropic goals.
        </p>

        <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="mb-6 text-2xl">Our Philosophy: A Partnership for Generations</h3>
            <p className="text-gray-800">
                We view our role not as mere advisors, but as long-term partners to your family. Our approach is founded on the same principles that have guided Chetty & Son for over fifty years: prudence, a multi-generational time horizon, and an unwavering commitment to our clients' best interests. We take the time to understand your family's story, values, and vision for the future, ensuring that your legacy is not only preserved but flourishes.
            </p>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="mb-8 text-2xl">Our Fiduciary & Administrative Services</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <ServiceItem icon="shield" title="Trust Creation & Fiduciary Administration">
                    Expert creation of bespoke trust structures and comprehensive administration, ensuring adherence to your wishes, regulatory compliance, and prudent management of assets.
                </ServiceItem>
                <ServiceItem icon="file-text" title="Estate Settlement & Tax Strategy">
                    Meticulous and compassionate execution of estate plans, handling complex asset valuation, distribution, and sophisticated tax strategies with precision and care.
                </ServiceItem>
                <ServiceItem icon="archive" title="Charitable Trust & Foundation Structuring">
                    Building the legal and administrative framework for your philanthropic vision, including the establishment and management of private foundations and charitable remainder trusts.
                </ServiceItem>
                <ServiceItem icon="users" title="Family Governance & Succession Planning">
                    Facilitating the creation of family constitutions and governance structures to educate the next generation and ensure smooth, multi-generational succession.
                </ServiceItem>
            </div>
        </div>

        <div className="mt-16 pt-12 border-t border-gray-200">
            <div className="p-8 border border-gray-200 bg-gray-50/50 text-center">
                <h3 className="mb-4 text-2xl">Confidentiality and Discretion</h3>
                <p className="max-w-3xl mx-auto text-gray-800">
                    We understand the deeply personal nature of this work. Our team operates with the utmost confidentiality and discretion, providing a private, secure environment for your family to plan for its future. All inquiries and engagements are handled directly by our senior partners.
                </p>
                 <p className="mt-6 font-semibold">
                    To begin a confidential conversation, please contact our team at: 
                    <br/>
                    <a href="mailto:legacy@chettyandson.com" className="text-blue-900 hover:underline">legacy@chettyandson.com</a>
                </p>
            </div>
        </div>
    </ContentSection>
  );
};

export default FamilyTrustContent;