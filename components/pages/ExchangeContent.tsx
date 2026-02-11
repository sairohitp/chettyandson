import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';
import { exchanges } from '../../data/exchanges';

interface ExchangeContentProps {
    title: string;
}

const ExchangeContent: React.FC<ExchangeContentProps> = ({ title }) => {
  const exchange = exchanges.find(e => e.acronym === title);

  if (!exchange) {
    return (
      <ContentSection title="Error">
        <p>Exchange information could not be found.</p>
      </ContentSection>
    );
  }

  return (
    <ContentSection title={exchange.name}>
      <p className="text-lg text-gray-700 -mt-2 mb-8">{exchange.description}</p>
      
      <div className="space-y-12">
        <div className="p-6 border border-gray-200 bg-gray-50/50">
            <h3 className="text-xl font-bold mb-2">History & Innovation</h3>
            <p className="text-gray-800">{exchange.history}</p>
        </div>

        <div>
            <h3 className="text-2xl font-bold border-b border-gray-300 pb-2 mb-4">Key Products</h3>
            <div className="overflow-x-auto">
                <table className="min-w-full text-base">
                <tbody>
                    {exchange.keyProducts.map((product, index) => (
                    <tr key={product.name} className={`border-b border-gray-200 ${index % 2 === 0 ? 'bg-gray-50/50' : ''}`}>
                        <td className="p-3 font-semibold w-1/3">{product.name}</td>
                        <td className="p-3 text-gray-800">{product.description}</td>
                    </tr>
                    ))}
                </tbody>
                </table>
            </div>
        </div>

         <div>
            <a href={exchange.marketDataUrl} className="inline-flex items-center text-blue-900 font-semibold hover:underline">
                View Market Data & Product Slate
                <i data-feather="external-link" className="w-4 h-4 ml-2"></i>
            </a>
        </div>
      </div>
    </ContentSection>
  );
};

export default ExchangeContent;