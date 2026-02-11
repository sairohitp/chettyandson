import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

interface NavData {
  fundName: string;
  date: string;
  nav: string;
  dividend: string;
}

const navHistory: NavData[] = [
  { fundName: 'Chetty & Son Value Fund', date: '2024-07-31', nav: '154.21', dividend: '1.50' },
  { fundName: 'C&S Stable Growth Fund', date: '2024-07-31', nav: '112.89', dividend: '0.75' },
  { fundName: 'Global Endeavor Fund', date: '2024-07-31', nav: '210.45', dividend: '-' },
  { fundName: 'Chetty & Son Value Fund', date: '2024-06-30', nav: '151.78', dividend: '-' },
  { fundName: 'C&S Stable Growth Fund', date: '2024-06-30', nav: '111.95', dividend: '-' },
  { fundName: 'Global Endeavor Fund', date: '2024-06-30', nav: '205.61', dividend: '-' },
  { fundName: 'Chetty & Son Value Fund', date: '2024-03-31', nav: '148.02', dividend: '1.48' },
  { fundName: 'C&S Stable Growth Fund', date: '2024-03-31', nav: '110.50', dividend: '0.72' },
];

const NavAndDividendContent: React.FC = () => {
  return (
    <ContentSection title={View.NavAndDividend}>
      <p className="mb-8 text-gray-700">
        This section provides historical data for our funds' Net Asset Value (NAV) and dividend distributions. The NAV represents the per-share market value of the fund. All figures are presented in USD.
      </p>
      <div className="overflow-x-auto">
        <table className="min-w-full text-base">
          <thead className="border-b border-gray-300">
            <tr>
              <th className="text-left font-bold p-3">Fund Name</th>
              <th className="text-left font-bold p-3">Date</th>
              <th className="text-right font-bold p-3">NAV ($)</th>
              <th className="text-right font-bold p-3">Dividend per Share ($)</th>
            </tr>
          </thead>
          <tbody>
            {navHistory.map((row, index) => (
              <tr key={index} className={`border-b border-gray-200 ${index % 2 === 0 ? 'bg-gray-50/50' : ''}`}>
                <td className="p-3 font-semibold">{row.fundName}</td>
                <td className="p-3">{row.date}</td>
                <td className="p-3 text-right font-mono">{row.nav}</td>
                <td className="p-3 text-right font-mono">{row.dividend}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-8 pt-4 text-sm text-gray-600">
        Past performance is not indicative of future results. NAVs fluctuate with market conditions. The dividend data reflects the payout for a specific record date and may not be representative of future distributions.
      </p>
    </ContentSection>
  );
};

export default NavAndDividendContent;