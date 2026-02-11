import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const ReportLink: React.FC<{ year: number; type: 'Chairman Letter' | 'Special Letter' }> = ({ year, type }) => (
  <a href="#" className="text-blue-900 hover:underline">
    {year} {type}
  </a>
);

const LettersContent: React.FC = () => {
    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 5 }, (_, i) => currentYear - i);

  return (
    <ContentSection title={View.Letters}>
       <p>
        For over five decades, our firm has operated on a simple principle: prudent management of capital with a focus on long-term value. We are not traders; we are owners of businesses. When you invest with us, you become a partner in a collection of carefully selected enterprises that we believe have durable competitive advantages and competent, honest management.
      </p>
      <p>
        Our structure as a family-managed trust affords us a unique advantage: we can think in terms of generations, not quarters. This long-term perspective allows us to weather economic storms and ignore the market's often irrational mood swings. We measure our success not by quarterly earnings reports, but by the steady accumulation of intrinsic value over many years.
      </p>
      <p className="pt-4 mb-10">
        Sincerely,
        <br />
        <span className="font-bold">A. Chetty</span>
        <br />
        Chairman
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-4 pt-8 border-t border-gray-200">
        {years.map(year => (
          <div key={year} className="flex flex-col space-y-2">
            <h3>{year}</h3>
            <ReportLink year={year} type="Chairman Letter" />
          </div>
        ))}
         <div className="flex flex-col space-y-2">
            <h3>Special</h3>
            <a href="#" className="text-blue-900 hover:underline">Gift Pledge Letters</a>
            <a href="#" className="text-blue-900 hover:underline">Commemorative Book</a>
          </div>
      </div>
    </ContentSection>
  );
};

export default LettersContent;