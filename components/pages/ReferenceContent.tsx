// components/pages/ReferenceContent.tsx
import React from 'react';
import ContentSection from '../ContentSection';
import { View, RegulatoryDocument } from '../../types';
import { rulebooks, filings, notices, guidance, limits, advisories } from '../../data/regulation';

interface ReferenceContentProps {
    title: View;
}

const DocTable: React.FC<{ docs: RegulatoryDocument[] }> = ({ docs }) => (
    <div className="overflow-x-auto">
        <table className="min-w-full text-base">
            <thead className="border-b border-gray-300">
                <tr>
                    <th className="text-left font-bold p-3">Title</th>
                    <th className="text-left font-bold p-3">Date</th>
                    <th className="text-left font-bold p-3">Type</th>
                </tr>
            </thead>
            <tbody>
                {docs.map((doc, index) => (
                    <tr key={doc.id} className={`border-b border-gray-200 ${index % 2 === 0 ? 'bg-gray-50/50' : ''}`}>
                        <td className="p-3 font-semibold">
                            <a href="#" className="text-blue-900 hover:underline">{doc.title}</a>
                        </td>
                        <td className="p-3">{doc.date}</td>
                        <td className="p-3">{doc.type}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

const HolidayTable: React.FC = () => {
    const holidays = [
        { date: 'Jan 1, 2025', holiday: 'New Year\'s Day' },
        { date: 'Jan 20, 2025', holiday: 'Martin Luther King, Jr. Day' },
        { date: 'Feb 17, 2025', holiday: 'Presidents\' Day' },
        { date: 'Apr 18, 2025', holiday: 'Good Friday' },
        { date: 'May 26, 2025', holiday: 'Memorial Day' },
        { date: 'Jun 19, 2025', holiday: 'Juneteenth National Independence Day' },
        { date: 'Jul 4, 2025', holiday: 'Independence Day' },
        { date: 'Sep 1, 2025', holiday: 'Labor Day' },
        { date: 'Nov 27, 2025', holiday: 'Thanksgiving Day' },
        { date: 'Dec 25, 2025', holiday: 'Christmas Day' },
    ];
    return (
        <div className="overflow-x-auto max-w-md">
            <table className="min-w-full text-base">
                <thead className="border-b border-gray-300">
                    <tr>
                        <th className="text-left font-bold p-3">Date</th>
                        <th className="text-left font-bold p-3">Holiday</th>
                    </tr>
                </thead>
                <tbody>
                    {holidays.map((h, index) => (
                        <tr key={h.date} className={`border-b border-gray-200 ${index % 2 === 0 ? 'bg-gray-50/50' : ''}`}>
                            <td className="p-3">{h.date}</td>
                            <td className="p-3 font-semibold">{h.holiday}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};


const ReferenceContent: React.FC<ReferenceContentProps> = ({ title }) => {
    const renderPageContent = () => {
        switch(title) {
            case View.Rulebooks: return <DocTable docs={rulebooks} />;
            case View.RuleFilings: return <DocTable docs={filings} />;
            case View.Notices: return <DocTable docs={notices} />;
            case View.RegulatoryGuidance: return <DocTable docs={guidance} />;
            case View.PositionLimits: return <DocTable docs={limits} />;
            case View.RegistrarsAdvisories: return <DocTable docs={advisories} />;
            case View.HolidayTradingHours: return (
                <>
                    <p className="mb-8 text-gray-700">The following table lists the exchange holidays for the upcoming year. Markets will be closed on these days.</p>
                    <HolidayTable />
                </>
            );
            case View.FindBroker: return (
                <div className="space-y-4">
                    <p>To trade our products, you must open an account with a registered brokerage firm, also known as a Futures Commission Merchant (FCM). An FCM will maintain your account, process your orders, provide you with market access, and ensure your funds are properly segregated.</p>
                    <p>We do not provide direct brokerage services or recommend specific firms. When choosing a broker, you should consider factors such as commission rates, platform technology, customer service, and research tools.</p>
                     <p>A list of registered FCMs can typically be found on the websites of regulatory bodies like the National Futures Association (NFA) in the United States.</p>
                </div>
            );
            case View.Fees: return (
                <div className="space-y-4">
                    <p>Fee schedules for trading, clearing, and market data are available through our partner exchanges and clearing houses. Fees are a critical component of trading costs and can vary based on several factors.</p>
                     <ul className="list-disc list-inside space-y-2">
                        <li><strong>Product:</strong> Fees differ between various futures and options contracts.</li>
                        <li><strong>Account Type:</strong> Professional traders and institutions may have different fee structures than retail clients.</li>
                        <li><strong>Membership Status:</strong> Exchange members receive preferential fee rates.</li>
                        <li><strong>Execution Method:</strong> Fees for electronically traded contracts may differ from those for block trades.</li>
                    </ul>
                    <p>For detailed and official fee schedules, please refer to the resources published on the respective exchange websites.</p>
                </div>
            );
            case View.Membership:
                return (
                     <div className="space-y-4">
                        <p>Exchange membership offers significant advantages for professional traders and firms, including reduced trading fees, direct market access, and a voice in the governance of the marketplace.</p>
                        <h3 className="pt-4">Benefits of Membership</h3>
                        <ul className="list-disc list-inside space-y-2">
                            <li><strong>Cost Efficiency:</strong> Access the most competitive fee schedules for trading and clearing.</li>
                            <li><strong>Direct Access:</strong> Connect directly to our trading infrastructure for lower latency.</li>
                            <li><strong>Governance:</strong> Participate in the direction and rulemaking process of the exchange.</li>
                            <li><strong>Product Development:</strong> Provide input on new products and services.</li>
                        </ul>
                         <p>Several types of memberships are available, tailored to different business needs. For more information on eligibility and the application process, please contact our membership department.</p>
                    </div>
                );
            case View.ToolsResources:
                 return (
                    <div className="space-y-4">
                        <p>We provide a range of tools and resources to help market participants analyze data, manage risk, and execute their strategies more effectively.</p>
                        <ul className="list-disc list-inside space-y-2">
                             <li><a href="#" className="text-blue-900 hover:underline">Margin Calculator:</a> Estimate initial and maintenance margin requirements for futures positions.</li>
                             <li><a href="#" className="text-blue-900 hover:underline">Contract Specifications:</a> Find detailed information on all our products, including contract size, tick value, and trading hours.</li>
                             <li><a href="#" className="text-blue-900 hover:underline">Block Trade Browser:</a> View data on privately negotiated block trades.</li>
                             <li><a href="#" className="text-blue-900 hover:underline">Historical Data:</a> Access comprehensive historical price and volume data for research and backtesting.</li>
                        </ul>
                    </div>
                );
            default:
                return <p>This section provides important reference materials, tools, and regulatory information. Please select a category to view the relevant content.</p>;
        }
    };
  
    return (
        <ContentSection title={title}>
            {renderPageContent()}
        </ContentSection>
    );
};

export default ReferenceContent;
