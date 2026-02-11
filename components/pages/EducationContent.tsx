import React from 'react';
import ContentSection from '../ContentSection';
import { View, EducationResource } from '../../types';
import { courses, webinars, videos, podcasts, academicResources } from '../../data/education';

interface EducationContentProps {
    title: View;
    setActiveView?: (view: View) => void;
}

const HubSection: React.FC<{ 
    title: string; 
    children: React.ReactNode; 
}> = ({ title, children }) => (
    <div>
        <h3 className="mb-4 border-b border-gray-200 pb-2">{title}</h3>
        <ul className="space-y-3 pt-2">
            {children}
        </ul>
    </div>
);

const HubLink: React.FC<{ 
    view: View; 
    description: string; 
    setActiveView: (view: View) => void;
}> = ({ view, description, setActiveView }) => (
    <li>
        <button onClick={() => setActiveView(view)} className="text-left w-full group">
            <h4 className="text-lg font-semibold text-blue-900 group-hover:underline">{view}</h4>
            <p className="text-gray-600 text-base">{description}</p>
        </button>
    </li>
);

const ResourceList: React.FC<{ resources: EducationResource[] }> = ({ resources }) => (
  <ul className="space-y-4">
    {resources.map(item => (
      <li key={item.id} className="pb-4 border-b border-gray-200">
        <a href="#" className="text-blue-900 hover:underline text-xl font-semibold">{item.title}</a>
        <div className="text-sm text-gray-500 mt-1 flex items-center gap-x-4">
            <span>{item.date}</span>
            {item.author && <span>by {item.author}</span>}
            {item.duration && <span>Duration: {item.duration}</span>}
        </div>
        <p className="text-gray-700 mt-2">{item.description}</p>
      </li>
    ))}
  </ul>
);

const CourseCard: React.FC<{ course: EducationResource }> = ({ course }) => (
    <div className="border border-gray-200 bg-white p-6 flex flex-col">
        <h3 className="text-blue-900">{course.title}</h3>
        <div className="text-sm mt-2 flex items-center gap-x-4 text-gray-600">
            <span className="font-semibold">{course.level}</span>
            <span>{course.duration}</span>
        </div>
        <p className="flex-grow mt-3 text-gray-700">{course.description}</p>
        <button className="mt-4 bg-blue-900 text-white font-semibold px-5 py-2 self-start hover:bg-black transition-colors duration-200">
            Start Course
        </button>
    </div>
);

