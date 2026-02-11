import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const InvestmentPhilosophyContent: React.FC = () => {
  return (
    <ContentSection title={View.InvestmentPhilosophy}>
      <p>
        Our investment philosophy is straightforward and has remained unchanged since our inception. We seek to acquire significant stakes in businesses with durable competitive advantages, run by competent and honest management, at sensible prices.
      </p>
      <div className="mt-12 pt-8 border-t border-gray-200">
        <h3 className="mb-4">Investment Principles</h3>
        <ul className="list-disc list-inside space-y-2 text-gray-800">
          <li><strong>Think Like Owners:</strong> We are business analysts, not market timers or security analysts. We invest in businesses, not stocks.</li>
          <li><strong>Margin of Safety:</strong> We insist on a "margin of safety" in every investment, purchasing assets for significantly less than their intrinsic value.</li>
          <li><strong>Long-Term Horizon:</strong> Our preferred holding period is forever. We believe that true value compounds over decades, not quarters.</li>
          <li><strong>Rationality and Discipline:</strong> We remain disciplined in our approach, guided by fundamentals and unaffected by market sentiment.</li>
        </ul>
      </div>
      <div className="mt-12 pt-8 border-t border-gray-200">
        <h3 className="mb-4">Our Framework</h3>
        <p>
          We focus on what is knowable and important. Our framework involves a rigorous assessment of a company's financial strength, its competitive position within its industry, the quality of its management, and its intrinsic value. We only proceed when all criteria are met to our exacting standards.
        </p>
      </div>
    </ContentSection>
  );
};

export default InvestmentPhilosophyContent;