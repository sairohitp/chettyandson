// components/pages/MarketRegulationContent.tsx
import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

interface MarketRegulationContentProps {
    title: string;
}

const MarketRegulationContent: React.FC<MarketRegulationContentProps> = ({ title }) => {
    
    const renderOverview = () => (
        <>
            <p className="mb-8 text-gray-700">
                We are committed to operating fair, transparent, and resilient markets. Our regulatory framework is designed to protect all market participants and ensure the integrity of the price discovery process. We work closely with regulatory bodies worldwide to maintain the highest standards of compliance and oversight.
            </p>
            <div className="p-6 border border-gray-200 bg-gray-50/50">
                <h3 className="text-xl font-bold mb-2">Our Regulatory Principles</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-800">
                    <li><strong>Market Integrity:</strong> Enforcing rules that prohibit abusive trading practices and ensure a level playing field.</li>
                    <li><strong>Transparency:</strong> Providing clear, accessible information on market rules, product specifications, and trading data.</li>
                    <li><strong>Risk Management:</strong> Maintaining robust clearing and settlement processes to mitigate counterparty risk.</li>
                    <li><strong>Compliance:</strong> Adhering to all applicable laws and regulations in the jurisdictions where we operate.</li>
                </ul>
            </div>
        </>
    );

    return (
        <ContentSection title={title}>
            {title === View.MarketRegulationOverview ? renderOverview() : <p>Content coming soon.</p>}
        </ContentSection>
    );
};

export default MarketRegulationContent;
