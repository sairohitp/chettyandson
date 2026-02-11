// components/pages/PrivateBankingContent.tsx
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

const TitaniumCard: React.FC = () => (
    <div className="w-full max-w-sm mx-auto aspect-[1.586] rounded-xl p-6 flex flex-col justify-between bg-gradient-to-br from-gray-200 to-white shadow-lg border border-gray-300">
        <div>
            <h3 className="text-xl font-bold text-gray-800 tracking-wider">CHETTY & SON</h3>
            <p className="text-xs text-gray-500">PRIVATE BANKING</p>
        </div>
        <div className="flex items-end justify-between">
            <p className="font-mono text-lg text-gray-600 tracking-widest">PINNACLE</p>
             <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
            </svg>
        </div>
    </div>
);

const ChequebookVisual: React.FC = () => (
    <div className="w-full max-w-2xl mx-auto aspect-[2.5] rounded-lg p-6 flex flex-col justify-between bg-gray-50 shadow-lg border border-gray-300">
        <div className="flex justify-between items-start">
            <div>
                <h3 className="text-xl font-bold text-gray-800">CHETTY & SON</h3>
                <p className="text-xs text-gray-500">PRIVATE BANKING</p>
            </div>
            <div className="text-right">
                <p className="text-xs text-gray-500">DATE</p>
                <div className="w-32 h-6 border-b border-gray-400 mt-1"></div>
            </div>
        </div>
        <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">PAY TO THE ORDER OF</span>
            <div className="flex-grow h-8 border-b border-gray-400"></div>
            <span className="text-sm text-gray-600">$</span>
            <div className="w-32 h-8 border border-gray-400"></div>
        </div>
        <div className="flex items-end justify-between mt-4">
            <div className="text-xs text-gray-400 font-mono">
                ⑆012345678⑆ ⑈987654321⑈ 0101
            </div>
            <div>
                <p className="text-xs text-gray-500 text-center">SIGNATURE</p>
                <div className="w-48 h-8 border-b-2 border-gray-600"></div>
            </div>
        </div>
    </div>
);


const BenefitItem: React.FC<{ icon: string; children: React.ReactNode }> = ({ icon, children }) => (
    <li className="flex items-start gap-3">
        <i data-feather={icon} className="w-5 h-5 text-blue-900 mt-1 flex-shrink-0"></i>
        <span>{children}</span>
    </li>
);

