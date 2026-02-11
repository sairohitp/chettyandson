// components/pages/HomeContent.tsx
import React, { useState } from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';
import HoursStatus from '../HoursStatus';

interface HomeContentProps {
  setActiveView: (view: View) => void;
  scrollToSection?: string | null;
  setScrollToSection?: (id: string | null) => void;
}

const marketDataByCity: { [key: string]: { name: string; value: string; change: string; percentChange: string; isPositive: boolean }[] } = {
  'NYC': [
    { name: 'S&P 500', value: '5,487.03', change: '+12.45', percentChange: '+0.23%', isPositive: true },
    { name: 'Dow Jones', value: '39,112.16', change: '-38.62', percentChange: '-0.10%', isPositive: false },
    { name: 'Nasdaq', value: '17,858.68', change: '+53.53', percentChange: '+0.30%', isPositive: true },
    { name: 'Gold (USD/oz)', value: '2,330.50', change: '+8.20', percentChange: '+0.35%', isPositive: true },
    { name: 'Crude Oil (WTI)', value: '81.63', change: '-0.98', percentChange: '-1.19%', isPositive: false },
    { name: '10-Yr Treasury', value: '4.251%', change: '-0.012', percentChange: '-0.28%', isPositive: false },
  ],
  'London': [
    { name: 'FTSE 100', value: '8,281.55', change: '+33.63', percentChange: '+0.41%', isPositive: true },
    { name: 'FTSE 250', value: '20,498.72', change: '-12.50', percentChange: '-0.06%', isPositive: false },
    { name: 'GBP/USD', value: '1.2685', change: '+0.0031', percentChange: '+0.24%', isPositive: true },
    { name: 'EUR/GBP', value: '0.8451', change: '-0.0015', percentChange: '-0.18%', isPositive: false },
    { name: 'Brent Crude', value: '85.24', change: '-0.85', percentChange: '-0.99%', isPositive: false },
    { name: 'UK 10-Yr Gilt', value: '4.115%', change: '+0.021', percentChange: '+0.51%', isPositive: true },
  ],
  'Dubai': [
    { name: 'DFM General', value: '4,015.89', change: '+11.20', percentChange: '+0.28%', isPositive: true },
    { name: 'ADX General', value: '9,022.45', change: '-5.78', percentChange: '-0.06%', isPositive: false },
    { name: 'Tadawul (TASI)', value: '11,730.97', change: '+31.14', percentChange: '+0.27%', isPositive: true },
    { name: 'Emaar Prop.', value: '7.82', change: '+0.05', percentChange: '+0.64%', isPositive: true },
    { name: 'Emirates NBD', value: '16.50', change: '-0.10', percentChange: '-0.60%', isPositive: false },
    { name: 'USD/AED', value: '3.6725', change: '0.00', percentChange: '0.00%', isPositive: true },
  ],
  'Singapore': [
    { name: 'Straits Times (STI)', value: '3,322.81', change: '+18.45', percentChange: '+0.56%', isPositive: true },
    { name: 'MSCI Singapore', value: '310.55', change: '-0.91', percentChange: '-0.29%', isPositive: false },
    { name: 'USD/SGD', value: '1.3540', change: '+0.0011', percentChange: '+0.08%', isPositive: true },
    { name: 'CNH/SGD', value: '0.1865', change: '-0.0002', percentChange: '-0.11%', isPositive: false },
    { name: 'SG 10-Yr Bond', value: '3.158%', change: '-0.015', percentChange: '-0.47%', isPositive: false },
    { name: 'SGX Iron Ore', value: '106.50', change: '+1.25', percentChange: '+1.19%', isPositive: true },
  ],
  'Mumbai': [
    { name: 'NIFTY 50', value: '23,557.20', change: '+98.80', percentChange: '+0.42%', isPositive: true },
    { name: 'SENSEX', value: '77,429.50', change: '+322.10', percentChange: '+0.42%', isPositive: true },
    { name: 'NIFTY Bank', value: '51,703.95', change: '-56.15', percentChange: '-0.11%', isPositive: false },
    { name: 'NIFTY IT', value: '35,431.00', change: '+210.50', percentChange: '+0.60%', isPositive: true },
    { name: 'USD/INR', value: '83.55', change: '+0.08', percentChange: '+0.10%', isPositive: true },
    { name: 'India 10-Yr Bond', value: '7.012%', change: '-0.008', percentChange: '-0.11%', isPositive: false },
  ],
  'Sydney': [
    { name: 'ASX 200', value: '7,796.00', change: '-35.80', percentChange: '-0.46%', isPositive: false },
    { name: 'All Ordinaries', value: '8,039.30', change: '-38.10', percentChange: '-0.47%', isPositive: false },
    { name: 'AUD/USD', value: '0.6657', change: '+0.0012', percentChange: '+0.18%', isPositive: true },
    { name: 'NZD/AUD', value: '0.9188', change: '-0.0025', percentChange: '-0.27%', isPositive: false },
    { name: 'Aus 10-Yr Bond', value: '4.225%', change: '+0.035', percentChange: '+0.84%', isPositive: true },
    { name: 'Iron Ore (CNY)', value: '838.50', change: '-5.00', percentChange: '-0.59%', isPositive: false },
  ],
};

