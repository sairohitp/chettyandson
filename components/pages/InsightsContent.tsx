import React from 'react';
import ContentSection from '../ContentSection';
import Breadcrumb from '../Breadcrumb';
import { View, InsightArticle, EconomicEvent } from '../../types';
import { research, commentary, analysis, calendarEvents, tradeWarsArticles, esgArticles, cryptoArticles } from '../../data/insights';

interface InsightsContentProps {
    title: View;
    setActiveView: (view: View) => void;
    onSelectInsight?: (insight: InsightArticle) => void;
    onNavigateHome?: () => void;
}

const ArticleList: React.FC<{ articles: InsightArticle[]; onSelectInsight: (insight: InsightArticle) => void; }> = ({ articles, onSelectInsight }) => (
  <ul className="space-y-4">
    {articles.map(article => (
      <li key={article.id} className="pb-4 border-b border-gray-200">
        <button onClick={() => onSelectInsight(article)} className="text-blue-900 hover:underline text-xl font-semibold text-left">
            {article.title}
        </button>
        <div className="text-sm text-gray-500 mt-1">
            <span>{article.date}</span> by <span>{article.author}</span>
        </div>
        <p className="text-gray-700 mt-2">{article.summary}</p>
      </li>
    ))}
  </ul>
);

const CalendarRow: React.FC<{ event: EconomicEvent }> = ({ event }) => {
    const importanceColor = {
        High: 'border-red-500',
        Medium: 'border-yellow-500',
        Low: 'border-gray-400',
    }[event.importance];

    return (
        <tr className="border-b border-gray-200">
            <td className={`p-3 border-l-4 ${importanceColor}`}>
                <div className="font-semibold">{event.event}</div>
                <div className="text-sm text-gray-600">{event.country}</div>
            </td>
            <td className="p-3 text-right font-mono">{event.time}</td>
            <td className="p-3 text-right font-mono">{event.actual}</td>
            <td className="p-3 text-right font-mono text-gray-600">{event.forecast}</td>
            <td className="p-3 text-right font-mono text-gray-600">{event.previous}</td>
        </tr>
    );
};

const EconomicCalendar: React.FC<{ events: EconomicEvent[] }> = ({ events }) => (
    <>
        <p className="mb-8 text-gray-700">
            Stay ahead of market-moving events with our calendar of key economic data releases. Note: All times are in UTC.
        </p>
        <div className="overflow-x-auto">
            <table className="min-w-full text-base">
                <thead className="border-b border-gray-300">
                    <tr>
                        <th className="text-left font-bold p-3">Event</th>
                        <th className="text-right font-bold p-3">Time</th>
                        <th className="text-right font-bold p-3">Actual</th>
                        <th className="text-right font-bold p-3">Forecast</th>
                        <th className="text-right font-bold p-3">Previous</th>
                    </tr>
                </thead>
                <tbody>
                    {events.map(event => <CalendarRow key={event.id} event={event} />)}
                </tbody>
            </table>
        </div>
    </>
);

const HubSection: React.FC<{ title: string; children: React.ReactNode; }> = ({ title, children }) => (
    <div>
        <h3 className="mb-4 border-b border-gray-200 pb-2">{title}</h3>
        <ul className="space-y-3 pt-2">
            {children}
        </ul>
    </div>
);

const HubLink: React.FC<{ view: View; description: string; setActiveView: (view: View) => void; }> = ({ view, description, setActiveView }) => (
    <li>
        <button onClick={() => setActiveView(view)} className="text-left w-full group">
            <h4 className="text-lg font-semibold text-blue-900 group-hover:underline">{view}</h4>
            <p className="text-gray-600 text-base">{description}</p>
        </button>
    </li>
);

