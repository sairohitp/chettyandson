// components/pages/ConciergeContent.tsx
import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const ServiceItem: React.FC<{ icon: string; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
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

const ConciergeContent: React.FC = () => {
  return (
    <ContentSection title={View.ConciergeServices}>
        <p className="text-xl leading-relaxed text-gray-800 -mt-4 mb-12">
            For our VVIP clients, our commitment extends beyond financial stewardship into every aspect of their lives. We provide a dedicated, 24/7/365 global concierge service designed to manage everything from bespoke travel to dedicated long-term personnel and advanced security solutions. Your time is your most valuable asset; we provide the infrastructure to secure and enhance it.
        </p>

        <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="mb-6 text-2xl">Our Promise: Proactive, Personalized, Private</h3>
            <p className="text-gray-800">
                Our concierge team operates as a personal extension of your own office, anticipating your needs and executing requests with precision. We leverage our extensive global network to unlock unparalleled access to services and experiences, ensuring every detail is handled to the highest standard. All communications and arrangements are conducted with the utmost confidentiality.
            </p>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="mb-8 text-2xl">A Suite of Bespoke Services</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <ServiceItem icon="send" title="Private Aviation">
                    Seamless chartering and management of private jets, including ground transportation, in-flight catering, and expedited customs clearance.
                </ServiceItem>
                <ServiceItem icon="anchor" title="Yacht & Private Charters">
                    Discreet chartering of luxury yachts and other private vehicles, complete with professional crew and tailored itineraries.
                </ServiceItem>
                <ServiceItem icon="home" title="Exclusive Accommodations">
                    Preferred access and booking at the world’s finest hotels, private residences, and exclusive resorts, with personalized arrangements.
                </ServiceItem>
                <ServiceItem icon="coffee" title="Curated Cuisine & Events">
                    Securing reservations at Michelin-starred restaurants, organizing private dining experiences, and arranging access to exclusive cultural and sporting events.
                </ServiceItem>
                <ServiceItem icon="briefcase" title="Personal Logistics">
                    Effortless handling of personal logistics, including secure luggage transportation, relocation services, and sourcing of rare and valuable items.
                </ServiceItem>
                <ServiceItem icon="sun" title="Global Spa & Resort Access">
                    Partnerships with world-renowned wellness retreats, spas, and private resorts, ensuring a restorative and bespoke experience.
                </ServiceItem>
            </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="mb-8 text-2xl">Dedicated Personnel & Advanced Solutions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <ServiceItem icon="users" title="Estate & Household Staffing">
                    Provision of rigorously trained and vetted long-term staff, including professional butlers, estate managers, and private chefs, ensuring seamless household management.
                </ServiceItem>
                <ServiceItem icon="navigation" title="Aviation & Maritime Crew">
                    Sourcing and management of highly experienced private jet pilots and yacht captains for long-term contractual assignments, adhering to the highest standards of safety and professionalism.
                </ServiceItem>
                <ServiceItem icon="shield" title="Z+ Global Security Detail">
                    Deployment of elite, former special forces personnel for comprehensive personal protection, asset security, and secure convoy services, anywhere in the world.
                </ServiceItem>
                <ServiceItem icon="image" title="Fine Art & Valuables Management">
                    Discreet and secure logistics, climate-controlled storage, and expert curation for collections of fine art, jewelry, and other high-value physical assets.
                </ServiceItem>
                <ServiceItem icon="activity" title="Bespoke Medical & Wellness Retinue">
                    Arrangement of on-call private physicians, wellness experts, and dedicated medical support teams for travel, residence, and events, ensuring peace of mind.
                </ServiceItem>
            </div>
        </div>

        <div className="mt-16 pt-12 border-t border-gray-200">
            <div className="p-8 border border-gray-200 bg-gray-50/50 text-center">
                <h3 className="mb-4 text-2xl">Your Personal Point of Contact</h3>
                <p className="max-w-3xl mx-auto text-gray-800">
                    This service is available exclusively to our VVIP clients. To activate your personal concierge services or to make a request, please contact our dedicated team directly. We are at your service, day or night.
                </p>
                 <div className="mt-6 font-semibold space-y-1">
                    <p>24/7 Hotline: <span className="font-mono">(212) 555-1406</span></p>
                    <p>Email: <a href="mailto:concierge@chettyandson.com" className="text-blue-900 hover:underline">concierge@chettyandson.com</a></p>
                </div>
            </div>
        </div>
    </ContentSection>
  );
};

export default ConciergeContent;