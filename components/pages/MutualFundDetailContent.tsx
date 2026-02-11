import React from 'react';
import ContentSection from '../ContentSection';
import { View, Fund } from '../../types';

interface MutualFundDetailProps {
  fund: Fund;
  setActiveView: (view: View) => void;
}

declare const feather: any;

const TradingViewWidget: React.FC<{ symbol: string }> = ({ symbol }) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [status, setStatus] = React.useState<'loading' | 'loaded' | 'error'>('loading');

  // Effect to re-run feather icons when the error state appears
  React.useEffect(() => {
    if (status === 'error') {
      // A slight delay ensures the element is in the DOM before feather tries to replace it
      setTimeout(() => {
          if (typeof feather !== 'undefined') {
            feather.replace();
          }
      }, 0);
    }
  }, [status]);

  React.useEffect(() => {
    const scriptContainer = containerRef.current;
    if (!scriptContainer) return;

    // Set a timeout as a fallback for script loading issues (e.g., ad blockers)
    const timeoutId = setTimeout(() => {
        setStatus('error');
    }, 10000); // 10-second timeout

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-mini-chart.js';
    script.async = true;
    script.type = 'text/javascript';
    script.innerHTML = JSON.stringify({
      "symbol": symbol,
      "width": "100%",
      "height": "100%",
      "locale": "en",
      "dateRange": "12M",
      "colorTheme": "light",
      "isTransparent": false,
      "autosize": true,
      "largeChartUrl": ""
    });

    script.onload = () => {
      setStatus('loaded');
      clearTimeout(timeoutId);
    };
    
    script.onerror = () => {
      setStatus('error');
      clearTimeout(timeoutId);
    };

    scriptContainer.appendChild(script);

    // Cleanup function
    return () => {
      clearTimeout(timeoutId);
      if (scriptContainer) {
        scriptContainer.innerHTML = '';
      }
    };
  }, [symbol]);

  return (
    <div className="w-full h-[300px]">
      {status === 'loading' && (
        <div className="w-full h-full bg-gray-50 border border-gray-200 flex items-center justify-center">
          <p className="text-gray-500">Loading Chart...</p>
        </div>
      )}
      {status === 'error' && (
        <div className="w-full h-full bg-gray-100 border border-gray-200 flex items-center justify-center p-4">
          <div className="text-center text-gray-600">
            <i data-feather="alert-triangle" className="w-8 h-8 mx-auto mb-2"></i>
            <p>The performance chart could not be loaded.</p>
            <p className="text-sm mt-1">This may be due to a network issue or a browser extension.</p>
          </div>
        </div>
      )}
      {/* This container is where the script will inject the widget. It's only visible when loaded. */}
      <div
        ref={containerRef}
        className="tradingview-widget-container h-full w-full"
        style={{ display: status === 'loaded' ? 'block' : 'none' }}
      />
    </div>
  );
};


const Section: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
  <div className="mt-16">
    <h3 className="border-b border-gray-200 pb-3 mb-6">{title}</h3>
    <div className="text-gray-800 leading-relaxed space-y-4">
      {children}
    </div>
  </div>
);

const Metric: React.FC<{ label: string; value: string; isMono?: boolean }> = ({ label, value, isMono = true }) => (
    <div className="flex justify-between border-b border-gray-100 py-2">
        <span className="text-gray-700">{label}</span>
        <span className={`${isMono ? 'font-mono' : 'font-sans'} font-semibold text-right`}>{value}</span>
    </div>
);


const MutualFundDetailContent: React.FC<MutualFundDetailProps> = ({ fund, setActiveView }) => {
  return (
    <div>
      <button 
        onClick={() => setActiveView(View.MutualFunds)} 
        className="text-blue-900 hover:underline mb-8 flex items-center text-base"
      >
        <i data-feather="arrow-left" className="w-4 h-4 mr-2"></i>
        Back to All Mutual Funds
      </button>

      <ContentSection title={fund.name}>
        <p className="text-lg text-gray-600 -mt-4 mb-8">{fund.schemeType}</p>
        
        <div className="space-y-16">
            <div>
                 <h3 className="border-b border-gray-200 pb-3 mb-6">Key Metrics & Fund Facts</h3>
                 <div className="text-base space-y-1 grid grid-cols-1 md:grid-cols-2 gap-x-12">
                    <Metric label="Latest NAV" value={`$${fund.nav}`} />
                    <Metric label="Inception Date" value={fund.inceptionDate} isMono={false} />
                    <Metric label="Assets (AUM)" value={`$${fund.aum}`} />
                    <Metric label="Benchmark" value={fund.benchmark} isMono={false} />
                    <Metric label="Expense Ratio" value={fund.expenseRatio} />
                    <Metric label="Minimum Investment" value={fund.minInvestment} />
                    <Metric label="Risk Profile" value={fund.riskProfile.rating} isMono={false} />
                    <Metric label="Exit Load" value={fund.exitLoad} isMono={false} />
                 </div>
            </div>

            <Section title="NAV Performance">
                <TradingViewWidget symbol={fund.ticker} />
            </Section>

            <Section title="Investment Objective">
                <p className="text-gray-800 leading-relaxed">{fund.objective}</p>
            </Section>

            <Section title="Risk Profile">
                <p className="text-gray-800 leading-relaxed">{fund.riskProfile.description}</p>
            </Section>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <Section title="Top 10 Holdings">
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-base">
                        <thead className="border-b border-gray-300">
                            <tr>
                            <th className="text-left font-bold p-3">Company</th>
                            <th className="text-right font-bold p-3">% Assets</th>
                            </tr>
                        </thead>
                        <tbody>
                            {fund.holdings.slice(0, 10).map((holding, index) => (
                            <tr key={holding.name} className={`border-b border-gray-200 ${index % 2 === 0 ? 'bg-gray-50/50' : ''}`}>
                                <td className="p-3 font-semibold">{holding.name}</td>
                                <td className="p-3 text-right font-mono">{holding.percentage.toFixed(1)}%</td>
                            </tr>
                            ))}
                        </tbody>
                        </table>
                    </div>
                </Section>

                <Section title="Portfolio Allocation">
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-base">
                        <thead className="border-b border-gray-300">
                            <tr>
                            <th className="text-left font-bold p-3">Sector</th>
                            <th className="text-right font-bold p-3">% Assets</th>
                            </tr>
                        </thead>
                        <tbody>
                            {fund.sectorAllocation.map((item, index) => (
                            <tr key={item.sector} className={`border-b border-gray-200 ${index % 2 === 0 ? 'bg-gray-50/50' : ''}`}>
                                <td className="p-3 font-semibold">{item.sector}</td>
                                <td className="p-3 text-right font-mono">{item.percentage.toFixed(1)}%</td>
                            </tr>
                            ))}
                        </tbody>
                        </table>
                    </div>
                </Section>
            </div>


             <Section title="Fund Manager">
                <p className="font-bold text-lg">{fund.fundManager.name}</p>
                <p className="text-gray-800 leading-relaxed mt-2">{fund.fundManager.bio}</p>
            </Section>
        </div>

         <p className="mt-12 pt-8 border-t border-gray-200 text-sm text-gray-600">
            <strong>Disclaimer:</strong> Mutual fund investments are subject to market risks, read all scheme related documents carefully. The NAVs of the schemes may go up or down depending upon the factors and forces affecting the securities market. Past performance is not indicative of future results. The asset allocations shown are as of the last portfolio disclosure and are subject to change. Chart data is provided by TradingView for illustrative purposes and may be delayed.
        </p>
      </ContentSection>
    </div>
  );
};

export default MutualFundDetailContent;