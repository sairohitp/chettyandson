// components/pages/PublicationsContent.tsx
import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const PublicationSection: React.FC<{
  title: string;
  subtitle: string;
  visual: React.ReactNode;
  children: React.ReactNode;
  ctaText: string;
  imagePosition?: 'left' | 'right';
}> = ({ title, subtitle, visual, children, ctaText, imagePosition = 'left' }) => {
    const textContent = (
        <div className="w-full md:w-1/2">
            <h3 className="text-3xl">{title}</h3>
            <p className="text-lg text-gray-500 mb-6">{subtitle}</p>
            <p className="text-lg text-gray-800 leading-relaxed">{children}</p>
            <button className="mt-6 bg-blue-900 text-white font-semibold px-6 py-3 hover:bg-black transition-colors duration-200 text-lg">
                {ctaText}
            </button>
        </div>
    );

    const visualContent = (
        <div className="w-full md:w-1/2 flex items-center justify-center">
            {visual}
        </div>
    );

    return (
        <div className={`flex flex-col md:flex-row items-center gap-16 ${imagePosition === 'right' ? 'md:flex-row-reverse' : ''}`}>
            {visualContent}
            {textContent}
        </div>
    );
};

const MagazineVisual: React.FC = () => (
    <div className="w-full max-w-sm aspect-[0.707] bg-gray-800 text-white rounded-md shadow-md p-8 flex flex-col justify-between">
        <div>
            <p className="text-sm text-gray-400">The C&S Press</p>
            <h4 className="text-4xl font-bold border-b-2 border-gray-500 pb-2 mt-2">The Quarterly Review</h4>
        </div>
        <div>
            <p className="text-lg">Q3 2024</p>
            <p className="text-sm text-gray-400">VOL. I, NO. III</p>
        </div>
    </div>
);

const NewspaperVisual: React.FC = () => (
    <div className="w-full max-w-sm aspect-[0.707] bg-white border border-gray-200 rounded-md shadow-md p-6">
        <h4 className="text-5xl font-serif border-b-4 border-black pb-2">The Global Ledger</h4>
        <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="col-span-2">
                <h5 className="font-bold text-lg">Central Banks Signal Policy Divergence</h5>
                <p className="text-xs mt-1">Global markets brace for impact as the Federal Reserve and ECB hint at different paths for interest rates...</p>
            </div>
            <div className="bg-gray-200 h-24"></div>
        </div>
         <div className="mt-4 h-8 bg-gray-100"></div>
         <div className="mt-2 h-16 bg-gray-100"></div>
    </div>
);

const EncyclopediaVisual: React.FC = () => (
    <div className="w-full max-w-lg h-64 flex items-end justify-center gap-1">
        {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="h-full w-14 bg-gray-800 shadow flex flex-col justify-between items-center py-4">
                <div 
                  style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', letterSpacing: '0.1em' }} 
                  className="text-white font-bold whitespace-nowrap text-xs"
                >
                  VOL. {i + 1}
                </div>
                <span className="text-yellow-400 font-bold text-center text-sm">{['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][i]}</span>
            </div>
        ))}
    </div>
);

const PublicationsContent: React.FC = () => {
  return (
    <ContentSection title="The C&S Press: The Tangible Asset of Knowledge">
        <p className="text-xl leading-relaxed text-gray-800 -mt-4 mb-12">
            In an era of fleeting digital information, we reaffirm our commitment to substance, clarity, and permanence. The C&S Press is our new global print media division, dedicated to producing the world's most insightful, meticulously crafted financial publications. We believe true knowledge is a tangible asset.
        </p>

        <div className="mt-24">
            <PublicationSection
                title="The C&S Quarterly Review"
                subtitle="The Definitive Financial Journal"
                visual={<MagazineVisual />}
                ctaText="Become a Subscriber"
                imagePosition="left"
            >
                Each quarter, our research division distills its most profound insights into a single, comprehensive volume. This is not a magazine; it is a hardbound, exquisitely printed journal of record, featuring deep-dive analysis, exhaustive case studies, and mind-numbing financial reports. Built to be read, retained, and referenced for years to come.
            </PublicationSection>
            
            <hr className="my-24 border-gray-300" />

            <PublicationSection
                title="The Global Ledger"
                subtitle="The World's Financial Daily"
                visual={<NewspaperVisual />}
                ctaText="Explore Distribution"
                imagePosition="right"
            >
                Unparalleled in scope and ambition. The Global Ledger is our daily financial newspaper, delivering high-quality, detailed reporting from every market on earth. Through a proprietary, AI-driven translation and printing network, we publish daily in over 7,000 languages, ensuring every investor, everywhere, has access to the same high-caliber intelligence.
            </PublicationSection>

            <hr className="my-24 border-gray-300" />

            <PublicationSection
                title="The Chetty Compendium: Volumes I-X"
                subtitle="The Ultimate Financial Encyclopedia"
                visual={<EncyclopediaVisual />}
                ctaText="Inquire for Acquisition"
                imagePosition="left"
            >
                The capstone of our educational arm. This ultra-premium, 10-volume encyclopedia is the most comprehensive financial reference ever created. It covers the entire spectrum of financial knowledge, from the history of trade and investment law to the intricacies of M&A, CFA curriculum, and institutional auditing. An invaluable, lifelong resource for the serious student of finance.
            </PublicationSection>
        </div>

    </ContentSection>
  );
};

export default PublicationsContent;