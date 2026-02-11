import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const AssetClassCard: React.FC<{ icon: string; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="p-6 border border-gray-200 bg-gray-50/50 flex flex-col">
    <div className="flex items-center gap-4 mb-3">
      <div className="flex-shrink-0 w-12 h-12 bg-white border border-gray-200 rounded-full flex items-center justify-center">
        <i data-feather={icon} className="w-6 h-6 text-gray-700"></i>
      </div>
      <h3 className="text-xl">{title}</h3>
    </div>
    <p className="text-gray-700 flex-grow">{children}</p>
  </div>
);

const PortfolioContent: React.FC = () => {
  return (
    <ContentSection title={View.Portfolio}>
      <p className="text-xl leading-relaxed text-gray-800 -mt-4 mb-12">
        This is the heart of the firm—our active trading and investment division. It is the engine that pumps capital, driven by our proprietary research and disciplined philosophy. Our team operates across a diverse spectrum of asset classes, empowered by our state-of-the-art technology to identify and act on opportunities globally.
      </p>

      <div className="mt-16 pt-8 border-t border-gray-200">
        <div className="p-8 border border-gray-200 bg-gray-50/50 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
                 <div className="w-24 h-24 bg-white border border-gray-200 rounded-full mx-auto flex items-center justify-center">
                    <i data-feather="box" className="w-12 h-12 text-gray-700"></i>
                </div>
            </div>
            <div className="flex-grow">
                <h3 className="text-2xl">Pioneering a New Asset Class: Physical Entity Tokens (PETs)</h3>
                <p className="mt-3 text-gray-700">
                    In our relentless pursuit of innovation, Chetty & Son has pioneered a proprietary new asset class: **Physical Entity Tokens (PETs)**. A PET is a digital token that represents direct, fractional ownership of a high-value, real-world physical entity. This groundbreaking instrument unlocks the monetary value of previously illiquid assets, creating entirely new markets for our clients.
                </p>
                <p className="mt-3 text-gray-700">
                    Investors can now go long, short, or hold positions on iconic assets such as a landmark skyscraper, a championship sports stadium, or a portfolio of historical artifacts. PETs represent the future of asset tokenization, and they are exclusively available through Chetty & Son.
                </p>
            </div>
        </div>
      </div>
      
      <div className="mt-16 pt-8 border-t border-gray-200">
        <h3 className="mb-8 text-2xl text-center">Our Multi-Asset Universe</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AssetClassCard icon="bar-chart-2" title="Equities (Stocks)">
                Direct ownership stakes in publicly traded companies, selected based on our rigorous, value-oriented research.
            </AssetClassCard>
             <AssetClassCard icon="layers" title="Derivatives">
                Sophisticated use of options, futures, and bespoke contracts for managing risk and expressing high-conviction market views.
            </AssetClassCard>
             <AssetClassCard icon="database" title="Precious Metals">
                Strategic positions in physical gold and silver, serving as traditional safe-haven assets and a hedge against inflation.
            </AssetClassCard>
             <AssetClassCard icon="pie-chart" title="Pooled Funds">
                Utilizing Exchange-Traded Funds and Mutual Funds for tactical, diversified exposure to broad market indices and specific sectors.
            </AssetClassCard>
             <AssetClassCard icon="archive" title="Fixed Income">
                Investments in government bonds and the debt of Public Sector Undertakings (PSUs) for stable returns and capital preservation.
            </AssetClassCard>
             <AssetClassCard icon="dollar-sign" title="Forex">
                Operating 24/7, our Forex desk executes large-scale currency transactions, managing exposure for our global operations and capitalizing on macroeconomic shifts.
            </AssetClassCard>
            <AssetClassCard icon="users" title="Private Equity">
                Direct, long-term investments in high-potential private companies. We act as strategic partners, not just financiers, to build enduring value.
            </AssetClassCard>
            <AssetClassCard icon="sunrise" title="Venture Capital">
                Seeding the future. We provide early-stage funding to disruptive startups and visionary founders poised to redefine their industries.
            </AssetClassCard>
            <AssetClassCard icon="cpu" title="Digital Assets & Cryptocurrencies">
                Active trading of major cryptocurrencies like Bitcoin and Ethereum, complemented by strategic investments in institutional-grade mining operations to secure the network and generate yield.
            </AssetClassCard>
            <AssetClassCard icon="image" title="Non-Fungible Tokens (NFTs)">
                Strategic investments in high-value NFTs, focusing on digital art, collectibles, and tokenized real-world assets. Our approach combines cultural trend analysis with rigorous valuation.
            </AssetClassCard>
            <AssetClassCard icon="key" title="Tokenized Assets & Special Coins">
                Beyond our proprietary PETs, we invest in and develop specialized tokens representing unique assets, from carbon credits to intellectual property rights, creating new liquid markets.
            </AssetClassCard>
            <AssetClassCard icon="target" title="Prediction Markets & Event Contracts">
                Utilizing sophisticated quantitative models to participate in global prediction markets, capitalizing on event-driven outcomes in finance, politics, and technology.
            </AssetClassCard>
        </div>
      </div>
    </ContentSection>
  );
};

export default PortfolioContent;