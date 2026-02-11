// components/pages/VentureCapitalContent.tsx
import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const ApproachItem: React.FC<{ icon: string; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="flex items-start gap-4">
    <div className="flex-shrink-0 w-12 h-12 bg-gray-100 border border-gray-200 rounded-full flex items-center justify-center">
      <i data-feather={icon} className="w-6 h-6 text-gray-700"></i>
    </div>
    <div>
      <h3 className="mb-1">{title}</h3>
      <p className="text-gray-700">{children}</p>
    </div>
  </div>
);

const PortfolioLogo: React.FC<{ name: string }> = ({ name }) => (
    <div className="h-24 flex items-center justify-center p-4 border border-gray-200 bg-white filter grayscale hover:grayscale-0 transition-all duration-300">
        <span className="font-bold text-gray-700 text-lg">{name}</span>
    </div>
);


const VentureCapitalContent: React.FC = () => {
  return (
    <ContentSection title="Chetty & Son Ventures: Seeding the Future">
        <p className="text-xl leading-relaxed text-gray-800 -mt-4 mb-12">
            We partner with visionary founders at the earliest stages to build generational companies that will redefine industries. Our venture arm is more than a source of capital; we are a dedicated partner providing the deep operational expertise, strategic mentorship, and global network necessary to turn groundbreaking ideas into market-defining enterprises.
        </p>

        <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="mb-6 text-2xl">Our Investment Thesis: The Deep Tech Frontier</h3>
            <p className="text-gray-800">
                We invest in foundational technologies that have the power to create entirely new markets or fundamentally reshape existing ones. Our focus is on the "hard problems"—the technological breakthroughs that require patience, long-term vision, and profound technical expertise. We are actively investing in startups across sectors such as:
            </p>
            <ul className="list-disc list-inside space-y-2 mt-4 text-gray-800">
                <li>Artificial Intelligence & Machine Learning</li>
                <li>Quantum Computing & Advanced Photonics</li>
                <li>Synthetic Biology & Biotechnology</li>
                <li>Next-Generation Robotics & Automation</li>
                <li>Advanced Materials & Sustainable Manufacturing</li>
            </ul>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="mb-8 text-2xl">Our Approach: More Than a Cheque</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <ApproachItem icon="dollar-sign" title="Patient Capital">
                    We provide early-stage capital (Seed and Series A) with a long-term perspective, allowing founders the runway to solve complex technical challenges.
                </ApproachItem>
                <ApproachItem icon="compass" title="Strategic Mentorship">
                   Our portfolio companies gain direct access to the Chetty & Son leadership and our network of industry veterans for guidance on strategy, growth, and execution.
                </ApproachItem>
                <ApproachItem icon="box" title="Incubation & Acceleration">
                    We offer more than just advice. We provide our startups with the resources, infrastructure, and operational framework to accelerate their path to market.
                </ApproachItem>
                <ApproachItem icon="globe" title="Global Network Access">
                    Leveraging our firm's global presence, we connect our founders with potential customers, strategic partners, and downstream investors across the world.
                </ApproachItem>
            </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="mb-8 text-2xl text-center">Our Portfolio</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <PortfolioLogo name="QuantumLeap AI" />
                <PortfolioLogo name="BioSynth Dynamics" />
                <PortfolioLogo name="Aether Robotics" />
                <PortfolioLogo name="Nexus Materials" />
            </div>
            <p className="text-center text-sm text-gray-600 mt-4">A selection of our current investments. More to be announced soon.</p>
        </div>

        <div className="mt-16 pt-12 border-t border-gray-200">
            <div className="p-8 border border-gray-200 bg-gray-50/50 text-center">
                <h3 className="mb-4 text-2xl">For Founders: Are You Building the Future?</h3>
                <p className="max-w-3xl mx-auto text-gray-800">
                    If you are a founder working on a transformative idea in the deep tech space, we want to hear from you. We are looking for relentless, mission-driven teams with the ambition to build enduring companies.
                </p>
                 <div className="mt-6 font-semibold space-y-1">
                    <p>To start a conversation, please reach out to our team:</p>
                    <p className="mt-2 font-mono">(212) 555-1404</p>
                    <p>Email (Pitch Decks): <a href="mailto:ventures@chettyandson.com" className="text-blue-900 hover:underline">ventures@chettyandson.com</a></p>
                </div>
            </div>
        </div>
    </ContentSection>
  );
};

export default VentureCapitalContent;