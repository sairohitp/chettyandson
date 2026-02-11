// components/pages/AboutUsContent.tsx
import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

interface AboutUsContentProps {
  setActiveView: (view: View) => void;
}

const SummaryCard: React.FC<{
  icon: string;
  title: string;
  view: View;
  setActiveView: (view: View) => void;
  children: React.ReactNode;
}> = ({ icon, title, view, setActiveView, children }) => (
  <div className="p-6 border border-gray-200 bg-gray-50/50 flex flex-col">
    <div className="flex items-center gap-4 mb-3">
      <div className="flex-shrink-0 w-12 h-12 bg-white border border-gray-200 rounded-full flex items-center justify-center">
        <i data-feather={icon} className="w-6 h-6 text-gray-700"></i>
      </div>
      <h3 className="text-xl">{title}</h3>
    </div>
    <p className="text-gray-700 flex-grow">{children}</p>
    <button
      onClick={() => setActiveView(view)}
      className="text-blue-900 hover:underline font-semibold mt-4 flex items-center self-start"
    >
      Learn More
      <i data-feather="arrow-right" className="w-4 h-4 ml-1"></i>
    </button>
  </div>
);


const AboutUsContent: React.FC<AboutUsContentProps> = ({ setActiveView }) => {
  return (
    <ContentSection title={View.AboutUs}>
      <p className="text-xl leading-relaxed text-gray-800 -mt-4 mb-12">
        Founded in 1970 by A. Chetty, our firm was built on a foundation of integrity, discipline, and a long-term perspective. For over five decades, we have served as steadfast stewards of our clients' capital, navigating market cycles with a consistent and principled approach. We believe successful investing is about owning pieces of wonderful businesses for long periods, a philosophy that remains the bedrock of our firm today.
      </p>
      
      <div className="mt-16 pt-8 border-t border-gray-200">
        <h3 className="mb-8 text-2xl text-center">The Pillars of Chetty & Son</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <SummaryCard
                icon="shield"
                title="Investment Philosophy"
                view={View.InvestmentPhilosophy}
                setActiveView={setActiveView}
            >
                Our approach is straightforward: acquire stakes in businesses with durable competitive advantages at sensible prices, guided by a strict margin of safety.
            </SummaryCard>
             <SummaryCard
                icon="bar-chart-2"
                title="Research Edge"
                view={View.GlobalResearch}
                setActiveView={setActiveView}
            >
                Our proprietary research division, qGR, utilizes quantitative analysis and unconventional data to generate unique insights and "bring diction to prediction."
            </SummaryCard>
            <SummaryCard
                icon="trending-up"
                title="Equity Investments"
                view={View.Portfolio}
                setActiveView={setActiveView}
            >
                The heart of the firm. Our active trading division operates across a multi-asset universe, from traditional equities to our pioneering Physical Entity Tokens (PETs).
            </SummaryCard>
             <SummaryCard
                icon="cpu"
                title="Technology"
                view={View.Technology}
                setActiveView={setActiveView}
            >
                "The Brain," our in-house trading terminal, is the central nervous system of our operations, translating our philosophy into disciplined, real-world execution.
            </SummaryCard>
             <SummaryCard
                icon="sunrise"
                title="Venture Arm"
                view={View.VentureCapital}
                setActiveView={setActiveView}
            >
                Our dedicated deep tech venture arm invests in and nurtures the next generation of visionary founders building world-changing companies.
            </SummaryCard>
             <SummaryCard
                icon="key"
                title="Legacy Services"
                view={View.FamilyTrust}
                setActiveView={setActiveView}
            >
                Our dedicated Private Family Trust & Estate team provides bespoke, multigenerational wealth preservation and legacy planning for select families.
            </SummaryCard>
             <SummaryCard
                icon="globe"
                title="Concierge Services"
                view={View.ConciergeServices}
                setActiveView={setActiveView}
            >
                For our VVIP clients, we provide a 24/7 global concierge service, managing every facet of personal and professional life with seamless efficiency.
            </SummaryCard>
             <SummaryCard
                icon="map-pin"
                title="Global Presence"
                view={View.GlobalOffices}
                setActiveView={setActiveView}
            >
                With a strategic presence in key financial centers from New York to Sydney, our global footprint ensures we can serve clients and identify opportunities worldwide.
            </SummaryCard>
        </div>
      </div>
    </ContentSection>
  );
};

export default AboutUsContent;