const InsightsContent: React.FC<InsightsContentProps> = ({ title, setActiveView, onSelectInsight, onNavigateHome }) => {

    const breadcrumbPath = [{ label: View.Home, view: View.Home }, { label: title }];

    const renderPageContent = () => {
        const articlePageWrapper = (articles: InsightArticle[], intro: string) => (
             <>
                <p className="mb-8 text-gray-700">{intro}</p>
                <h3 className="mb-4 text-lg font-semibold">Corresponding Case Files</h3>
                {onSelectInsight && <ArticleList articles={articles} onSelectInsight={onSelectInsight} />}
            </>
        );

        switch (title) {
            case View.Insights:
                 return (
                    <>
                        <p className="mb-12 text-lg text-gray-700">
                           Expert analysis and timely market intelligence from our team. We provide in-depth research, product analysis, and market commentary to help you stay informed and navigate the complexities of the global markets.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <HubSection title="Core Research">
                                <HubLink view={View.EconomicResearch} description="Macroeconomic trends and global outlooks." setActiveView={setActiveView} />
                                <HubLink view={View.ProductAnalysis} description="Deep dives into specific asset classes." setActiveView={setActiveView} />
                                <HubLink view={View.MarketCommentary} description="Timely analysis of market-moving events." setActiveView={setActiveView} />
                            </HubSection>
                            <HubSection title="Thematic Insights">
                                <HubLink view={View.TradeWars} description="Analysis of tariffs and geopolitics." setActiveView={setActiveView} />
                                <HubLink view={View.ESG} description="The growing role of sustainable investing." setActiveView={setActiveView} />
                                <HubLink view={View.Cryptocurrencies} description="An institutional take on digital assets." setActiveView={setActiveView} />
                            </HubSection>
                        </div>
                    </>
                );
            case View.EconomicResearch:
                return articlePageWrapper(research, 'Access in-depth economic research and analysis from our team of experts, covering global macroeconomic trends, monetary policy, and their impact on asset classes.');
            case View.ProductAnalysis:
                 return articlePageWrapper(analysis, 'Explore detailed analysis on specific products and asset classes, including historical performance, volatility studies, and potential trading strategies.');
            case View.MarketCommentary:
                return articlePageWrapper(commentary, 'Read timely insights and market commentary from our team of analysts, providing perspective on daily market movements and key events.');
            case View.TradeWars:
                return articlePageWrapper(tradeWarsArticles, 'Global trade dynamics are a critical driver of market volatility and economic outlook. Our analysis focuses on the intricate web of tariffs, trade agreements, and geopolitical tensions that shape the flow of goods and capital worldwide.');
            case View.ESG:
                return articlePageWrapper(esgArticles, 'Environmental, Social, and Governance (ESG) factors are increasingly integral to investment analysis and risk management. Our insights explore the growing importance of sustainability in corporate strategy and its impact on long-term value creation.');
            case View.Cryptocurrencies:
                return articlePageWrapper(cryptoArticles, 'The world of digital assets is rapidly evolving, presenting both opportunities and challenges. Our analysis provides a sober, institutional perspective on cryptocurrencies, blockchain technology, and the broader digital asset ecosystem.');
            case View.EconomicReleaseCalendar:
                return <EconomicCalendar events={calendarEvents} />;
            case View.MostValuableBrand:
                 return (
                    <div className="space-y-4 text-gray-800">
                        <p className="text-lg">
                            We are proud to be recognized as a leading brand in the financial exchange industry, a testament to our enduring commitment to market integrity, innovation, and client success. This is not just an accolade; it is a reflection of the trust that market participants place in us every day.
                        </p>
                        <p>
                            Our brand value is built on a foundation of reliability, a diverse product portfolio that serves the needs of the global economy, and the advanced technology that powers our markets. From the agricultural heartland to the world's financial centers, our markets provide the essential tools for managing risk and discovering price.
                        </p>
                         <p>
                            As we look to the future, we remain dedicated to the principles that have defined our brand and driven our success: fostering transparent markets, empowering our clients with data and analytics, and building a more secure financial future for all.
                        </p>
                    </div>
                 );
            default:
                return (
                    <>
                       <p>This section will provide detailed analysis and insights on {title}. Our team is currently developing this content to provide you with expert commentary and in-depth research.</p>
                       <p>Please check back soon for updates.</p>
                   </>
                );
        }
    };

  return (
    <>
      {title !== View.Insights && title !== View.EconomicReleaseCalendar && title !== View.MostValuableBrand && (
          <Breadcrumb path={breadcrumbPath} setActiveView={setActiveView} onNavigateHome={onNavigateHome} />
      )}
      <ContentSection title={title}>
        {renderPageContent()}
      </ContentSection>
    </>
  );
};

export default InsightsContent;