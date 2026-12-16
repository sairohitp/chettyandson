/** Restored from the original design (AI Studio export), as written there. */

export const funds = [
  { 
    id: 'value-fund',
    name: 'Chetty & Son Value Fund',
    category: 'Equity',
    schemeType: 'Large Cap Value Fund',
    ticker: 'VTV', // Vanguard Value ETF as a proxy
    objective: 'The fund seeks long-term capital appreciation by investing in a diversified portfolio of primarily large-capitalization U.S. common stocks. We select companies that we believe are undervalued by the market relative to their intrinsic worth, possess durable competitive advantages, and are managed by competent and shareholder-oriented teams. The fund adheres to a disciplined, value-oriented philosophy with a long-term investment horizon.',
    riskProfile: {
        rating: 'Medium',
        description: 'This fund invests in established, large-cap companies, which tends to offer more stability than smaller companies. However, as an equity fund, it is still subject to market risk, and its value will fluctuate. It is suitable for investors with a long-term horizon who are comfortable with moderate levels of market volatility.'
    },
    nav: '154.21',
    aum: '12.5B',
    expenseRatio: '0.98%',
    inceptionDate: 'January 15, 1985',
    benchmark: 'S&P 500 Index',
    minInvestment: '$2,500',
    exitLoad: '1% if redeemed within 1 year',
    fundManager: {
      name: 'A. Chetty',
      bio: 'Mr. Chetty has managed this fund since its inception, applying his value-oriented philosophy to identify businesses with long-term potential.'
    },
    holdings: [
        { name: 'Apex Insurance Group', percentage: 9.8 },
        { name: 'Frontier Rail', percentage: 8.5 },
        { name: 'Meridian Power & Gas', percentage: 7.2 },
        { name: 'Summit Financial Services', percentage: 6.9 },
        { name: 'Durable Goods Corp.', percentage: 6.1 },
        { name: 'Keystone Manufacturing', percentage: 5.5 },
        { name: 'North Star Retail', percentage: 5.2 },
        { name: 'Titan Chemicals', percentage: 4.8 },
        { name: 'Regal Confections', percentage: 4.1 },
        { name: 'Patriot Homes', percentage: 3.9 },
    ],
    sectorAllocation: [
        { sector: 'Financials', percentage: 16.7 },
        { sector: 'Industrials', percentage: 14.0 },
        { sector: 'Utilities', percentage: 7.2 },
        { sector: 'Consumer Discretionary', percentage: 9.3 },
        { sector: 'Materials', percentage: 10.3 },
        { sector: 'Information Technology', percentage: 12.5 },
        { sector: 'Real Estate', percentage: 3.9 },
        { sector: 'Cash & Equivalents', percentage: 26.1 },
    ]
  },
  { 
    id: 'enterprise-fund',
    name: 'American Enterprise Fund',
    category: 'Equity',
    schemeType: 'Focused Equity Fund',
    ticker: 'QQQ', // Invesco QQQ Trust as a proxy
    objective: 'The fund aims for long-term growth by investing in a concentrated portfolio of 20-30 high-quality American companies. We focus on businesses with significant competitive moats, high returns on invested capital, and strong, predictable cash flows. This is a high-conviction fund for investors seeking focused exposure to what we believe are some of the best enterprises in the U.S.',
    riskProfile: {
        rating: 'High',
        description: 'Due to its concentrated nature, this fund carries a higher level of risk compared to more diversified funds. Poor performance by a small number of holdings can significantly impact returns. It is suitable for investors with a high risk tolerance and a long-term investment horizon.'
    },
    nav: '210.45',
    aum: '8.2B',
    expenseRatio: '1.10%',
    inceptionDate: 'June 01, 1998',
    benchmark: 'Russell 1000 Growth Index',
    minInvestment: '$5,000',
    exitLoad: '1% if redeemed within 1 year',
    fundManager: {
      name: 'K. Chetty',
      bio: 'K. Chetty focuses on identifying high-quality American enterprises with sustainable growth prospects and exemplary management.'
    },
    holdings: [
        { name: 'Precision Components Inc.', percentage: 12.1 },
        { name: 'Evergreen Logistics', percentage: 10.3 },
        { name: 'Durable Goods Corp.', percentage: 9.5 },
        { name: 'Global Tech Innovators', percentage: 9.2 },
        { name: 'Summit Financial Services', percentage: 8.8 },
    ],
    sectorAllocation: [
        { sector: 'Information Technology', percentage: 21.3 },
        { sector: 'Industrials', percentage: 31.9 },
        { sector: 'Financials', percentage: 8.8 },
        { sector: 'Health Care', percentage: 15.0 },
        { sector: 'Cash & Equivalents', percentage: 23.0 },
    ]
  },
  { 
    id: 'global-fund',
    name: 'Global Endeavor Fund',
    category: 'Equity',
    schemeType: 'Global Equity Fund',
    ticker: 'VT', // Vanguard Total World Stock ETF as a proxy
    objective: 'The fund seeks to achieve long-term capital growth by investing in a diversified portfolio of companies from around the world, including both developed and emerging markets. The investment process focuses on identifying well-managed businesses with sustainable competitive advantages and attractive growth prospects, irrespective of their geographic location.',
    riskProfile: {
        rating: 'High',
        description: 'This fund involves risks associated with international investing, including currency fluctuations, political instability, and different accounting standards. Investing in emerging markets can add an extra layer of volatility. Suitable for investors seeking global diversification with a higher risk tolerance.'
    },
    nav: '189.73',
    aum: '5.1B',
    expenseRatio: '1.25%',
    inceptionDate: 'March 22, 2005',
    benchmark: 'MSCI ACWI Index',
    minInvestment: '$3,000',
    exitLoad: 'None',
    fundManager: {
      name: 'S. Iyer',
      bio: 'Ms. Iyer leverages her extensive experience in international markets to identify global leaders and innovators.'
    },
    holdings: [
        { name: 'Global Tech Innovators', percentage: 8.8 },
        { name: 'Euro Consumer Staples AG', percentage: 7.6 },
        { name: 'Asia Pacific Logistics', percentage: 6.9 },
    ],
    sectorAllocation: [
        { sector: 'Information Technology', percentage: 25.0 },
        { sector: 'Consumer Staples', percentage: 18.5 },
        { sector: 'Industrials', percentage: 15.2 },
        { sector: 'Financials', percentage: 12.8 },
        { sector: 'Health Care', percentage: 10.5 },
        { sector: 'Cash & Equivalents', percentage: 18.0 },
    ]
  },
  { 
    id: 'elss-fund',
    name: 'C&S Tax Saver Plan (ELSS)',
    category: 'Equity',
    schemeType: 'An Equity Linked Savings Scheme',
    ticker: 'NIFTYBEES', // NSE Nifty 50 ETF as a proxy
    objective: 'This is an Equity Linked Savings Scheme (ELSS) that offers tax benefits to investors who are eligible for them under Indian income-tax law. The fund aims to generate long-term capital appreciation from a diversified portfolio of predominantly equity and equity-related instruments. It has a mandatory lock-in period of 3 years from the date of investment.',
    riskProfile: {
        rating: 'Very High',
        description: 'As an ELSS fund, the portfolio is heavily weighted towards equities, making it subject to high market risk. The mandatory 3-year lock-in period means investors cannot exit early, even during market downturns. It is suitable for investors seeking tax savings and long-term capital growth who have a very high risk appetite.'
    },
    nav: '95.60',
    aum: '3.4B',
    expenseRatio: '1.35%',
    inceptionDate: 'April 01, 2010',
    benchmark: 'Nifty 500 TR Index',
    minInvestment: '$500',
    exitLoad: 'Nil (subject to 3-year lock-in)',
    fundManager: {
      name: 'J. Rao',
      bio: 'Mr. Rao manages the ELSS plan with a focus on a diversified portfolio of high-growth companies, aiming to maximize returns while providing tax advantages.'
    },
    holdings: [
      { name: 'Apex Insurance Group', percentage: 8.5 },
      { name: 'Meridian Power & Gas', percentage: 7.9 },
      { name: 'North Star Retail', percentage: 7.1 },
      { name: 'Durable Goods Corp.', percentage: 6.8 },
      { name: 'Titan Chemicals', percentage: 6.2 },
      { name: 'Evergreen Logistics', percentage: 5.5 },
      { name: 'Precision Components Inc.', percentage: 5.1 },
      { name: 'Regal Confections', percentage: 4.9 },
      { name: 'Keystone Manufacturing', percentage: 4.4 },
      { name: 'Patriot Homes', percentage: 4.0 },
    ],
     sectorAllocation: [
        { sector: 'Financials', percentage: 14.5 },
        { sector: 'Utilities', percentage: 7.9 },
        { sector: 'Consumer Discretionary', percentage: 12.0 },
        { sector: 'Industrials', percentage: 21.8 },
        { sector: 'Materials', percentage: 10.6 },
        { sector: 'Information Technology', percentage: 13.2 },
        { sector: 'Cash & Equivalents', percentage: 20.0 },
    ]
  },
  { 
    id: 'debt-fund',
    name: 'Capital Preservation Trust',
    category: 'Debt',
    schemeType: 'Corporate & Government Bond Fund',
    ticker: 'BND', // Vanguard Total Bond Market ETF as a proxy
    objective: 'The primary objective is to preserve capital and provide a high level of liquidity through investment in a portfolio of high-quality, short-term government and corporate debt securities. The fund aims to generate modest, stable returns while minimizing interest rate and credit risk. It is an alternative to holding cash or bank deposits.',
    riskProfile: {
        rating: 'Low',
        description: 'This fund invests in high-credit-quality debt instruments and has low interest rate sensitivity due to its short duration. The primary risks are minor fluctuations in NAV due to changes in interest rates and credit risk, although the latter is minimized by focusing on top-rated securities.'
    },
    nav: '112.89',
    aum: '15.8B',
    expenseRatio: '0.45%',
    inceptionDate: 'July 10, 1992',
    benchmark: 'CRISIL Short-Term Bond Fund Index',
    minInvestment: '$1,000',
    exitLoad: 'None',
    fundManager: {
      name: 'S. Iyer',
      bio: 'Ms. Iyer brings a conservative and disciplined approach to fixed-income investing, prioritizing capital safety and stable returns.'
    },
    holdings: [
        { name: 'U.S. Treasury Note 2.5% 2034', percentage: 25.1 },
        { name: 'Corporate Bond - AAA Rated', percentage: 15.3 },
    ],
    sectorAllocation: [
        { sector: 'Government Securities', percentage: 65.0 },
        { sector: 'AAA-Rated Corporate Debt', percentage: 30.0 },
        { sector: 'Cash & Equivalents', percentage: 5.0 },
    ]
  },
  { 
    id: 'hybrid-fund',
    name: 'C&S Stable Growth Fund',
    category: 'Hybrid',
    schemeType: 'Balanced Advantage Fund',
    ticker: 'AOA', // iShares Core Aggressive Allocation ETF as a proxy
    objective: 'The fund seeks to generate long-term capital growth and current income by investing in a dynamically managed portfolio of equity and debt instruments. The asset allocation between equity and debt is actively managed based on market conditions to mitigate downside risk while capturing upside potential. The goal is to provide a smoother investment experience than a pure equity fund.',
    riskProfile: {
        rating: 'Low',
        description: 'By balancing equity and debt, this fund aims to reduce volatility compared to pure equity funds. However, it is still subject to market risk on its equity portion and interest rate risk on its debt portion. It is suitable for conservative investors seeking long-term growth with lower volatility.'
    },
    nav: '135.40',
    aum: '9.7B',
    expenseRatio: '0.85%',
    inceptionDate: 'October 05, 1995',
    benchmark: 'CRISIL Hybrid 50+50 - Moderate Index',
    minInvestment: '$2,000',
    exitLoad: '0.5% if redeemed within 6 months',
    fundManager: {
      name: 'K. Chetty',
      bio: 'K. Chetty manages this fund with a balanced approach, dynamically allocating assets between equity and debt to optimize for stable, long-term growth.'
    },
    holdings: [
        { name: 'Apex Insurance Group', percentage: 6.2 },
        { name: 'U.S. Treasury Note 2.5% 2034', percentage: 5.8 },
        { name: 'Frontier Rail', percentage: 5.1 },
    ],
    sectorAllocation: [
        { sector: 'Equity', percentage: 55.0 },
        { sector: 'Debt', percentage: 40.0 },
        { sector: 'Cash & Equivalents', percentage: 5.0 },
    ]
  },
];