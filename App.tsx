// App.tsx
import React, { useState, useEffect } from 'react';
import { View, OperatingCompany, Fund, InsightArticle } from './types';

// Import Components
import Header from './components/Header';
import Footer from './components/Footer';

// Import Page Content Components
import HomeContent from './components/pages/HomeContent';
import AboutUsContent from './components/pages/AboutUsContent';
import InvestmentPhilosophyContent from './components/pages/InvestmentPhilosophyContent';
import OurPeopleContent from './components/pages/OurPeopleContent';
import GlobalResearchContent from './components/pages/GlobalResearchContent';
import OperatingCompaniesContent from './components/pages/OperatingCompaniesContent';
import OperatingCompanyDetailContent from './components/pages/OperatingCompanyDetailContent';
import PortfolioContent from './components/pages/PortfolioContent';
import MutualFundsContent from './components/pages/MutualFundsContent';
import MutualFundDetailContent from './components/pages/MutualFundDetailContent';
import CorporateCitizenshipContent from './components/pages/CorporateCitizenshipContent';
import InvestorRelationsContent from './components/pages/InvestorRelationsContent';
import MediaRoomContent from './components/pages/MediaRoomContent';
import ReportsContent from './components/pages/ReportsContent';
import LettersContent from './components/pages/LettersContent';
import SECFilingsContent from './components/pages/SECFilingsContent';
import AnnualMeetingContent from './components/pages/AnnualMeetingContent';
import CommonStockContent from './components/pages/CommonStockContent';
import NavAndDividendContent from './components/pages/NavAndDividendContent';
import SubscriptionCenterContent from './components/pages/SubscriptionCenterContent';
import ExchangeContent from './components/pages/ExchangeContent';
import InsightsContent from './components/pages/InsightsContent';
import InsightDetailContent from './components/pages/InsightDetailContent';
import EducationContent from './components/pages/EducationContent';
import InternationalContent from './components/pages/InternationalContent';
import MarketRegulationContent from './components/pages/MarketRegulationContent';
import ReferenceContent from './components/pages/ReferenceContent';
import SearchContent from './components/pages/SearchContent';
import ContactContent from './components/pages/ContactContent';
import CareersContent from './components/pages/CareersContent';
import DisclaimerContent from './components/pages/DisclaimerContent';
import PrivacyPolicyContent from './components/pages/PrivacyPolicyContent';
import TermsOfUseContent from './components/pages/TermsOfUseContent';
import CookieNoticeContent from './components/pages/CookieNoticeContent';
import DataTermsOfUseContent from './components/pages/DataTermsOfUseContent';
import ModernSlaveryActContent from './components/pages/ModernSlaveryActContent';
import SitemapContent from './components/pages/SitemapContent';
import FeedbackContent from './components/pages/FeedbackContent';
import ReportSecurityConcernContent from './components/pages/ReportSecurityConcernContent';
import SettingsContent from './components/pages/SettingsContent';
import FamilyTrustContent from './components/pages/FamilyTrustContent';
import TechnologyContent from './components/pages/TechnologyContent';
import ConciergeContent from './components/pages/ConciergeContent';
import VentureCapitalContent from './components/pages/VentureCapitalContent';
import PrivateBankingContent from './components/pages/PrivateBankingContent';
import PublicationsContent from './components/pages/PublicationsContent';