const EducationContent: React.FC<EducationContentProps> = ({ title, setActiveView }) => {

    const renderPageContent = () => {
        if (title === View.Education && setActiveView) {
            return (
                <>
                <p className="mb-12 text-lg text-gray-700">
                    Empowering you with the knowledge and tools to navigate the markets. Whether you're a novice investor or an experienced trader, our resources are designed to help you learn, practice, and stay informed.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <HubSection title="Learn">
                        <HubLink view={View.CoursesLessons} description="Structured courses for all skill levels." setActiveView={setActiveView} />
                        <HubLink view={View.EventsWebinars} description="Join live sessions with market experts." setActiveView={setActiveView} />
                        <HubLink view={View.AcademicResources} description="White papers, research, and case studies." setActiveView={setActiveView} />
                        <HubLink view={View.FuturesFundamentals} description="Core concepts of futures trading." setActiveView={setActiveView} />
                        <HubLink view={View.Publications} description="Premium journals & encyclopedias." setActiveView={setActiveView} />
                    </HubSection>
                    <HubSection title="Practice">
                        <HubLink view={View.TradingSimulator} description="Test your strategies in a risk-free environment." setActiveView={setActiveView} />
                        <HubLink view={View.AnalyticTradingTools} description="Access our suite of proprietary tools." setActiveView={setActiveView} />
                        <HubLink view={View.TradingChallenge} description="Compete and hone your trading skills." setActiveView={setActiveView} />
                    </HubSection>
                    <HubSection title="Follow the Markets">
                        <HubLink view={View.PriceActionAlerts} description="Real-time alerts on market moves." setActiveView={setActiveView} />
                        <HubLink view={View.VideoArchive} description="Watch past webinars and analysis." setActiveView={setActiveView} />
                        <HubLink view={View.Podcasts} description="Listen to market insights on the go." setActiveView={setActiveView} />
                    </HubSection>
                </div>
                </>
            );
        }
        
        switch (title) {
            case View.CoursesLessons:
                return (
                    <>
                        <p className="mb-8 text-gray-700">Explore our curriculum of self-paced courses designed to build your market knowledge from the ground up. Each course includes practical examples and quizzes to test your understanding.</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {courses.map(course => <CourseCard key={course.id} course={course} />)}
                        </div>
                    </>
                );
            case View.EventsWebinars:
                return (
                    <>
                        <p className="mb-8 text-gray-700">Join our market experts for live webinars covering timely topics, trading strategies, and in-depth product analysis. All events are free to attend.</p>
                        <ResourceList resources={webinars} />
                    </>
                );
            case View.VideoArchive:
                 return (
                    <>
                        <p className="mb-8 text-gray-700">Missed a live event? Access our archive of past webinars, market commentaries, and educational videos on demand.</p>
                        <ResourceList resources={videos} />
                    </>
                );
            case View.Podcasts:
                 return (
                    <>
                        <p className="mb-8 text-gray-700">Tune into our podcasts for market insights, analysis, and interviews with industry leaders. Available wherever you get your podcasts.</p>
                        <ResourceList resources={podcasts} />
                    </>
                );
            case View.AcademicResources:
                return (
                     <>
                        <p className="mb-8 text-gray-700">Access academic research, white papers, and case studies from leading institutions and our own research teams. These resources provide a deeper, more theoretical understanding of market dynamics.</p>
                        <ResourceList resources={academicResources} />
                    </>
                );
            case View.PriceActionAlerts:
                 return (
                    <div className="space-y-4 text-gray-800">
                        <p className="text-lg">Stay ahead of the market with real-time Price Action Alerts. Our system notifies you of significant market movements, key level breaks, and emerging patterns across our product slate.</p>
                        <p>Customize alerts based on your trading style and interests. Receive notifications via our desktop platform, mobile app, or email. Never miss a potential opportunity again.</p>
                        <div className="pt-4">
                            <button className="bg-blue-900 text-white font-semibold px-6 py-3 hover:bg-black transition-colors duration-200 text-lg">
                                Configure Your Alerts
                            </button>
                        </div>
                    </div>
                );
             case View.TradingChallenge:
                return (
                    <div className="space-y-4 text-gray-800">
                        <p className="text-lg">Test your skills against the best in our annual Trading Challenge. Compete for prizes and prestige using a real-time simulated trading account.</p>
                        <div className="p-6 border border-gray-200 bg-gray-50/50">
                            <h3 className="text-xl font-bold mb-2">2025 Global Trading Challenge</h3>
                            <ul className="list-disc list-inside space-y-2">
                                <li><strong>Registration Opens:</strong> October 1, 2024</li>
                                <li><strong>Competition Period:</strong> November 1 - November 30, 2024</li>
                                <li><strong>Prizes:</strong> Cash prizes and educational resources for the top 10 finishers.</li>
                            </ul>
                        </div>
                        <p>The Trading Challenge is a great way to hone your strategy, manage risk under pressure, and learn from other traders. All participants receive access to exclusive educational content during the competition.</p>
                         <div className="pt-4">
                            <button className="bg-gray-400 text-white font-semibold px-6 py-3 text-lg cursor-not-allowed">
                                Registration Opens Soon
                            </button>
                        </div>
                    </div>
                );
            case View.TradingSimulator:
                return (
                    <>
                        <p>Hone your trading skills in a real-time, risk-free environment. Our Trading Simulator provides you with $100,000 in virtual capital to practice your strategies across our full range of products. Test new ideas, learn order entry, and build confidence before putting real capital to work.</p>
                        <p className="mt-4">The simulator features live market data, advanced charting tools, and a performance tracker to help you analyze your results. It's the perfect training ground for both new and experienced traders.</p>
                        <div className="pt-4">
                            <button className="bg-blue-900 text-white font-semibold px-6 py-3 hover:bg-black transition-colors duration-200 text-lg">
                                Launch Trading Simulator
                            </button>
                        </div>
                    </>
                );
            case View.AnalyticTradingTools:
                return (
                    <>
                        <p>Gain a competitive edge with our suite of proprietary analytic and trading tools. From advanced charting with custom indicators to options volatility calculators, our tools are designed to help you identify opportunities and manage risk more effectively.</p>
                         <ul className="list-disc list-inside space-y-2 mt-4">
                            <li><strong>Volatility Lab:</strong> Analyze historical and implied volatility for options contracts.</li>
                            <li><strong>Correlation Matrix:</strong> See how different products and asset classes are moving in relation to one another.</li>
                            <li><strong>Margin Calculator:</strong> Understand the margin requirements for your positions before you trade.</li>
                        </ul>
                        <p className="mt-4">Access is available to all account holders. Explore the toolset today to enhance your market analysis.</p>
                    </>
                );
            case View.FuturesFundamentals:
                 return (
                    <>
                        <p>Futures contracts are a cornerstone of modern finance, allowing market participants to manage risk and speculate on future price movements. This resource provides a comprehensive introduction to the core concepts of futures trading.</p>
                        <div className="mt-8">
                            <h3 className="mb-4">Key Topics Covered:</h3>
                             <ul className="list-disc list-inside space-y-2">
                                <li><strong>What is a Futures Contract?</strong> The basics of standardized agreements.</li>
                                <li><strong>Margin and Leverage:</strong> Understanding capital efficiency and risk.</li>
                                <li><strong>Hedging vs. Speculation:</strong> The two primary uses of futures.</li>
                                <li><strong>Order Types:</strong> From market orders to stop-limits.</li>
                                <li><strong>The Role of the Clearing House:</strong> Mitigating counterparty risk.</li>
                            </ul>
                        </div>
                        <p className="mt-4">Whether you are new to futures or looking for a refresher, this is your starting point.</p>
                    </>
                 );
            default:
                 return (
                    <>
                        <p>This section will provide detailed resources and information on {title}. Our team is currently developing this content to provide you with the most valuable and up-to-date material.</p>
                        <p>Please check back soon for updates.</p>
                    </>
                );
        }
    };

  return (
    <ContentSection title={title}>
      {renderPageContent()}
    </ContentSection>
  );
};

export default EducationContent;