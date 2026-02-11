// components/pages/OperatingCompanyDetailContent.tsx
import React from 'react';
import { View, OperatingCompany } from '../../types';

interface OperatingCompanyDetailProps {
  company: OperatingCompany;
  setActiveView: (view: View) => void;
}

const formatNumber = (value: number) => {
    // Formats a number with Indian-style commas, e.g., 15200 becomes "15,200".
    return new Intl.NumberFormat('en-IN').format(value);
};

interface FinancialsTableProps {
  headers: string[];
  rows: { label: string; values: number[]; isBold?: boolean; isIndented?: boolean; isHeader?: boolean }[];
}

const FinancialsTable: React.FC<FinancialsTableProps> = ({ headers, rows }) => (
    <div className="overflow-x-auto">
        <table className="min-w-full text-base">
            <thead className="border-b border-gray-300">
                <tr>
                    <th className="text-left font-bold p-3">Particulars</th>
                    {headers.map(header => (
                        <th key={header} className="text-right font-bold p-3">{header}</th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {rows.map((row, index) => (
                    <tr key={index} className={`border-b border-gray-200 ${!row.isHeader && index % 2 !== 0 ? 'bg-gray-50/50' : ''}`}>
                        {row.isHeader ? (
                            <td colSpan={headers.length + 1} className="p-3 font-bold bg-gray-100">
                                {row.label}
                            </td>
                        ) : (
                            <>
                                <td className={`p-3 ${row.isBold ? 'font-bold' : ''} ${row.isIndented ? 'pl-8' : ''}`}>
                                    {row.label}
                                </td>
                                {row.values.map((val, i) => (
                                    <td key={i} className="p-3 text-right font-mono">
                                        {typeof val === 'number' ? formatNumber(val) : '-'}
                                    </td>
                                ))}
                            </>
                        )}
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

const Section: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
  <div className="mt-16">
    <h3 className="border-b border-gray-200 pb-3 mb-6">{title}</h3>
    <div className="text-base text-gray-800 leading-relaxed space-y-4">
      {children}
    </div>
  </div>
);

const OperatingCompanyDetailContent: React.FC<OperatingCompanyDetailProps> = ({ company, setActiveView }) => {
    const years = company.pnl.map(p => p.year);

    const pnlTableRows = [
        { label: 'Revenue', values: company.pnl.map(p => p.revenue) },
        { label: 'Net Income', values: company.pnl.map(p => p.netIncome), isBold: true },
    ];

    const balanceSheetTableRows = [
        { label: 'EQUITY AND LIABILITIES', isHeader: true, values: [] },
        { label: 'Shareholder Funds', values: company.balanceSheet.map(b => b.shareholderFunds), isBold: true },
        { label: 'Equity Share Capital', values: company.balanceSheet.map(b => b.equityShareCapital), isIndented: true },
        { label: 'Reserves and Surplus', values: company.balanceSheet.map(b => b.reservesAndSurplus), isIndented: true },
        { label: 'Non-Current Liabilities', values: company.balanceSheet.map(b => b.nonCurrentLiabilities) },
        { label: 'Current Liabilities', values: company.balanceSheet.map(b => b.currentLiabilities) },
        { label: 'Total Equity and Liabilities', values: company.balanceSheet.map(b => b.totalLiabilities), isBold: true },
        { label: 'ASSETS', isHeader: true, values: [] },
        { label: 'Non-Current Assets', values: company.balanceSheet.map(b => b.nonCurrentAssets) },
        { label: 'Tangible Assets', values: company.balanceSheet.map(b => b.tangibleAssets), isIndented: true },
        { label: 'Intangible Assets', values: company.balanceSheet.map(b => b.intangibleAssets), isIndented: true },
        { label: 'Non-current Investments', values: company.balanceSheet.map(b => b.nonCurrentInvestments), isIndented: true },
        { label: 'Current Assets', values: company.balanceSheet.map(b => b.currentAssets) },
        { label: 'Cash and Equivalents', values: company.balanceSheet.map(b => b.cashAndEquivalents), isIndented: true },
        { label: 'Total Assets', values: company.balanceSheet.map(b => b.totalAssets), isBold: true },
    ];

    const additionalFinancialsYears = company.additionalFinancials.map(f => f.year);
    const additionalFinancialsRows = [
        { label: 'Contingent Liabilities', values: company.additionalFinancials.map(f => f.contingentLiabilities) },
        { label: 'Foreign Exchange Expenditure', values: company.additionalFinancials.map(f => f.foreignExchangeExpenditure) },
        { label: 'Other Earnings', values: company.additionalFinancials.map(f => f.otherEarnings) },
    ];

    const socialLinks = [
        { label: 'Official Website', href: company.links.website, linkText: 'Visit' },
        { label: 'LinkedIn', href: company.links.linkedin, linkText: 'View Profile' },
        { label: 'Twitter / X', href: company.links.twitter, linkText: 'View Profile' },
        { label: 'Instagram', href: company.links.instagram, linkText: 'View Profile' },
        { label: 'Facebook', href: company.links.facebook, linkText: 'View Profile' },
    ];

  return (
    <div>
      <button 
        onClick={() => setActiveView(View.OperatingCompanies)} 
        className="text-blue-900 hover:underline mb-8 flex items-center text-base"
      >
        <i data-feather="arrow-left" className="w-4 h-4 mr-2"></i>
        Back to All Operating Companies
      </button>

      <section className="w-full">
        <h2 className="border-b border-gray-200 pb-3 mb-2">{company.name}</h2>
        <div className="text-sm text-gray-600 flex flex-wrap gap-x-4">
            <span>ISIN: {company.stockInfo.isin}</span>
            <span>BSE: {company.stockInfo.bseTicker}</span>
            <span>NSE: {company.stockInfo.nseTicker}</span>
            <span>Sector: {company.stockInfo.sector}</span>
        </div>
        
        <div className="mt-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="p-3 bg-gray-50 border">
                    <h4 className="font-semibold text-gray-700 text-sm">Market Cap</h4>
                    <p className="font-mono text-lg">{company.tradingData.marketCap}</p>
                </div>
                 <div className="p-3 bg-gray-50 border">
                    <h4 className="font-semibold text-gray-700 text-sm">NSE Price</h4>
                    <p className="font-mono text-lg">{company.tradingData.nsePrice}</p>
                </div>
                <div className="p-3 bg-gray-50 border">
                    <h4 className="font-semibold text-gray-700 text-sm">52W High</h4>
                    <p className="font-mono text-lg">{company.tradingData.week52High}</p>
                </div>
                <div className="p-3 bg-gray-50 border">
                    <h4 className="font-semibold text-gray-700 text-sm">52W Low</h4>
                    <p className="font-mono text-lg">{company.tradingData.week52Low}</p>
                </div>
            </div>
        </div>

        <Section title="About the Company">
            <p className="text-base">{company.about}</p>
        </Section>
        
        <Section title="Business Operations">
            <p className="text-base">{company.operations}</p>
        </Section>

        <Section title="Profit & Loss Statement (5-Year)">
            <p className="text-sm text-gray-600 -mt-2 mb-4">All figures in ₹ Crores.</p>
            <FinancialsTable headers={years} rows={pnlTableRows} />
        </Section>

        <Section title="Balance Sheet (5-Year)">
            <p className="text-sm text-gray-600 -mt-2 mb-4">All figures in ₹ Crores.</p>
            <FinancialsTable headers={years} rows={balanceSheetTableRows} />
        </Section>

        <Section title="Additional Financial Information">
             <p className="text-sm text-gray-600 -mt-2 mb-4">All figures in ₹ Crores.</p>
            <FinancialsTable headers={additionalFinancialsYears} rows={additionalFinancialsRows} />
        </Section>

         <Section title="Capital History">
            <ul className="list-disc list-inside space-y-2">
                {company.capitalHistory.map(event => (
                    <li key={event.year}>
                        <strong>{event.year}:</strong> {event.description}
                    </li>
                ))}
            </ul>
        </Section>

        <Section title="External Links & Contact">
            <div className="text-base space-y-3">
                {socialLinks.map(link => (
                    <div key={link.label} className="flex justify-between items-center">
                        <span className="text-gray-700">{link.label}</span>
                        <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-blue-900 hover:underline flex items-center">
                            {link.linkText} <i data-feather="external-link" className="w-4 h-4 ml-2"></i>
                        </a>
                    </div>
                ))}
                <div className="flex justify-between items-center pt-3 mt-3 border-t border-gray-200">
                    <span className="text-gray-700">{company.contact.name}</span>
                    <a href={`mailto:${company.contact.email}`} className="text-blue-900 hover:underline">
                        {company.contact.email}
                    </a>
                </div>
            </div>
        </Section>

        <p className="mt-12 pt-8 border-t border-gray-200 text-sm text-gray-600">
            <strong>Disclaimer:</strong> The financial information presented here is a summary for informational purposes only and may not be fully comprehensive. For detailed financial reporting, please refer to our official SEC filings. Trading data is not live and is provided for illustrative purposes.
        </p>
      </section>
    </div>
  );
};

export default OperatingCompanyDetailContent;