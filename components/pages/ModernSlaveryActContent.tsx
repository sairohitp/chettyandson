import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const ModernSlaveryActContent: React.FC = () => {
  return (
    <ContentSection title={View.ModernSlaveryAct}>
        <p className="text-lg text-gray-600 -mt-4 mb-8">Transparency Statement</p>
        <div className="space-y-4 text-gray-700">
            <p>
                This statement is made pursuant to section 54(1) of the Modern Slavery Act 2015 and constitutes our group's slavery and human trafficking statement for the current financial year.
            </p>
            <h3 className="pt-4">Our Commitment</h3>
            <p>
                Chetty & Son is committed to the highest standards of ethical conduct and integrity in its business activities and to preventing slavery and human trafficking in its business and supply chains. Our decentralized structure means that our subsidiary companies are responsible for their own supply chain diligence, but we provide oversight and expect all entities within our group to adhere to this commitment.
            </p>
             <h3 className="pt-4">Our Policies</h3>
            <p>
                Our Code of Business Conduct and Ethics outlines our zero-tolerance approach to modern slavery. We expect all who work with us or on our behalf to support and uphold these principles.
            </p>
        </div>
    </ContentSection>
  );
};

export default ModernSlaveryActContent;