const MarketSnapshot: React.FC<{ city: string }> = ({ city }) => {
  const marketData = marketDataByCity[city] || marketDataByCity['NYC'];

  return (
    <ContentSection title="Market Snapshot">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {marketData.map(item => (
          <div key={item.name} className="p-4 border border-gray-200 bg-white text-center rounded-sm shadow-sm">
            <h4 className="font-semibold text-gray-800 text-sm truncate">{item.name}</h4>
            <p className="text-xl font-mono mt-2">{item.value}</p>
            <div className={`mt-1 text-sm font-semibold ${item.isPositive ? 'text-green-700' : 'text-red-700'}`}>
              <span>{item.change}</span>
              <span className="ml-2">({item.percentChange})</span>
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-gray-500 mt-4 text-right">
        Data as of {new Date().toLocaleDateString()}. For informational purposes only. Market data may be delayed.
      </p>
    </ContentSection>
  );
};

const ListItem: React.FC<{ view: View; children: React.ReactNode; setActiveView: (view: View) => void; }> = ({ view, children, setActiveView }) => (
  <li>
    <button onClick={() => setActiveView(view)} className="text-blue-900 hover:underline flex items-center">
      <i data-feather="link-2" className="w-4 h-4 mr-2"></i>
      {children}
    </button>
  </li>
);

const PrincipleCard: React.FC<{ icon: string; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="text-center">
    <div className="w-16 h-16 bg-gray-100 border border-gray-200 rounded-full mx-auto flex items-center justify-center mb-4">
      <i data-feather={icon} className="w-8 h-8 text-gray-700"></i>
    </div>
    <h3 className="mb-2">{title}</h3>
    <p className="text-gray-600">{children}</p>
  </div>
);

const PublicationCard: React.FC<{
  title: string;
  subtitle: string;
  visual: React.ReactNode;
}> = ({ title, subtitle, visual }) => (
  <div className="p-6 border border-gray-200 bg-gray-50/50 flex flex-col items-center text-center h-full">
    <div className="w-full h-32 flex items-center justify-center mb-4">
      {visual}
    </div>
    <h3 className="text-xl">{title}</h3>
    <p className="text-gray-600 flex-grow mt-2">{subtitle}</p>
  </div>
);

const StewardshipItem: React.FC<{ icon: string; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="flex items-start gap-4">
        <i data-feather={icon} className="w-6 h-6 text-blue-900 flex-shrink-0 mt-1"></i>
        <div>
            <h4 className="font-bold">{title}</h4>
            <p className="text-gray-700">{children}</p>
        </div>
    </div>
);

const HomeContent: React.FC<HomeContentProps> = ({ setActiveView, scrollToSection, setScrollToSection }) => {
  const [selectedCity, setSelectedCity] = useState('NYC');

  React.useEffect(() => {
    if (scrollToSection && setScrollToSection) {
      const element = document.getElementById(scrollToSection);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setScrollToSection(null);
    }
  }, [scrollToSection, setScrollToSection]);

  const featuredInsights = [
    {
      view: View.EconomicResearch,
      title: 'Global GDP Outlook 2025: Navigating a Divergent Recovery',
      summary: 'Our latest report analyzes the divergent paths of economic recovery across major economies, highlighting risks from inflation and geopolitical tensions.',
      author: 'Global Research Team'
    },
    {
      view: View.Cryptocurrencies,
      title: 'The Institutional Case for Bitcoin: A Sober Reassessment',
      summary: 'Beyond the hype, we assess Bitcoin\'s role as a potential portfolio diversifier and a non-sovereign store of value in the current macroeconomic environment.',
      author: 'A. Chetty'
    },
    {
      view: View.TradeWars,
      title: 'Semiconductor Tariffs: Reshaping the Global Tech Supply Chain',
      summary: 'An analysis of recent tariff escalations in the semiconductor industry and their potential long-term consequences for manufacturers and consumers.',
      author: 'Global Research Team'
    },
    {
      view: View.ProductAnalysis,
      title: 'Volatility Skew in Equity Indices: What is it Telling Us?',
      summary: 'An analysis of the options market\'s pricing of risk, focusing on the volatility skew in S&P 500 options and its implications for market sentiment.',
      author: 'K. Chetty'
    }
  ];

  return (
    <div className="space-y-24">
      <div className="bg-gray-50/50 border border-gray-200 p-4 rounded-sm space-y-8">
        <HoursStatus selectedCity={selectedCity} onSelectCity={setSelectedCity} />
        <MarketSnapshot city={selectedCity} />
      </div>

      <ContentSection title="C&S Advanced Trading Terminal">
        <div className="flex flex-col gap-8">
          <div className="w-full relative border border-gray-200 bg-gray-50 flex items-center justify-center" style={{ height: '225px' }}>
            <svg width="100%" height="100%" viewBox="0 0 500 250" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" className="max-w-full max-h-full">
              <rect width="500" height="250" fill="#f9fafb" />
              <g stroke="#e5e7eb" strokeWidth="1">
                {[50, 100, 150, 200, 250, 300, 350, 400, 450].map(x => <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="250" />)}
                {[50, 100, 150, 200].map(y => <line key={`h-${y}`} x1="0" y1={y} x2="500" y2={y} />)}
              </g>

              {/* Central Star */}
              <g transform="translate(250, 125) scale(0.9)">
                  <polygon points="0,-60 20,-20 60,0 20,20 0,60 -20,20 -60,0 -20,-20" fill="#1e3a8a"/>
                  <text x="0" y="5" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">The Brain</text>
              </g>

              {/* Nodes and Lines */}
              {[
                  { x: 80, y: 40, label: "REAL-TIME GLOBAL ACCESS" },
                  { x: 420, y: 40, label: "ALGORITHMIC EXECUTION" },
                  { x: 50, y: 210, label: "BLOCKCHAIN-ENHANCED" },
                  { x: 450, y: 210, label: "INDUSTRY 5.0 ALIGNED" },
                  { x: 250, y: 230, label: "CRYPTO SUPPORTED" }
              ].map((node, index) => {
                  const angle = Math.atan2(node.y - 125, node.x - 250);
                  const startX = 250 + 60 * Math.cos(angle);
                  const startY = 125 + 60 * Math.sin(angle);
                  
                  return (
                      <g key={index}>
                          <line x1={startX} y1={startY} x2={node.x} y2={node.y} stroke="#a0aec0" strokeWidth="2"/>
                          <circle cx={node.x} cy={node.y} r="6" fill="#1e3a8a" stroke="white" strokeWidth="2"/>
                          <text x={node.x} y={node.y - 15} textAnchor="middle" fill="#1a1a1a" fontSize="10" fontWeight="bold">
                              {node.label}
                          </text>
                      </g>
                  );
              })}
            </svg>
             <div className="absolute bottom-2 right-2 p-1 px-2 border border-gray-400 bg-white text-xs font-semibold text-gray-700">
                Our Terminal's North Star
            </div>
          </div>
          <div className="w-full">
            <p className="text-gray-800 text-lg text-left">
              Our proprietary, in-house trading terminal is engineered for Industry 5.0. It features real-time global market access, algorithmic execution, and blockchain-enhanced security for both traditional and digital assets, providing a durable competitive edge.
            </p>
            <button
              onClick={() => setActiveView(View.Technology)}
              className="text-blue-900 hover:underline font-semibold mt-4 flex items-center"
            >
              Explore Our Technology Edge
              <i data-feather="arrow-right" className="w-4 h-4 ml-1"></i>
            </button>
          </div>
        </div>
      </ContentSection>

      <ContentSection title="Private Banking: The Pinnacle of Service">
        <div className="p-6 border border-gray-200 bg-gray-50/50 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
                <div className="w-24 h-24 bg-white border border-gray-200 rounded-full mx-auto flex items-center justify-center">
                    <i data-feather="award" className="w-12 h-12 text-gray-700"></i>
                </div>
            </div>
            <div className="flex-grow">
                <p className="mt-3 text-gray-700">
                    An exclusive, by-invitation-only banking suite for our most valued clients. We offer absolute clarity, unparalleled benefits, and a service that redefines partnership.
                </p>
                <button
                onClick={() => setActiveView(View.PrivateBanking)}
                className="text-blue-900 hover:underline font-semibold mt-4 flex items-center"
                >
                Explore Private Banking
                <i data-feather="arrow-right" className="w-4 h-4 ml-1"></i>
                </button>
            </div>
        </div>
      </ContentSection>
      
      <ContentSection title="Family Trust & Estate: A Legacy of Trust">
        <div className="p-6 border border-gray-200 bg-gray-50/50 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
                <div className="w-24 h-24 bg-white border border-gray-200 rounded-full mx-auto flex items-center justify-center">
                    <i data-feather="key" className="w-12 h-12 text-gray-700"></i>
                </div>
            </div>
            <div className="flex-grow">
                <p className="mt-3 text-gray-700">
                    A highly specialized team offering bespoke, multigenerational wealth preservation and legacy planning. We work with a select number of families to create enduring strategies that reflect their unique values.
                </p>
                <button
                onClick={() => setActiveView(View.FamilyTrust)}
                className="text-blue-900 hover:underline font-semibold mt-4 flex items-center"
                >
                Explore Our Legacy Services
                <i data-feather="arrow-right" className="w-4 h-4 ml-1"></i>
                </button>
            </div>
        </div>
      </ContentSection>
      
      <ContentSection title="Concierge Services: A World of Access">
        <div className="p-6 border border-gray-200 bg-gray-50/50 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
                <div className="w-24 h-24 bg-white border border-gray-200 rounded-full mx-auto flex items-center justify-center">
                    <i data-feather="globe" className="w-12 h-12 text-gray-700"></i>
                </div>
            </div>
            <div className="flex-grow">
                <p className="mt-3 text-gray-700">
                   For our VVIP clients, we provide a dedicated, 24/7/365 global concierge service designed to manage every facet of life with seamless efficiency, from private aviation to exclusive accommodations.
                </p>
                <button
                onClick={() => setActiveView(View.ConciergeServices)}
                className="text-blue-900 hover:underline font-semibold mt-4 flex items-center"
                >
                Discover Our Concierge
                <i data-feather="arrow-right" className="w-4 h-4 ml-1"></i>
                </button>
            </div>
        </div>
      </ContentSection>

      <ContentSection title="Equity Investments: A Multi-Asset Mandate">
         <div className="p-6 border border-gray-200 bg-gray-50/50 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
                 <div className="w-24 h-24 bg-white border border-gray-200 rounded-full mx-auto flex items-center justify-center">
                    <i data-feather="box" className="w-12 h-12 text-gray-700"></i>
                </div>
            </div>
            <div className="flex-grow">
                <p className="mt-3 text-gray-700">
                    Our active trading division operates across a multi-asset universe, from traditional equities, derivatives, and forex to pioneering new instruments like our proprietary Physical Entity Tokens (PETs). We leverage our global reach and technological edge to manage risk and capture opportunities across all markets.
                </p>
                 <button
                    onClick={() => setActiveView(View.Portfolio)}
                    className="text-blue-900 hover:underline font-semibold mt-4 flex items-center"
                    >
                    Explore Our Asset Classes
                    <i data-feather="arrow-right" className="w-4 h-4 ml-1"></i>
                </button>
            </div>
        </div>
      </ContentSection>

      <ContentSection title="Mutual Funds: A Disciplined Approach">
        <div className="p-6 border border-gray-200 bg-gray-50/50 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
                 <div className="w-24 h-24 bg-white border border-gray-200 rounded-full mx-auto flex items-center justify-center">
                    <i data-feather="pie-chart" className="w-12 h-12 text-gray-700"></i>
                </div>
            </div>
            <div className="flex-grow">
                <p className="mt-3 text-gray-700">
                    We offer a select range of mutual funds managed according to our core philosophy of long-term value investing. These funds provide a straightforward way for investors to partner with us in our disciplined pursuit of growth.
                </p>
                 <button
                    onClick={() => setActiveView(View.MutualFunds)}
                    className="text-blue-900 hover:underline font-semibold mt-4 flex items-center"
                    >
                    Explore Our Funds
                    <i data-feather="arrow-right" className="w-4 h-4 ml-1"></i>
                </button>
            </div>
        </div>
      </ContentSection>
      
       <ContentSection title="Venture Capital: Seeding the Future">
        <div className="p-6 border border-gray-200 bg-gray-50/50 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
                <div className="w-24 h-24 bg-white border border-gray-200 rounded-full mx-auto flex items-center justify-center">
                    <i data-feather="sunrise" className="w-12 h-12 text-gray-700"></i>
                </div>
            </div>
            <div className="flex-grow">
                <p className="mt-3 text-gray-700">
                    Our dedicated deep tech arm invests in, empowers, and accelerates the world's most notable and cutting-edge startups, partnering with visionary founders to build the generational companies of tomorrow.
                </p>
                <button
                onClick={() => setActiveView(View.VentureCapital)}
                className="text-blue-900 hover:underline font-semibold mt-4 flex items-center"
                >
                Learn About Our Venture Arm
                <i data-feather="arrow-right" className="w-4 h-4 ml-1"></i>
                </button>
            </div>
        </div>
      </ContentSection>

      <ContentSection title="Operating Companies: A Portfolio of Enduring Businesses">
        <div className="p-6 border border-gray-200 bg-gray-50/50 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
                 <div className="w-24 h-24 bg-white border border-gray-200 rounded-full mx-auto flex items-center justify-center">
                    <i data-feather="briefcase" className="w-12 h-12 text-gray-700"></i>
                </div>
            </div>
            <div className="flex-grow">
                <p className="mt-3 text-gray-700">
                    Chetty & Son is a holding company for a diverse range of subsidiary businesses. Each company operates with significant autonomy, managed by teams who share our commitment to long-term value and durable competitive advantages.
                </p>
                 <button
                    onClick={() => setActiveView(View.OperatingCompanies)}
                    className="text-blue-900 hover:underline font-semibold mt-4 flex items-center"
                    >
                    View Our Companies
                    <i data-feather="arrow-right" className="w-4 h-4 ml-1"></i>
                </button>
            </div>
        </div>
      </ContentSection>

      <ContentSection title="From The Research Desk" id="research-desk">
        <div className="space-y-6">
          {featuredInsights.map((insight, index) => (
            <div key={index} className="p-6 border border-gray-200 bg-gray-50/50">
              <p className="text-sm text-gray-500">{insight.author}</p>
              <h3 className="mt-1 text-2xl">{insight.title}</h3>
              <p className="mt-3 text-gray-700">{insight.summary}</p>
              <button 
                onClick={() => setActiveView(insight.view)} 
                className="text-blue-900 hover:underline font-semibold mt-4 flex items-center"
              >
                Read More
                <i data-feather="arrow-right" className="w-4 h-4 ml-1"></i>
              </button>
            </div>
          ))}
        </div>
      </ContentSection>

      <ContentSection title="The C&S Press: The Tangible Asset of Knowledge">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <PublicationCard
                title="The Quarterly Review"
                subtitle="The definitive, hardbound journal for deep financial analysis."
                visual={<div className="w-24 h-32 bg-gray-800 text-white p-2 flex flex-col justify-between"><p className="text-xs">Q.R.</p><p className="text-2xl font-bold">C&S</p></div>}
            />
            <PublicationCard
                title="The Global Ledger"
                subtitle="Our ambitious daily financial newspaper, printed in over 7,000 languages."
                visual={<div className="w-32 h-24 bg-white border border-gray-300 p-2"><h4 className="text-xl font-serif border-b-2 border-black pb-1">TGL</h4></div>}
            />
            <PublicationCard
                title="The Chetty Compendium"
                subtitle="The ultimate 10-volume encyclopedia covering the entire spectrum of finance."
                 visual={<div className="h-24 flex items-end gap-0.5">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-full w-4 bg-gray-800"></div>)}</div>}
            />
        </div>
        <p className="text-center max-w-3xl mx-auto text-lg text-gray-700 mt-8">
          In an era of fleeting digital information, we reaffirm our commitment to substance, clarity, and permanence. The C&S Press is our global print media division, dedicated to producing the world's most insightful, meticulously crafted financial publications.
        </p>
         <div className="text-center mt-6">
            <button
                onClick={() => setActiveView(View.Publications)}
                className="text-blue-900 hover:underline font-semibold inline-flex items-center"
            >
                Explore The C&S Press
                <i data-feather="arrow-right" className="w-4 h-4 ml-1"></i>
            </button>
        </div>
      </ContentSection>

      <ContentSection title="Guiding Principles">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-4">
          <PrincipleCard icon="shield" title="Margin of Safety">
            We insist on a buffer between a business's intrinsic value and its market price to protect capital.
          </PrincipleCard>
          <PrincipleCard icon="trending-up" title="Long-Term Horizon">
            Our preferred holding period is forever. We believe true value compounds over generations, not quarters.
          </PrincipleCard>
          <PrincipleCard icon="briefcase" title="Business Ownership">
            We are business analysts, not market timers. We invest in businesses we understand, not abstract securities.
          </PrincipleCard>
        </div>
      </ContentSection>
      
      <ContentSection title="Our Social Contract: A Commitment Beyond Commerce">
        <div className="p-8 border border-gray-200 bg-gray-50/50 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
                <h3 className="flex items-center gap-3 text-xl mb-4">
                    <i data-feather="life-buoy" className="w-8 h-8 text-blue-900"></i>
                    Debt Resolution: A Helping Hand
                </h3>
                <p className="text-gray-700">
                    As a cornerstone of our CSR commitment, we offer a dedicated Debt Resolution service for individuals in financial distress. This is not a business line; it is a lifeline. We work alongside those facing trouble, providing expert guidance and compassionate support to help them regain their financial footing.
                </p>
            </div>
             <div>
                <h3 className="text-xl mb-4">Our Pillars of Stewardship</h3>
                <div className="space-y-6">
                    <StewardshipItem icon="wind" title="Sustainable Operations">
                        Our minimalist values guide our operations, from our energy-efficient green offices to our focus on resource efficiency, minimizing our corporate footprint.
                    </StewardshipItem>
                    <StewardshipItem icon="users" title="Community Philanthropy">
                        We actively partner with NGOs, sponsor community events, and empower our employees to volunteer, ensuring we contribute positively to the societies we serve.
                    </StewardshipItem>
                </div>
            </div>
        </div>
         <div className="text-center mt-6">
            <button
                onClick={() => setActiveView(View.CorporateCitizenship)}
                className="text-blue-900 hover:underline font-semibold inline-flex items-center"
            >
                Explore Our Corporate Citizenship
                <i data-feather="arrow-right" className="w-4 h-4 ml-1"></i>
            </button>
        </div>
      </ContentSection>

      <ContentSection title="A Commitment to Stewardship">
        <div className="text-xl leading-relaxed text-gray-800 space-y-4">
          <p>
            "For over five decades, our firm has operated on a simple principle: prudent management of capital with a focus on long-term value. We are not traders; we are owners of businesses. When you partner with us, you become a stakeholder in a collection of carefully selected enterprises that we believe have durable competitive advantages and competent, honest management."
          </p>
          <div className="text-right pt-2">
            <p className="font-bold">A. Chetty, Chairman</p>
            <button 
              onClick={() => setActiveView(View.Letters)} 
              className="text-base text-blue-900 hover:underline"
            >
              Read our Letters to Shareholders
            </button>
          </div>
        </div>
      </ContentSection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8 border-t border-gray-200">
        <ContentSection title="Regulatory & Client Information">
          <p>
            Chetty & Son is a registered investment adviser regulated by the appropriate authorities in the jurisdictions in which we operate. Our services are intended solely for accredited investors, institutional clients, and qualified purchasers as defined by applicable securities laws.
          </p>
          <p className="mt-4 pt-4 border-t border-gray-200 text-gray-600">
            This website is for informational purposes only and does not constitute an offer or solicitation. Please review our full legal disclaimer for more information.
          </p>
           <ul className="space-y-3 pt-2">
              <ListItem view={View.Disclaimer} setActiveView={setActiveView}>Read Full Disclaimer</ListItem>
              <ListItem view={View.Contact} setActiveView={setActiveView}>Contact for Qualified Inquiries</ListItem>
          </ul>
        </ContentSection>
        <ContentSection title="Official Notice">
          <p>
            If you have any questions about our services, please direct them to our corporate office. We do not make investment recommendations through unsolicited correspondence.
          </p>
          <p className="mt-4 pt-4 border-t border-gray-200 text-gray-600">
            All official communications and reports are available on this website. Please refer to the respective sections for authorized information.
          </p>
        </ContentSection>
      </div>

      <div className="border-t border-gray-200 pt-12">
        <ContentSection title="Fraudulent Claims Notice">
          <p className="font-semibold text-red-900">
            It has come to our attention that unauthorized individuals or organizations may be using the Chetty & Son name and logo to solicit funds or personal information fraudulently. Chetty & Son, its employees, and its affiliates will never use social media or messaging apps to request investments, administrative fees, or personal data.
          </p>
          <p className="mt-4">
            All official correspondence is conducted through our registered corporate channels. If you are contacted by anyone claiming to represent Chetty & Son in an unofficial capacity, do not respond. Please report any suspicious activity to the appropriate authorities and to our corporate office. We are not liable for any losses incurred from such fraudulent schemes.
          </p>
        </ContentSection>
      </div>
    </div>
  );
};

export default HomeContent;