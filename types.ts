// types.ts
export enum View {
  // Main Nav
  Home = 'Home',

  // Company Dropdown
  AboutUs = 'About Us',
  OurPeople = 'Our People',
  InvestmentPhilosophy = 'Investment Philosophy',
  GlobalResearch = 'Global Research',
  CorporateCitizenship = 'Corporate Citizenship',
  MediaRoom = 'Media Room',
  Careers = 'Careers',
  Contact = 'Contact Us',
  GlobalOffices = 'Global Offices',
  PartnerExchanges = 'Partner Exchanges',
  ConciergeServices = 'Concierge Services',
  InternationalLatinAmerica = 'Latin America',
  InternationalEMEA = 'Europe, Middle East & Africa',
  InternationalAsiaPacific = 'Asia-Pacific',

  // Our Investments Dropdown
  OperatingCompanies = 'Operating Companies',
  Portfolio = 'Equity Investments',
  MutualFunds = 'Mutual Funds',
  FamilyTrust = 'Family Trust & Estate',
  VentureCapital = 'Venture Capital',
  PrivateBanking = 'Private Banking',
  
  // Investor Relations Dropdown
  InvestorRelations = 'Investor Relations',
  Reports = 'Annual & Interim Reports',
  Letters = 'Letters to Shareholders',
  SECFilings = 'SEC Filings',
  AnnualMeeting = 'Annual Meeting Information',
  CommonStock = 'Common Stock Information',
  NavAndDividend = 'NAV & Dividends',
  SubscriptionCenter = 'Subscription Center',

  // Markets Dropdown
  Markets = 'Markets',
  MarketRegulationOverview = 'Overview',
  CME = 'CME',
  CBOT = 'CBOT',
  NYMEX = 'NYMEX',
  COMEX = 'COMEX',

  // Education Dropdown
  Education = 'Education',
  CoursesLessons = 'Courses & Lessons',
  EventsWebinars = 'Events & Webinars',
  AcademicResources = 'Academic Resources',
  FuturesFundamentals = 'Futures Fundamentals',
  TradingSimulator = 'Trading Simulator',
  AnalyticTradingTools = 'Analytic & Trading Tools',
  TradingChallenge = 'Trading Challenge',
  EconomicResearch = 'Economic Research',
  MarketCommentary = 'Market Commentary',
  PriceActionAlerts = 'Price Action Alerts',
  VideoArchive = 'Video Archive',
  Podcasts = 'Podcasts',

  // Insights Dropdown
  Insights = 'Insights',
  Publications = 'Publications',
  ProductAnalysis = 'Product Analysis',
  TradeWars = 'Trade Wars & Geopolitics',
  ESG = 'ESG & Sustainable Investing',
  Cryptocurrencies = 'Cryptocurrencies',
  EconomicReleaseCalendar = 'Economic Release Calendar',
  MostValuableBrand = 'The world\'s most valuable exchange brand',
  
  // Reference Dropdown
  Reference = 'Reference',
  Fees = 'Fees',
  FindBroker = 'Find a Broker',
  HolidayTradingHours = 'Holiday & Trading Hours',
  Membership = 'Membership',
  ToolsResources = 'Tools & Resources',
  Rulebooks = 'Rulebooks',
  RuleFilings = 'Rule Filings',
  Notices = 'Notices',
  RegulatoryGuidance = 'Regulatory Guidance',
  PositionLimits = 'Position Limits',
  RegistrarsAdvisories = 'Registrar\'s Advisories',
  
  // Footer links
  Disclaimer = 'Disclaimer',
  PrivacyPolicy = 'Privacy Policy',
  TermsOfUse = 'Terms of Use',
  CookieNotice = 'Cookie Notice',
  DataTermsOfUse = 'Data Terms of Use',
  ModernSlaveryAct = 'Modern Slavery Act',
  Sitemap = 'Sitemap',
  Feedback = 'Feedback',
  ReportSecurityConcern = 'Report a Security Concern',
  Settings = 'Settings',