declare const feather: any;

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>(View.Home);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCompany, setSelectedCompany] = useState<OperatingCompany | null>(null);
  const [selectedFund, setSelectedFund] = useState<Fund | null>(null);
  const [selectedInsight, setSelectedInsight] = useState<InsightArticle | null>(null);
  const [scrollToSection, setScrollToSection] = useState<string | null>(null);

  useEffect(() => {
    // Only scroll to top if we are NOT trying to scroll to a specific section on the home page.
    if (!(activeView === View.Home && scrollToSection)) {
      window.scrollTo(0, 0);
    }
    setTimeout(() => {
      if (typeof feather !== 'undefined') {
        feather.replace();
      }
    }, 50);
  }, [activeView]);

  const handleSelectCompany = (company: OperatingCompany) => {
    setSelectedCompany(company);
    setActiveView(View.OperatingCompanyDetail);
  };

  const handleSelectFund = (fund: Fund) => {
    setSelectedFund(fund);
    setActiveView(View.MutualFundDetail);
  };
  
  const handleSelectInsight = (insight: InsightArticle) => {
    setSelectedInsight(insight);
    setActiveView(View.InsightDetail);
  };

  const handleNavigateHomeWithScroll = () => {
    setActiveView(View.Home);
    setScrollToSection('research-desk');
  };

  const renderContent = () => {
    switch (activeView) {
      case View.Home: return <HomeContent setActiveView={setActiveView} scrollToSection={scrollToSection} setScrollToSection={setScrollToSection} />;
      case View.AboutUs: return <AboutUsContent setActiveView={setActiveView} />;
      case View.InvestmentPhilosophy: return <InvestmentPhilosophyContent />;
      case View.OurPeople: return <OurPeopleContent />;
      case View.GlobalResearch: return <GlobalResearchContent />;
      case View.OperatingCompanies: return <OperatingCompaniesContent onSelectCompany={handleSelectCompany} />;
      case View.OperatingCompanyDetail:
        if (selectedCompany) return <OperatingCompanyDetailContent company={selectedCompany} setActiveView={setActiveView} />;
        setActiveView(View.OperatingCompanies); return null;
      case View.Portfolio: return <PortfolioContent />;
      case View.MutualFunds: return <MutualFundsContent onSelectFund={handleSelectFund} />;
      case View.MutualFundDetail:
        if (selectedFund) return <MutualFundDetailContent fund={selectedFund} setActiveView={setActiveView} />;
        setActiveView(View.MutualFunds); return null;
      case View.FamilyTrust: return <FamilyTrustContent />;
      case View.VentureCapital: return <VentureCapitalContent />;
      case View.PrivateBanking: return <PrivateBankingContent />;
      case View.ConciergeServices: return <ConciergeContent />;
      case View.CorporateCitizenship: return <CorporateCitizenshipContent />;
      case View.InvestorRelations: return <InvestorRelationsContent setActiveView={setActiveView} />;
      case View.MediaRoom: return <MediaRoomContent />;
      case View.Reports: return <ReportsContent />;
      case View.Letters: return <LettersContent />;
      case View.SECFilings: return <SECFilingsContent />;
      case View.AnnualMeeting: return <AnnualMeetingContent />;
      case View.CommonStock: return <CommonStockContent />;
      case View.NavAndDividend: return <NavAndDividendContent />;
      case View.SubscriptionCenter: return <SubscriptionCenterContent />;
      case View.CME: case View.CBOT: case View.NYMEX: case View.COMEX:
        return <ExchangeContent title={activeView} />;
      case View.MarketRegulationOverview: return <MarketRegulationContent title={activeView} />;
      case View.Education: case View.CoursesLessons: case View.EventsWebinars: case View.VideoArchive: case View.Podcasts:
      case View.FuturesFundamentals: case View.TradingSimulator: case View.AnalyticTradingTools: case View.TradingChallenge:
      case View.AcademicResources: case View.PriceActionAlerts:
        return <EducationContent title={activeView} setActiveView={setActiveView} />;
      case View.Insights: case View.EconomicResearch: case View.ProductAnalysis: case View.MarketCommentary:
      case View.TradeWars: case View.ESG: case View.Cryptocurrencies: case View.EconomicReleaseCalendar: case View.MostValuableBrand:
        return <InsightsContent title={activeView} setActiveView={setActiveView} onSelectInsight={handleSelectInsight} onNavigateHome={handleNavigateHomeWithScroll} />;
      case View.Publications: return <PublicationsContent />;
      case View.InsightDetail:
        if (selectedInsight) return <InsightDetailContent insight={selectedInsight} setActiveView={setActiveView} onNavigateHome={handleNavigateHomeWithScroll} />;
        setActiveView(View.Insights); return null;
      case View.GlobalOffices: case View.PartnerExchanges:
      case View.InternationalLatinAmerica: case View.InternationalEMEA: case View.InternationalAsiaPacific:
        return <InternationalContent title={activeView} />;
      case View.Reference: case View.Fees: case View.FindBroker: case View.HolidayTradingHours: case View.Membership:
      case View.ToolsResources: case View.Rulebooks: case View.RuleFilings: case View.Notices: case View.RegulatoryGuidance:
      case View.PositionLimits: case View.RegistrarsAdvisories:
        return <ReferenceContent title={activeView} />;
      case View.Search: return <SearchContent query={searchQuery} setActiveView={setActiveView} />;
      case View.Contact: return <ContactContent setActiveView={setActiveView} />;
      case View.Careers: return <CareersContent />;
      case View.Technology: return <TechnologyContent />;
      
      // Footer links
      case View.Disclaimer: return <DisclaimerContent />;
      case View.PrivacyPolicy: return <PrivacyPolicyContent />;
      case View.TermsOfUse: return <TermsOfUseContent />;
      case View.CookieNotice: return <CookieNoticeContent />;
      case View.DataTermsOfUse: return <DataTermsOfUseContent />;
      case View.ModernSlaveryAct: return <ModernSlaveryActContent />;
      case View.Sitemap: return <SitemapContent setActiveView={setActiveView} />;
      case View.Feedback: return <FeedbackContent />;
      case View.ReportSecurityConcern: return <ReportSecurityConcernContent />;
      case View.Settings: return <SettingsContent />;

      default:
        return <HomeContent setActiveView={setActiveView} />;
    }
  };

  return (
    <div className="bg-[#fdfdfd] text-[#1a1a1a] font-sans text-[1.6rem] min-h-screen flex flex-col">
      <Header activeView={activeView} setActiveView={setActiveView} setSearchQuery={setSearchQuery} />
      <main className="flex-grow w-full max-w-7xl mx-auto px-6 py-12">
        {renderContent()}
      </main>
      <Footer setActiveView={setActiveView} />
    </div>
  );
};

export default App;