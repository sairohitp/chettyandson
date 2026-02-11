import React from 'react';
import ContentSection from '../ContentSection';
import { View, Fund } from '../../types';
import { funds } from '../../data/funds';

interface MutualFundsContentProps {
  onSelectFund: (fund: Fund) => void;
}

const FundItem: React.FC<{ fund: Fund; onSelectFund: (fund: Fund) => void; }> = ({ fund, onSelectFund }) => (
  <div className="py-6 border-b border-gray-200">
    <h3>{fund.name}</h3>
    <p className="mt-2 text-gray-700">{fund.schemeType}</p>
    <div className="mt-3 flex items-center justify-between">
      <p className="text-sm">
        <span className="font-semibold">Risk Profile:</span> {fund.riskProfile.rating}
      </p>
      <button onClick={() => onSelectFund(fund)} className="text-blue-900 hover:underline flex items-center text-sm font-semibold">
        View Fact Sheet
        <i data-feather="arrow-right" className="w-4 h-4 ml-1"></i>
      </button>
    </div>
  </div>
);

const MutualFundsContent: React.FC<MutualFundsContentProps> = ({ onSelectFund }) => {
  const equityFunds = funds.filter(f => f.category === 'Equity');
  const debtFunds = funds.filter(f => f.category === 'Debt');
  const hybridFunds = funds.filter(f => f.category === 'Hybrid');

  return (
    <ContentSection title={View.MutualFunds}>
      <p className="mb-8 text-gray-700">
        We offer a select range of mutual funds managed according to our core philosophy of long-term value investing. These funds provide a straightforward way for investors to partner with us.
      </p>
      
      <div className="space-y-12">
        <div>
          <h3 className="border-b border-gray-300 pb-2 mb-4">Equity Schemes</h3>
          {equityFunds.map(fund => <FundItem key={fund.id} fund={fund} onSelectFund={onSelectFund} />)}
        </div>

        <div>
          <h3 className="border-b border-gray-300 pb-2 mb-4">Debt Schemes</h3>
          {debtFunds.map(fund => <FundItem key={fund.id} fund={fund} onSelectFund={onSelectFund} />)}
        </div>

        <div>
          <h3 className="border-b border-gray-300 pb-2 mb-4">Hybrid Schemes</h3>
          {hybridFunds.map(fund => <FundItem key={fund.id} fund={fund} onSelectFund={onSelectFund} />)}
        </div>
      </div>

       <p className="mt-8 pt-4 text-sm text-gray-600">
        Before investing, consider the funds' investment objectives, risks, charges, and expenses. Click "View Fact Sheet" for a prospectus, which contains this and other information. Read it carefully.
      </p>
    </ContentSection>
  );
};

export default MutualFundsContent;