  // Other pages
  Search = 'Search',
  Technology = 'Our Technology',
  
  // Detail Pages (not for direct navigation)
  OperatingCompanyDetail = 'OperatingCompanyDetail',
  MutualFundDetail = 'MutualFundDetail',
  InsightDetail = 'InsightDetail',

  // Legacy/Consolidated Views
  OurExchanges = 'Our Exchanges',
  MarketRegulation = 'Market Regulation',
  InvestorHub = 'Investor Hub',
  News = 'News',
  Sustainability = 'Sustainability',
  Downloads = 'Downloads',
  Governance = 'Governance',
}

// For data/operatingCompanies.ts
export interface OperatingCompany {
  id: string;
  name: string;
  brief: string;
  about: string;
  operations: string;
  stockInfo: {
    isin: string;
    sector: string;
    bseTicker: string;
    nseTicker: string;
  };
  tradingData: {
    bsePrice: string;
    nsePrice: string;
    bseVolume: string;
    nseVolume: string;
    marketCap: string;
    week52High: string;
    week52Low: string;
  };
  pnl: { year: string; revenue: number; netIncome: number }[];
  balanceSheet: { 
      year: string; 
      shareholderFunds: number;
      equityShareCapital: number;
      reservesAndSurplus: number;
      nonCurrentLiabilities: number;
      currentLiabilities: number;
      totalLiabilities: number;
      nonCurrentAssets: number;
      tangibleAssets: number;
      intangibleAssets: number;
      nonCurrentInvestments: number;
      currentAssets: number;
      cashAndEquivalents: number;
      totalAssets: number;
  }[];
  additionalFinancials: { 
      year: string; 
      contingentLiabilities: number;
      foreignExchangeExpenditure: number;
      otherEarnings: number;
  }[];
  capitalHistory: { year: number; description: string }[];
  links: {
    website: string;
    linkedin: string;
    twitter: string;
    instagram: string;
    facebook: string;
  };
  contact: {
    name: string;
    email: string;
  };
}

// For data/funds.ts
export interface Fund {
  id: string;
  name: string;
  category: 'Equity' | 'Debt' | 'Hybrid';
  schemeType: string;
  ticker: string;
  objective: string;
  riskProfile: {
    rating: 'Low' | 'Medium' | 'High' | 'Very High';
    description: string;
  };
  nav: string;
  aum: string;
  expenseRatio: string;
  inceptionDate: string;
  benchmark: string;
  minInvestment: string;
  exitLoad: string;
  fundManager: {
    name: string;
    bio: string;
  };
  holdings: { name: string; percentage: number }[];
  sectorAllocation: { sector: string; percentage: number }[];
}

// for data/content.ts
export interface SearchableItem {
  view: View;
  title: string;
  keywords: string[];
  content: string;
}

// For data/exchanges.ts
export interface Exchange {
  id: string;
  name: string;
  acronym: View;
  description: string;
  history: string;
  keyProducts: {
    name: string;
    description: string;
  }[];
  marketDataUrl: string;
}

// For data/regulation.ts
export interface RegulatoryDocument {
    id: string;
    title: string;
    date: string;
    type: string;
}

// For data/education.ts
export interface EducationResource {
    id: string;
    title: string;
    type: 'Course' | 'Webinar' | 'Video' | 'Podcast';
    level?: 'Beginner' | 'Intermediate' | 'Advanced';
    duration?: string;
    date: string;
    author?: string;
    description: string;
}

// For data/insights.ts
export interface InsightArticle {
    id: string;
    title: string;
    category: string;
    view: View;
    date: string;
    author: string;
    summary: string;
    content?: string[];
}

export interface EconomicEvent {
    id: string;
    date: string;
    time: string;
    event: string;
    country: string;
    importance: 'High' | 'Medium' | 'Low';
    actual: string;
    forecast: string;
    previous: string;
}