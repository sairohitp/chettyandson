// components/Header.tsx
import React, { useState, useRef, useEffect } from 'react';
import { View } from '../types';

interface HeaderProps {
  activeView: View;
  setActiveView: (view: View) => void;
  setSearchQuery: (query: string) => void;
}

const NavLink: React.FC<{
  view: View;
  onNavigate: (view: View) => void;
  children: React.ReactNode;
  onMouseEnter: () => void;
}> = ({ view, onNavigate, children, onMouseEnter }) => (
  <button
    onClick={() => onNavigate(view)}
    onMouseEnter={onMouseEnter}
    className="px-3 py-2 text-lg text-gray-600 hover:text-black transition-colors duration-200"
  >
    {children}
  </button>
);

const SubMenuLink: React.FC<{
  view: View;
  onNavigate: (view: View) => void;
}> = ({ view, onNavigate }) => (
  <li>
    <button onClick={() => onNavigate(view)} className="block py-1 text-gray-700 hover:text-black hover:underline text-left">
      {view}
    </button>
  </li>
);

const SubMenuColumn: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
    <div>
        <h3 className="text-black border-b border-gray-200 pb-2 mb-3">{title}</h3>
        <ul className="space-y-2 text-base">
            {children}
        </ul>
    </div>
);

const Header: React.FC<HeaderProps> = ({ activeView, setActiveView, setSearchQuery }) => {
  const [query, setQuery] = React.useState('');
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchVisible) {
      searchInputRef.current?.focus();
    }
  }, [isSearchVisible]);
  
  const handleNavigation = (view: View) => {
    setActiveView(view);
    setActiveMenu(null);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setSearchQuery(query.trim());
      handleNavigation(View.Search);
      setQuery('');
      setIsSearchVisible(false);
    }
  };

  const menuItems: { [key: string]: { view: View, subItems?: any } } = {
    'Company': {
      view: View.AboutUs,
      subItems: (
        <div className="grid grid-cols-2 gap-x-8">
            <SubMenuColumn title="Company">
                <SubMenuLink view={View.AboutUs} onNavigate={handleNavigation} />
                <SubMenuLink view={View.OurPeople} onNavigate={handleNavigation} />
                <SubMenuLink view={View.InvestmentPhilosophy} onNavigate={handleNavigation} />
                <SubMenuLink view={View.GlobalResearch} onNavigate={handleNavigation} />
                <SubMenuLink view={View.Technology} onNavigate={handleNavigation} />
                <SubMenuLink view={View.CorporateCitizenship} onNavigate={handleNavigation} />
                <SubMenuLink view={View.ConciergeServices} onNavigate={handleNavigation} />
                <SubMenuLink view={View.MediaRoom} onNavigate={handleNavigation} />
                <SubMenuLink view={View.Careers} onNavigate={handleNavigation} />
                <SubMenuLink view={View.Contact} onNavigate={handleNavigation} />
            </SubMenuColumn>
            <SubMenuColumn title="Global Presence">
                <SubMenuLink view={View.GlobalOffices} onNavigate={handleNavigation} />
                <SubMenuLink view={View.PartnerExchanges} onNavigate={handleNavigation} />
                <SubMenuLink view={View.InternationalLatinAmerica} onNavigate={handleNavigation} />
                <SubMenuLink view={View.InternationalEMEA} onNavigate={handleNavigation} />
                <SubMenuLink view={View.InternationalAsiaPacific} onNavigate={handleNavigation} />
            </SubMenuColumn>
        </div>
      )
    },
    'Our Investments': {
      view: View.OperatingCompanies,
      subItems: (
        <SubMenuColumn title="Our Investments">
            <SubMenuLink view={View.OperatingCompanies} onNavigate={handleNavigation} />
            <SubMenuLink view={View.Portfolio} onNavigate={handleNavigation} />
            <SubMenuLink view={View.MutualFunds} onNavigate={handleNavigation} />
            <SubMenuLink view={View.FamilyTrust} onNavigate={handleNavigation} />
            <SubMenuLink view={View.VentureCapital} onNavigate={handleNavigation} />
            <SubMenuLink view={View.PrivateBanking} onNavigate={handleNavigation} />
        </SubMenuColumn>
      )
    },
    'Investor Relations': {
      view: View.InvestorRelations,
      subItems: (
        <SubMenuColumn title="Investor Relations">
            <SubMenuLink view={View.InvestorRelations} onNavigate={handleNavigation} />
            <SubMenuLink view={View.Reports} onNavigate={handleNavigation} />
            <SubMenuLink view={View.Letters} onNavigate={handleNavigation} />
            <SubMenuLink view={View.SECFilings} onNavigate={handleNavigation} />
            <SubMenuLink view={View.AnnualMeeting} onNavigate={handleNavigation} />
            <SubMenuLink view={View.CommonStock} onNavigate={handleNavigation} />
            <SubMenuLink view={View.NavAndDividend} onNavigate={handleNavigation} />
            <SubMenuLink view={View.SubscriptionCenter} onNavigate={handleNavigation} />
        </SubMenuColumn>
      )
    },
     'Markets': {
      view: View.CME,
      subItems: (
        <div className="grid grid-cols-2 gap-x-8">
            <SubMenuColumn title="Market Regulation">
                 <SubMenuLink view={View.MarketRegulationOverview} onNavigate={handleNavigation} />
            </SubMenuColumn>
            <SubMenuColumn title="Our Exchanges">
                <SubMenuLink view={View.CME} onNavigate={handleNavigation} />
                <SubMenuLink view={View.CBOT} onNavigate={handleNavigation} />
                <SubMenuLink view={View.NYMEX} onNavigate={handleNavigation} />
                <SubMenuLink view={View.COMEX} onNavigate={handleNavigation} />
            </SubMenuColumn>
        </div>
      )
    },
    'Education': {
      view: View.Education,
      subItems: (
        <div className="grid grid-cols-3 gap-x-8">
            <SubMenuColumn title="Learn">
                <SubMenuLink view={View.CoursesLessons} onNavigate={handleNavigation} />
                <SubMenuLink view={View.EventsWebinars} onNavigate={handleNavigation} />
                <SubMenuLink view={View.AcademicResources} onNavigate={handleNavigation} />
                <SubMenuLink view={View.FuturesFundamentals} onNavigate={handleNavigation} />
            </SubMenuColumn>
            <SubMenuColumn title="Practice">
                <SubMenuLink view={View.TradingSimulator} onNavigate={handleNavigation} />
                <SubMenuLink view={View.AnalyticTradingTools} onNavigate={handleNavigation} />
                <SubMenuLink view={View.TradingChallenge} onNavigate={handleNavigation} />
            </SubMenuColumn>
            <SubMenuColumn title="Follow the Markets">
                <SubMenuLink view={View.MarketCommentary} onNavigate={handleNavigation} />
                <SubMenuLink view={View.PriceActionAlerts} onNavigate={handleNavigation} />
                <SubMenuLink view={View.VideoArchive} onNavigate={handleNavigation} />
                <SubMenuLink view={View.Podcasts} onNavigate={handleNavigation} />
            </SubMenuColumn>
        </div>
      )
    },
     'Insights': {
      view: View.Insights,
      subItems: (
        <div className="grid grid-cols-2 gap-x-8">
            <SubMenuColumn title="Insights">
                <SubMenuLink view={View.EconomicResearch} onNavigate={handleNavigation} />
                <SubMenuLink view={View.ProductAnalysis} onNavigate={handleNavigation} />
                <SubMenuLink view={View.MarketCommentary} onNavigate={handleNavigation} />
                <SubMenuLink view={View.TradeWars} onNavigate={handleNavigation} />
                <SubMenuLink view={View.ESG} onNavigate={handleNavigation} />
                <SubMenuLink view={View.Cryptocurrencies} onNavigate={handleNavigation} />
                <SubMenuLink view={View.EconomicReleaseCalendar} onNavigate={handleNavigation} />
                <SubMenuLink view={View.MostValuableBrand} onNavigate={handleNavigation} />
            </SubMenuColumn>
             <SubMenuColumn title="The C&S Press">
                <SubMenuLink view={View.Publications} onNavigate={handleNavigation} />
            </SubMenuColumn>
        </div>
      )
    },
    'Reference': {
        view: View.Reference,
        subItems: (
            <div className="grid grid-cols-2 gap-x-8">
                <SubMenuColumn title="Resources">
                    <SubMenuLink view={View.Fees} onNavigate={handleNavigation} />
                    <SubMenuLink view={View.FindBroker} onNavigate={handleNavigation} />
                    <SubMenuLink view={View.HolidayTradingHours} onNavigate={handleNavigation} />
                    <SubMenuLink view={View.Membership} onNavigate={handleNavigation} />
                    <SubMenuLink view={View.ToolsResources} onNavigate={handleNavigation} />
                </SubMenuColumn>
                <SubMenuColumn title="Rules & Notices">
                    <SubMenuLink view={View.Rulebooks} onNavigate={handleNavigation} />
                    <SubMenuLink view={View.RuleFilings} onNavigate={handleNavigation} />
                    <SubMenuLink view={View.Notices} onNavigate={handleNavigation} />
                    <SubMenuLink view={View.RegulatoryGuidance} onNavigate={handleNavigation} />
                    <SubMenuLink view={View.PositionLimits} onNavigate={handleNavigation} />
                    <SubMenuLink view={View.RegistrarsAdvisories} onNavigate={handleNavigation} />
                </SubMenuColumn>
            </div>
        )
    }
  };

  return (
    <header 
        className="w-full sticky top-0 bg-white/95 backdrop-blur-md z-50"
        onMouseLeave={() => setActiveMenu(null)}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative flex items-center justify-center text-center py-6">
          
          <div className="absolute right-0 top-1/2 -translate-y-1/2 h-full flex items-center">
            {isSearchVisible ? (
              <form onSubmit={handleSearch} className="flex items-center bg-white border border-gray-300 rounded-full shadow-sm">
                <input
                  ref={searchInputRef}
                  type="search"
                  placeholder="Search..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-4 pr-2 py-2 text-base w-56 bg-transparent rounded-full focus:outline-none"
                />
                <button type="submit" className="px-2 text-gray-500 hover:text-black" aria-label="Submit search">
                  <i data-feather="search" className="w-5 h-5"></i>
                </button>
                <button 
                  type="button" 
                  onClick={() => setIsSearchVisible(false)} 
                  className="pr-3 pl-1 text-gray-500 hover:text-black"
                  aria-label="Close search"
                >
                  <i data-feather="x" className="w-5 h-5"></i>
                </button>
              </form>
            ) : (
              <button 
                onClick={() => setIsSearchVisible(true)}
                className="text-gray-500 hover:text-black p-2"
                aria-label="Open search"
              >
                <i data-feather="search" className="w-6 h-6"></i>
              </button>
            )}
          </div>

          <div className="flex flex-col items-center">
            <button onClick={() => handleNavigation(View.Home)} className="text-gray-900">
              <h1>Chetty & Son</h1>
              <p className="text-base text-gray-500 mt-2">EST. MCMLXX</p>
            </button>
          </div>
        </div>
      </div>
      
      <div className="w-full border-t border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
            <nav className="flex items-center justify-center">
                {Object.keys(menuItems).map((label) => (
                <NavLink
                    key={label}
                    view={menuItems[label].view}
                    onNavigate={handleNavigation}
                    onMouseEnter={() => {
                    setActiveMenu(label);
                    setIsSearchVisible(false);
                    }}
                >
                    {label}
                </NavLink>
                ))}
            </nav>
        </div>
      </div>

      {activeMenu && (
        <div className="absolute top-full left-0 w-full bg-white/95 backdrop-blur-md border-b border-l border-r border-gray-200">
            <div className="max-w-7xl mx-auto px-6 py-6">
                {menuItems[activeMenu]?.subItems}
            </div>
        </div>
      )}
    </header>
  );
};

export default Header;