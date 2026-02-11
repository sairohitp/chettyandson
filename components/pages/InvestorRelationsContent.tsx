import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

interface InvestorRelationsProps {
  setActiveView: (view: View) => void;
}

const HubLink: React.FC<{
  view: View;
  children: React.ReactNode;
  description: string;
  setActiveView: (view: View) => void;
}> = ({ view, children, description, setActiveView }) => (
  <div className="py-4 border-b border-gray-200">
    <button onClick={() => setActiveView(view)} className="text-blue-900 hover:underline text-xl font-semibold text-left">
      {children}
    </button>
    <p className="mt-1 text-gray-700">{description}</p>
  </div>
);

const InvestorRelationsContent: React.FC<InvestorRelationsProps> = ({ setActiveView }) => {
  const hubItems = [
    { view: View.MediaRoom, title: 'News & Events', description: 'View our latest official news and announcements.' },
    { view: View.Reports, title: View.Reports, description: 'Access our Annual and Interim financial reports.' },
    { view: View.SECFilings, title: 'SEC Filings', description: 'Review our filings with the U.S. Securities and Exchange Commission.' },
    { view: View.AnnualMeeting, title: 'Annual Meeting', description: 'Find information about our upcoming Annual General Meeting.' },
    { view: View.CommonStock, title: 'Common Stock Info', description: 'Details about our Class A and Class B common stock.' },
    { view: View.NavAndDividend, title: 'NAV & Dividends', description: 'Historical data on fund NAV and dividend payouts.' },
    { view: View.Downloads, title: View.Downloads, description: 'Download forms, factsheets, and other important documents.' },
    { view: View.SubscriptionCenter, title: View.SubscriptionCenter, description: 'Sign up for email alerts and investor newsletters.' },
  ];

  return (
    <ContentSection title={View.InvestorRelations}>
      <p className="mb-8">
        Welcome to the Investor Relations center. This section provides access to key financial information, shareholder documents, and resources to help you stay informed. Use the links below to navigate to the information you need.
      </p>
      <div className="space-y-4">
        {hubItems.map(item => (
          <HubLink
            key={item.view}
            view={item.view}
            description={item.description}
            setActiveView={setActiveView}
          >
            {item.title}
          </HubLink>
        ))}
      </div>
    </ContentSection>
  );
};

export default InvestorRelationsContent;