const PrivateBankingContent: React.FC = () => {
  return (
    <ContentSection title={View.PrivateBanking}>
        <p className="text-xl leading-relaxed text-gray-800 -mt-4 mb-12">
            For a select group of clients, we have redefined the banking experience. Our Private Banking suite is built on a foundation of absolute simplicity, unparalleled service, and a complete absence of fine print. It is a direct, transparent partnership designed for individuals who value clarity and time above all else.
        </p>
        
        <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="mb-8 text-2xl">Foundational Services</h3>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <ServiceItem icon="server" title="Dedicated Accounts">
                    Segregated savings and fixed deposit accounts with preferential rates, managed by your private banker.
                </ServiceItem>
                <ServiceItem icon="key" title="Vault & Locker Services">
                    Secure, private access to our high-security vault and locker facilities for your most valuable assets.
                </ServiceItem>
                 <ServiceItem icon="dollar-sign" title="Effortless Global Transactions">
                    Seamless domestic and international fund transfers with no hidden fees, executed with priority processing.
                </ServiceItem>
            </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="mb-8 text-2xl">A Comprehensive Wealth Partnership</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <ServiceItem icon="trending-up" title="The C&S Principal Growth Deposit">
                    A fixed deposit with a guaranteed 10% annual base rate. Any upside generated by the firm on the principal is shared, with 80% of the excess returns credited to you.
                </ServiceItem>
                <ServiceItem icon="link" title="Bespoke Liquidity & Lending">
                    Sophisticated lending solutions structured against your complete asset portfolio, including fine art, private equity holdings, and real estate, providing liquidity without forcing a sale.
                </ServiceItem>
                 <ServiceItem icon="target" title="The C&S Direct Investment Desk">
                    Exclusive access to co-invest alongside the firm in proprietary private equity deals, venture capital rounds, and pre-IPO placements, curated by our investment committee.
                </ServiceItem>
                 <ServiceItem icon="heart" title="Legacy & Philanthropy Council">
                    A strategic advisory service that complements your formal trust and estate plan. We help your family define its core mission, structure philanthropic endeavors for maximum impact, and establish a framework for a lasting, value-driven legacy.
                </ServiceItem>
                 <ServiceItem icon="layout" title="The Digital Vault & Consolidated Reporting">
                    A secure, unified dashboard providing a holistic view of your entire net worth, consolidating all assets—public and private, managed by us or held elsewhere—into a single, elegant interface.
                </ServiceItem>
            </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="mb-8 text-2xl text-center">The Pinnacle Card Collection</h3>
            <div className="flex flex-col lg:flex-row items-center gap-12">
                <div className="w-full lg:w-1/2">
                    <TitaniumCard />
                </div>
                <div className="w-full lg:w-1/2">
                    <p className="text-gray-800 mb-4">
                        We believe in simplicity. We offer three cards, each crafted from a single block of military-grade white titanium. Laser-etched and sand-blasted for a subtle, enduring finish, these cards are a physical testament to our commitment to quality and substance.
                    </p>
                    <ul className="space-y-2 text-gray-700">
                        <li><strong>Pinnacle Credit:</strong> Uncapped spending power for your global lifestyle.</li>
                        <li><strong>Pinnacle Debit:</strong> Direct, secure access to your primary accounts.</li>
                        <li><strong>Pinnacle Forex:</strong> The definitive multi-currency travel card.</li>
                    </ul>
                </div>
            </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="mb-8 text-2xl">Unparalleled Benefits, Stated Clearly</h3>
             <ul className="text-gray-800 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                <BenefitItem icon="award">
                    <strong>2x Points Guarantee:</strong> Earn two reward points for every single currency unit spent, on any transaction, worldwide.
                </BenefitItem>
                <BenefitItem icon="home">
                    <strong>40% Hotel Privilege:</strong> A flat 40% discount on stays at all IHG, Marriott, and partner group hotels and resorts globally.
                </BenefitItem>
                <BenefitItem icon="truck">
                    <strong>40% Fuel Rebate:</strong> A direct 40% rebate on every liter of fuel purchased, at any station, worldwide.
                </BenefitItem>
                <BenefitItem icon="send">
                    <strong>Unlimited Lounge Access:</strong> Unrestricted access to any airport lounge in the world for you and a guest, no questions asked.
                </BenefitItem>
                <BenefitItem icon="book-open">
                    <strong>40% Education Contribution:</strong> A 40% discount applied to all annual school, university, and education-related fees.
                </BenefitItem>
                <BenefitItem icon="shield">
                    <strong>Elite Club Access:</strong> Complimentary, unlimited access to premier golf courses and private gentlemen's clubs across the globe.
                </BenefitItem>
                <BenefitItem icon="globe">
                    <strong>Pinnacle Concierge:</strong> Direct access to the same VVIP global concierge service enjoyed by our firm's partners.
                </BenefitItem>
                <BenefitItem icon="trending-up">
                    <strong>Zero Forex Markup:</strong> All international transactions are processed at the exact interbank exchange rate, with a 0% markup fee.
                </BenefitItem>
            </ul>
        </div>
        
        <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="mb-8 text-2xl text-center">The Art of the Transaction: The C&S Chequebook</h3>
            <div className="flex flex-col items-center gap-8">
                <ChequebookVisual />
                <div className="max-w-3xl text-center">
                     <p className="text-gray-800">
                        Our commitment to tangible quality extends to every instrument. Your 100-leaf chequebook is hard-bound with the finest leather from family-bred cattle on the hills of northern Scotland. The 250 GSM, off-white paper is clear-cut and embedded with security features as complex as those maintained by the Swiss National Bank, ensuring each transaction is as secure as it is significant.
                    </p>
                </div>
            </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="mb-8 text-2xl">An Uncompromising Stance on Security</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <ServiceItem icon="lock" title="Quantum-Encrypted Security">
                    Our cards and cheques are secured with a proprietary, quantum-resistant blockchain ledger, making forgery and unauthorized use a matter of theoretical impossibility.
                </ServiceItem>
                <ServiceItem icon="shield" title="Zero-Downtime Guarantee">
                    Our private financial network operates with complete redundancy, guaranteeing zero downtime, zero transaction rejections, and zero bounced cheques. Absolute reliability, always.
                </ServiceItem>
                 <ServiceItem icon="alert-triangle" title="Proactive Threat Neutralization">
                    AI-powered monitoring detects and neutralizes potential threats before they materialize, providing absolute peace of mind for every transaction you make.
                </ServiceItem>
                 <ServiceItem icon="check-circle" title="Absolute Transaction Integrity">
                    Every transaction is final, verified, and immutable. Our system eliminates the possibility of chargebacks or reversals, ensuring complete certainty for all parties.
                </ServiceItem>
            </div>
        </div>

        <div className="mt-16 pt-12 border-t border-gray-200">
            <div className="p-8 border border-gray-200 bg-gray-50/50 text-center">
                <h3 className="mb-4 text-2xl">Our Guiding Principle: Absolute Clarity</h3>
                <p className="max-w-3xl mx-auto text-gray-800 font-semibold text-lg">
                    "There is no fine print. There are no asterisks. There are only the promises we state and the service we deliver. We believe this clarity saves time and builds trust—the only two currencies that truly matter."
                </p>
            </div>
        </div>

        <div className="mt-16 pt-12 border-t border-gray-200">
            <div className="p-8 border border-gray-200 bg-gray-50/50 text-center">
                <h3 className="mb-4 text-2xl">By Invitation Only</h3>
                <p className="max-w-3xl mx-auto text-gray-800">
                   This service is extended by private invitation to existing Ultra High Net Worth clients of the firm. It is a partnership built on a pre-existing foundation of trust and mutual respect.
                </p>
                 <p className="mt-6 font-semibold">
                    For inquiries, your dedicated relationship manager can facilitate a direct introduction to our Head of Private Banking.
                </p>
            </div>
        </div>
    </ContentSection>
  );
};

export default PrivateBankingContent;