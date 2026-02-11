// data/content.ts
import { View, SearchableItem } from '../types';

export const searchableContent: SearchableItem[] = [
  // Company
  {
    view: View.AboutUs, title: View.AboutUs, keywords: ['about', 'history', 'founder', 'A. Chetty', 'core belief'],
    content: 'Founded in 1970 by A. Chetty. Our core belief is in long-term ownership of wonderful businesses.'
  },
  {
    view: View.OurPeople, title: View.OurPeople, keywords: ['team', 'leadership', 'management', 'A. Chetty', 'K. Chetty'],
    content: 'Led by a dedicated team of professionals with decades of experience. Chairman A. Chetty, CEO K. Chetty.'
  },
  {
    view: View.InvestmentPhilosophy, title: View.InvestmentPhilosophy, keywords: ['philosophy', 'principles', 'margin of safety', 'long-term', 'discipline'],
    content: 'Our investment philosophy is to acquire stakes in businesses with durable competitive advantages at sensible prices.'
  },
  {
    view: View.GlobalResearch, title: View.GlobalResearch, keywords: ['research', 'quantitative', 'analytics', 'earth analytics', 'prediction'],
    content: 'qGR, our proprietary research division. Bringing diction to prediction. Predictive analytics and measurable reliability.'
  },
  {
    view: View.CorporateCitizenship, title: View.CorporateCitizenship, keywords: ['esg', 'sustainability', 'stewardship', 'community', 'environment', 'csr', 'corporate social responsibility', 'debt resolution', 'philanthropy', 'ngo', 'green office'],
    content: 'Our commitment to Corporate Social Responsibility (CSR), including our Debt Resolution initiative, sustainability efforts with green offices, and community engagement through NGO partnerships.'
  },
   {
    view: View.ConciergeServices, title: View.ConciergeServices, keywords: ['concierge', 'vvip', 'luxury', 'private jet', 'yacht', 'travel', 'bespoke', 'personal service', 'butler', 'pilot', 'yacht captain', 'staffing', 'security', 'bodyguard', 'convoy', 'z+', 'close protection', 'medical', 'doctor', 'fine art'],
    content: 'A 24/7, state-of-the-art international and private concierge service for our VVIP clients. Services include private jet charters, luxury travel, curated experiences, and the provision of long-term dedicated personnel such as butlers, pilots, and Z+ security details.'
  },
  {
    view: View.MediaRoom, title: View.MediaRoom, keywords: ['media', 'press', 'news', 'releases', 'contact'],
    content: 'Official news releases, media contact information, and resources for journalists.'
  },
  {
    view: View.Careers, title: View.Careers, keywords: ['careers', 'jobs', 'openings', 'values', 'stewardship'],
    content: 'Information about working at Chetty & Son. We seek talented individuals who share our commitment to long-term value.'
  },
  {
    view: View.Contact, title: View.Contact, keywords: ['contact', 'address', 'phone', 'headquarters', 'New York', 'NYC'],
    content: 'Corporate headquarters located at 30 Hudson Yards, New York, NY 10001. Phone: (212) 555-1400.'
  },
  {
    view: View.GlobalOffices, title: View.GlobalOffices, keywords: ['international', 'offices', 'london', 'mumbai', 'singapore', 'dubai', 'sydney', 'australia'],
    content: 'Contact details for our principal international offices in London, Mumbai, Singapore, Dubai, and Sydney.'
  },
  {
    view: View.PartnerExchanges, title: View.PartnerExchanges, keywords: ['international', 'partners', 'exchanges', 'B3', 'DME', 'SGX'],
    content: 'We maintain strong relationships with leading exchanges around the globe like B3, DME, KRX, SGX, and TOCOM.'
  },
  {
    view: View.Technology, title: View.Technology, keywords: ['technology', 'trading terminal', 'the brain', 'proprietary', 'platform', 'blockchain', 'crypto', 'algorithms', 'industry 5.0'],
    content: 'Our proprietary, in-house trading terminal, "The Brain," is engineered for Industry 5.0. It features real-time global market access, algorithmic execution, and blockchain-enhanced security for both traditional and digital assets.'
  },
  // Our Investments
  {
    view: View.OperatingCompanies, title: View.OperatingCompanies, keywords: ['companies', 'subsidiaries', 'business', 'insurance', 'rail', 'energy'],
    content: 'A holding company for a diverse range of subsidiary businesses like Apex Insurance and Frontier Rail.'
  },
  {
    view: View.Portfolio, title: View.Portfolio, keywords: ['equity', 'investments', 'trading', 'asset classes', 'pets', 'physical entity tokens', 'stocks', 'options', 'futures', 'bonds', 'commodities', 'forex', 'foreign exchange', 'private equity', 'venture capital', 'cryptocurrency', 'digital assets', 'bitcoin', 'ethereum', 'mining', 'nfts', 'non-fungible tokens', 'tokenization', 'prediction markets', 'betting'],
    content: 'The active trading and investment arm of the firm. We invest across a spectrum of asset classes, including our proprietary Physical Entity Tokens (PETs), stocks, options, futures, commodities, bonds, forex, private equity, venture capital, and digital assets like cryptocurrencies and NFTs.'
  },
  {
    view: View.MutualFunds, title: View.MutualFunds, keywords: ['funds', 'mutual', 'equity', 'debt', 'hybrid', 'schemes', 'investing'],
    content: 'A select range of mutual funds: Equity Schemes, Debt Schemes, and Hybrid Schemes. View fact sheets.'
  },
  {
    view: View.FamilyTrust, title: View.FamilyTrust, keywords: ['family trust', 'estate', 'legacy', 'planning', 'wealth preservation', 'inheritance', 'private client'],
    content: 'A dedicated service for multigenerational wealth preservation. Bespoke trust and estate planning to ensure your legacy is managed with prudence.'
  },
  {
    view: View.VentureCapital, title: View.VentureCapital, keywords: ['venture capital', 'vc', 'startups', 'deep tech', 'incubation', 'acceleration', 'mentorship', 'funding', 'seed', 'AI', 'biotech', 'robotics'],
    content: 'Chetty & Son Ventures, our dedicated deep tech startup arm. We invest, empower, incubate, accelerate, and support cutting-edge startups in fields like AI, quantum computing, and biotechnology.'
  },
  {
    view: View.PrivateBanking, title: View.PrivateBanking, keywords: ['private banking', 'commercial banking', 'uhni', 'credit card', 'debit card', 'forex card', 'titanium card', 'exclusive', 'invitation only', 'amex black', 'centurion', 'benefits', 'lounge access', 'concierge'],
    content: 'An exclusive, by-invitation-only private banking suite for Ultra High Net Worth Individuals. Featuring solid titanium cards with unparalleled benefits, we offer a service that redefines the pinnacle of banking with absolute clarity and no fine print.'
  },
  // Investor Relations
  {
    view: View.InvestorRelations, title: View.InvestorRelations, keywords: ['investors', 'shareholders', 'financials', 'reports'],
    content: 'Access to key financial information, shareholder documents, and resources.'
  },
  {
    view: View.Reports, title: View.Reports, keywords: ['reports', 'annual', 'interim', 'financials'],
    content: 'View and download Annual and Interim reports for Chetty & Son.'
  },
  {
    view: View.Letters, title: View.Letters, keywords: ['letters', 'shareholders', 'chairman', 'A. Chetty'],
    content: 'Annual letters to shareholders from our Chairman, A. Chetty.'
  },
  {
    view: View.SECFilings, title: View.SECFilings, keywords: ['sec', 'filings', '10-k', '10-q', 'edgar'],
    content: 'Filings with the U.S. Securities and Exchange Commission, available on the EDGAR database.'
  },
  {
    view: View.AnnualMeeting, title: View.AnnualMeeting, keywords: ['annual meeting', 'agm', 'shareholders', 'proxy'],
    content: 'Information about the Chetty & Son Annual General Meeting.'
  },
  {
    view: View.CommonStock, title: View.CommonStock, keywords: ['stock', 'shares', 'ticker', 'cty.a', 'cty.b', 'transfer agent'],
    content: 'Information regarding Class A and Class B common stock.'
  },
  {
    view: View.NavAndDividend, title: View.NavAndDividend, keywords: ['nav', 'dividends', 'net asset value', 'fund performance'],
    content: 'Historical data for our funds\' Net Asset Value (NAV) and dividend distributions.'
  },
  {
    view: View.SubscriptionCenter, title: View.SubscriptionCenter, keywords: ['subscribe', 'newsletter', 'alerts', 'email'],
    content: 'Sign up for email alerts and investor newsletters.'
  },
  // Markets
  {
    view: View.MarketRegulationOverview, title: View.MarketRegulationOverview, keywords: ['regulation', 'compliance', 'integrity', 'oversight'],
    content: 'Our commitment to operating fair, transparent, and resilient markets.'
  },
  {
    view: View.CME, title: View.CME, keywords: ['cme', 'chicago mercantile exchange', 'futures', 'derivatives', 'globex'],
    content: 'The world\'s leading and most diverse derivatives marketplace.'
  },
  {
    view: View.CBOT, title: View.CBOT, keywords: ['cbot', 'chicago board of trade', 'agriculture', 'treasury', 'corn', 'soybeans'],
    content: 'A premier marketplace for agricultural and financial futures.'
  },
  {
    view: View.NYMEX, title: View.NYMEX, keywords: ['nymex', 'new york mercantile exchange', 'energy', 'oil', 'wti', 'natural gas'],
    content: 'The world\'s foremost commodity exchange for energy products.'
  },
  {
    view: View.COMEX, title: View.COMEX, keywords: ['comex', 'commodity exchange', 'metals', 'gold', 'silver', 'copper'],
    content: 'The world\'s leading futures and options market for trading metals.'
  },
  // Education
  {
    view: View.Education, title: View.Education, keywords: ['education', 'learn', 'trading', 'courses', 'simulator', 'encyclopedia'],
    content: 'Empowering you with the knowledge and tools to navigate the markets, including The Chetty Compendium, our ultimate financial encyclopedia.'
  },
  {
    view: View.CoursesLessons, title: View.CoursesLessons, keywords: ['courses', 'lessons', 'futures', 'options', 'technical analysis'],
    content: 'Explore our curriculum of self-paced courses designed to build your market knowledge.'
  },
  {
    view: View.TradingSimulator, title: View.TradingSimulator, keywords: ['simulator', 'practice', 'virtual trading', 'risk-free'],
    content: 'Hone your trading skills in a real-time, risk-free environment with virtual capital.'
  },
  // Insights
  {
    view: View.Insights, title: View.Insights, keywords: ['insights', 'analysis', 'commentary', 'research', 'publications', 'magazine', 'newspaper'],
    content: 'Expert analysis and timely market intelligence from our team, including The C&S Press publications.'
  },
  {
    view: View.Publications, title: View.Publications, keywords: ['publications', 'print', 'press', 'media', 'magazine', 'quarterly review', 'newspaper', 'global ledger', 'daily', 'encyclopedia', 'compendium', 'hardbound', 'financial reports', 'books'],
    content: 'The C&S Press is our global print media division, producing the Quarterly Review magazine, the Global Ledger daily newspaper, and the 10-volume Chetty Compendium financial encyclopedia.'
  },
  {
    view: View.EconomicResearch, title: View.EconomicResearch, keywords: ['economic research', 'gdp', 'inflation', 'macro'],
    content: 'Access in-depth economic research and analysis from our team of experts.'
  },
  {
    view: View.EconomicReleaseCalendar, title: View.EconomicReleaseCalendar, keywords: ['calendar', 'economic events', 'cpi', 'gdp', 'jobs report'],
    content: 'Stay ahead of market-moving events with our calendar of key economic data releases.'
  },
  // Reference
  {
    view: View.Reference, title: View.Reference, keywords: ['reference', 'resources', 'rules', 'fees', 'broker'],
    content: 'Essential tools, resources, and regulatory information for market participants.'
  },
  {
    view: View.Fees, title: View.Fees, keywords: ['fees', 'commissions', 'charges', 'costs'],
    content: 'Information on fee schedules for trading, clearing, and market data.'
  },
  {
    view: View.FindBroker, title: View.FindBroker, keywords: ['broker', 'futures commission merchant', 'fcm', 'account'],
    content: 'Information on how to find a registered brokerage firm to trade our products.'
  },
  {
    view: View.HolidayTradingHours, title: View.HolidayTradingHours, keywords: ['holidays', 'trading hours', 'schedule', 'market close'],
    content: 'Lists the exchange holidays for the upcoming year.'
  },
  {
    view: View.Rulebooks, title: View.Rulebooks, keywords: ['rules', 'rulebook', 'regulations', 'compliance'],
    content: 'Access the official rulebooks for our affiliated exchanges.'
  },
];