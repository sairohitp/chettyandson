// components/pages/TechnologyContent.tsx
import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const FeatureItem: React.FC<{ icon: string; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="flex items-start gap-4 p-6 border border-gray-200 bg-gray-50/50">
    <div className="flex-shrink-0 w-12 h-12 bg-white border border-gray-200 rounded-full flex items-center justify-center">
      <i data-feather={icon} className="w-6 h-6 text-gray-700"></i>
    </div>
    <div>
      <h3 className="mb-1">{title}</h3>
      <p className="text-gray-700">{children}</p>
    </div>
  </div>
);

const TechnologyContent: React.FC = () => {
  return (
    <ContentSection title={View.Technology}>
        <p className="text-xl leading-relaxed text-gray-800 -mt-4 mb-12">
            At Chetty & Son, technology is not an afterthought; it is the central nervous system of our operations. Our proprietary trading and risk management platform, known internally as "The Brain," is the result of decades of continuous, in-house refinement. It is the engine that translates our investment philosophy into disciplined, real-world execution and provides us with a durable competitive edge.
        </p>
        
        <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="mb-8 text-2xl text-center">Core Features of the Terminal</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FeatureItem icon="zap" title="Quantum Latency Execution Engine">
                    Engineered for best-price execution, our system utilizes cutting-edge network protocols and co-located servers to minimize order latency across all global exchanges.
                </FeatureItem>
                <FeatureItem icon="shield" title="Dynamic Risk Oversight Matrix">
                    Our real-time risk management module stress-tests the entire portfolio against thousands of custom scenarios, providing an unparalleled view of potential exposures.
                </FeatureItem>
                <FeatureItem icon="cpu" title="qGR Integrated Analytics">
                    Proprietary insights from our Global Research division (qGR), including alternative data streams, are piped directly into the terminal, providing a unique analytical overlay.
                </FeatureItem>
                <FeatureItem icon="lock" title="Blockchain-Secured Settlement Ledger">
                    Every transaction is recorded on a private, immutable ledger, ensuring unparalleled security, transparency, and auditability in trade settlement.
                </FeatureItem>
                <FeatureItem icon="code" title="Bespoke Algorithmic Framework">
                    A secure, sandboxed environment allows our analysts to build, backtest, and deploy custom trading algorithms based on our core investment principles.
                </FeatureItem>
                <FeatureItem icon="globe" title="Global Multi-Asset Connectivity">
                    Seamless access to equities, derivatives, commodities, and digital assets across all our global partner exchanges from a single, unified interface.
                </FeatureItem>
            </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="mb-8 text-2xl text-center">Our Architectural Philosophy</h3>
            <figure className="w-full bg-gray-50 border border-gray-200 p-8">
                <svg width="100%" height="100%" viewBox="0 0 500 200" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
                            <polygon points="0 0, 10 3.5, 0 7" fill="#1a1a1a" />
                        </marker>
                    </defs>
                    
                    {/* Nodes */}
                    <g fill="#fff" stroke="#1a1a1a" strokeWidth="1.5">
                        <rect x="20" y="20" width="120" height="50" />
                        <text x="80" y="50" textAnchor="middle" fontSize="10">Market Data Feeds</text>
                        
                        <rect x="20" y="130" width="120" height="50" />
                        <text x="80" y="160" textAnchor="middle" fontSize="10">qGR Analytics</text>
                        
                        <rect x="190" y="75" width="120" height="50" fill="#1e3a8a" stroke="none" />
                        <text x="250" y="105" textAnchor="middle" fontSize="12" fill="#fff" fontWeight="bold" stroke="none">THE BRAIN</text>
                        
                        <rect x="360" y="20" width="120" height="50" />
                        <text x="420" y="50" textAnchor="middle" fontSize="10">Execution Engine</text>
                        
                        <rect x="360" y="130" width="120" height="50" />
                        <text x="420" y="160" textAnchor="middle" fontSize="10">Global Exchanges</text>
                    </g>
                    
                    {/* Connectors */}
                    <g fill="none" stroke="#1a1a1a" strokeWidth="1" markerEnd="url(#arrowhead)">
                        <path d="M 140 45 L 190 85" />
                        <path d="M 140 155 L 190 115" />
                        <path d="M 310 95 L 360 45" />
                        <path d="M 420 70 L 420 130" />
                    </g>
                </svg>
                <figcaption className="text-center text-sm text-gray-600 mt-4">
                    A simplified view of our data and execution architecture, designed for stability and speed.
                </figcaption>
            </figure>
        </div>

        <div className="mt-16 pt-12 border-t border-gray-200">
            <div className="p-8 border border-gray-200 bg-gray-50/50 text-center">
                <h3 className="mb-4 text-2xl">A Tool for Stewardship, Not Speculation</h3>
                <p className="max-w-3xl mx-auto text-gray-800">
                    While our technology is fast, its purpose is not high-frequency trading. It is a tool built to enhance our long-standing philosophy of disciplined, patient capital allocation. It provides us with the clarity to see through market noise, the speed to act on high-conviction ideas, and the security to protect our clients' capital with unwavering diligence.
                </p>
            </div>
        </div>
    </ContentSection>
  );
};

export default TechnologyContent;