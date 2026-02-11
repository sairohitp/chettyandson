// components/pages/SitemapContent.tsx
import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

interface SitemapProps {
  setActiveView: (view: View) => void;
}

const SitemapSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div>
    <h3 className="mb-4">{title}</h3>
    <ul className="space-y-2">
      {children}
    </ul>
  </div>
);

const SitemapLink: React.FC<{ view: View; setActiveView: (view: View) => void; }> = ({ view, setActiveView }) => (
  <li>
    <button onClick={() => setActiveView(view)} className="text-blue-900 hover:underline text-left">
      {view}
    </button>
  </li>
);

const SitemapContent: React.FC<SitemapProps> = ({ setActiveView }) => {
  return (
    <ContentSection title={View.Sitemap}>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
        <SitemapSection title="Company">
          <SitemapLink view={View.AboutUs} setActiveView={setActiveView} />
          <SitemapLink view={View.OurPeople} setActiveView={setActiveView} />
          <SitemapLink view={View.InvestmentPhilosophy} setActiveView={setActiveView} />
          <SitemapLink view={View.GlobalResearch} setActiveView={setActiveView} />
          <SitemapLink view={View.Technology} setActiveView={setActiveView} />
          <SitemapLink view={View.CorporateCitizenship} setActiveView={setActiveView} />
          <SitemapLink view={View.ConciergeServices} setActiveView={setActiveView} />
          <SitemapLink view={View.MediaRoom} setActiveView={setActiveView} />
          <SitemapLink view={View.Careers} setActiveView={setActiveView} />
          <SitemapLink view={View.Contact} setActiveView={setActiveView} />
        </SitemapSection>
        
        <SitemapSection title="Our Investments">
            <SitemapLink view={View.OperatingCompanies} setActiveView={setActiveView} />
            <SitemapLink view={View.Portfolio} setActiveView={setActiveView} />
            <SitemapLink view={View.MutualFunds} setActiveView={setActiveView} />
            <SitemapLink view={View.FamilyTrust} setActiveView={setActiveView} />
            <SitemapLink view={View.VentureCapital} setActiveView={setActiveView} />
            <SitemapLink view={View.PrivateBanking} setActiveView={setActiveView} />
        </SitemapSection>

        <SitemapSection title="Investor Relations">
            <SitemapLink view={View.InvestorRelations} setActiveView={setActiveView} />
            <SitemapLink view={View.Reports} setActiveView={setActiveView} />
            <SitemapLink view={View.Letters} setActiveView={setActiveView} />
            <SitemapLink view={View.SECFilings} setActiveView={setActiveView} />
            <SitemapLink view={View.AnnualMeeting} setActiveView={setActiveView} />
            <SitemapLink view={View.CommonStock} setActiveView={setActiveView} />
        </SitemapSection>
        
        <SitemapSection title="Markets">
            <SitemapLink view={View.MarketRegulationOverview} setActiveView={setActiveView} />
            <SitemapLink view={View.CME} setActiveView={setActiveView} />
            <SitemapLink view={View.CBOT} setActiveView={setActiveView} />
            <SitemapLink view={View.NYMEX} setActiveView={setActiveView} />
            <SitemapLink view={View.COMEX} setActiveView={setActiveView} />
        </SitemapSection>

        <SitemapSection title="Education">
            <SitemapLink view={View.Education} setActiveView={setActiveView} />
            <SitemapLink view={View.CoursesLessons} setActiveView={setActiveView} />
            <SitemapLink view={View.TradingSimulator} setActiveView={setActiveView} />
            <SitemapLink view={View.VideoArchive} setActiveView={setActiveView} />
            <SitemapLink view={View.Podcasts} setActiveView={setActiveView} />
        </SitemapSection>
        
        <SitemapSection title="Insights">
            <SitemapLink view={View.Insights} setActiveView={setActiveView} />
            <SitemapLink view={View.Publications} setActiveView={setActiveView} />
            <SitemapLink view={View.EconomicResearch} setActiveView={setActiveView} />
            <SitemapLink view={View.MarketCommentary} setActiveView={setActiveView} />
            <SitemapLink view={View.ESG} setActiveView={setActiveView} />
        </SitemapSection>
        
         <SitemapSection title="Reference">
            <SitemapLink view={View.Fees} setActiveView={setActiveView} />
            <SitemapLink view={View.FindBroker} setActiveView={setActiveView} />
            <SitemapLink view={View.HolidayTradingHours} setActiveView={setActiveView} />
            <SitemapLink view={View.Membership} setActiveView={setActiveView} />
            <SitemapLink view={View.ToolsResources} setActiveView={setActiveView} />
            <SitemapLink view={View.Rulebooks} setActiveView={setActiveView} />
            <SitemapLink view={View.RuleFilings} setActiveView={setActiveView} />
        </SitemapSection>
        
        <SitemapSection title="Global Presence">
          <SitemapLink view={View.GlobalOffices} setActiveView={setActiveView} />
          <SitemapLink view={View.PartnerExchanges} setActiveView={setActiveView} />
        </SitemapSection>
        
        <SitemapSection title="Legal & Utilities">
          <SitemapLink view={View.Disclaimer} setActiveView={setActiveView} />
          <SitemapLink view={View.PrivacyPolicy} setActiveView={setActiveView} />
          <SitemapLink view={View.TermsOfUse} setActiveView={setActiveView} />
          <SitemapLink view={View.DataTermsOfUse} setActiveView={setActiveView} />
          <SitemapLink view={View.CookieNotice} setActiveView={setActiveView} />
          <SitemapLink view={View.ModernSlaveryAct} setActiveView={setActiveView} />
          <SitemapLink view={View.ReportSecurityConcern} setActiveView={setActiveView} />
          <SitemapLink view={View.Feedback} setActiveView={setActiveView} />
          <SitemapLink view={View.Settings} setActiveView={setActiveView} />
        </SitemapSection>
      </div>
    </ContentSection>
  );
};

export default SitemapContent;