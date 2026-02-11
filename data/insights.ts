import { InsightArticle, EconomicEvent, View } from '../types';

export const research: InsightArticle[] = [
  {
    id: 'res-001',
    title: 'Global GDP Outlook 2025: Navigating a Divergent Recovery',
    category: 'Economic Research',
    view: View.EconomicResearch,
    date: '2024-08-01',
    author: 'Global Research Team',
    summary: 'Our latest report analyzes the divergent paths of economic recovery across major economies, highlighting risks from inflation and geopolitical tensions.',
    content: [
        'The global economy is at a crossroads. While some nations are experiencing robust growth driven by technological innovation and consumer demand, others are grappling with persistent inflation, supply chain disruptions, and the lingering effects of the pandemic.',
        'Our analysis projects a 3.1% global GDP growth for 2025, but this aggregate figure masks significant regional disparities. The United States is expected to maintain moderate growth, while Europe faces headwinds from energy costs and geopolitical uncertainty. Emerging markets, particularly in Asia, present a more optimistic picture, though they are not without their own set of risks, including currency volatility and debt sustainability.',
        'This report delves into the key drivers and risks for major economic blocs, providing our clients with a nuanced perspective to inform their capital allocation strategies for the year ahead.'
    ]
  },
  {
    id: 'res-002',
    title: 'The Future of Energy: A Look at the Next Decade in Oil & Gas',
    category: 'Economic Research',
    view: View.EconomicResearch,
    date: '2024-07-22',
    author: 'S. Iyer',
    summary: 'An in-depth analysis of supply and demand dynamics in the global energy markets, including the impact of the green transition.',
     content: [
        'The global energy landscape is undergoing a profound transformation. While the long-term trend towards renewable energy is clear, the next decade will be characterized by a complex interplay between traditional fossil fuels and emerging green technologies. Our analysis indicates that oil and gas will remain critical components of the global energy mix through 2035, even as investment in renewables accelerates.',
        'Key factors influencing this outlook include the pace of technological advancement in battery storage, the geopolitical landscape affecting supply routes, and the policy choices made by major consuming nations. We examine several scenarios, providing a framework for understanding the risks and opportunities in the energy sector over the medium term.'
    ]
  },
];

export const analysis: InsightArticle[] = [
    {
    id: 'ana-001',
    title: 'A Deep Dive into the U.S. Treasury Curve',
    category: 'Product Analysis',
    view: View.ProductAnalysis,
    date: '2024-07-15',
    author: 'Fixed Income Desk',
    summary: 'We examine the signals from the U.S. Treasury yield curve, including historical analysis of inversions and their predictive power for economic cycles.',
    content: [
        'The U.S. Treasury yield curve is one of the most closely watched indicators in financial markets, often seen as a barometer of economic health. In this analysis, we dissect the various shapes the curve can take—from normal to inverted—and what each implies about investor expectations for future growth and inflation.',
        'Historically, a deeply inverted yield curve (where short-term rates are higher than long-term rates) has been a reliable predictor of recessions. We review the data from past cycles and compare it to the current market environment, offering a nuanced perspective on whether the old rules still apply in an era of quantitative easing and central bank intervention.'
    ]
  },
   {
    id: 'ana-002',
    title: 'Volatility Skew in Equity Indices: What is it Telling Us?',
    category: 'Product Analysis',
    view: View.ProductAnalysis,
    date: '2024-06-28',
    author: 'K. Chetty',
    summary: 'An analysis of the options market\'s pricing of risk, focusing on the volatility skew in S&P 500 options and its implications for market sentiment.',
    content: [
      'The options market provides a unique window into investor sentiment and risk perception. One of the most telling indicators is the volatility skew, which reflects the difference in implied volatility between out-of-the-money puts and calls. In equity indices like the S&P 500, a persistent "skew" exists where downside protection (puts) is more expensive than upside participation (calls).',
      'This paper explores the reasons behind this phenomenon, from investor risk aversion to the dynamics of portfolio insurance strategies. We analyze how the steepness of the skew can change over time and what it signals about market complacency or fear, providing a valuable tool for risk management and tactical asset allocation.'
    ]
  },
];

export const commentary: InsightArticle[] = [
   {
    id: 'com-001',
    title: 'Market Reacts to Latest CPI Data',
    category: 'Market Commentary',
    view: View.MarketCommentary,
    date: '2024-08-12',
    author: 'J. Rao',
    summary: 'A brief take on today\'s Consumer Price Index report and the initial market reaction across equities, bonds, and currencies.',
    content: [
        'Today\'s Consumer Price Index (CPI) report came in line with expectations, showing a modest cooling in year-over-year inflation. The initial market reaction has been cautiously optimistic, with equity futures ticking higher and Treasury yields dipping slightly.',
        'While a single data point does not make a trend, this report may give the Federal Reserve more flexibility in its upcoming policy decisions. The market is now pricing in a lower probability of an interest rate hike at the next meeting. However, we caution that core inflation remains sticky, and the path forward is still uncertain. We will be watching upcoming labor market data closely for further confirmation.'
    ]
  },
  {
    id: 'com-002',
    title: 'Central Bank Watch: Parsing the Latest Fed Minutes',
    category: 'Market Commentary',
    view: View.MarketCommentary,
    date: '2024-08-08',
    author: 'A. Chetty',
    summary: 'Our analysis of the key takeaways from the most recent Federal Reserve meeting minutes and their implications for future monetary policy.',
    content: [
        'The minutes from the latest Federal Open Market Committee (FOMC) meeting revealed a committee that is united in its goal to bring inflation back to its 2% target but divided on the timing and necessity of future rate hikes. The language suggests a data-dependent approach will continue, leaving the door open for further tightening if inflation data surprises to the upside.',
        'Of particular note was the discussion around the neutral rate of interest, with some members suggesting it may be higher than previously thought. This has significant long-term implications for asset valuations. Our view remains that the Fed is likely to hold rates steady for the remainder of the year, but the risk of one more hike remains on the table.'
    ]
  },
];

export const tradeWarsArticles: InsightArticle[] = [
  {
    id: 'tw-001',
    title: 'Semiconductor Tariffs: Reshaping the Global Tech Supply Chain',
    category: 'Trade Wars & Geopolitics',
    view: View.TradeWars,
    date: '2024-07-30',
    author: 'Global Research Team',
    summary: 'An analysis of recent tariff escalations in the semiconductor industry and their potential long-term consequences for manufacturers and consumers.',
     content: [
        'The recent imposition of new tariffs on semiconductors and related equipment marks a significant escalation in global trade tensions. This move is aimed at bolstering domestic production and securing national supply chains, but it comes with considerable risks, including retaliatory measures, higher costs for consumers, and potential disruptions to the highly integrated global tech ecosystem.',
        'Our analysis indicates that while the tariffs may spur some onshoring of manufacturing, they are also likely to lead to a bifurcation of technology standards and a less efficient global allocation of capital. We examine the potential winners and losers in this scenario, highlighting the industries most exposed to these shifts.'
    ]
  },
  {
    id: 'tw-002',
    title: 'Agricultural Trade Flows: The Impact of New Bilateral Agreements',
    category: 'Trade Wars & Geopolitics',
    view: View.TradeWars,
    date: '2024-07-18',
    author: 'K. Chetty',
    summary: 'We examine how new trade agreements are rerouting global agricultural supply chains, impacting prices for key commodities like soybeans and wheat.',
    content: [
        'The landscape of global agricultural trade is being reshaped by a series of new bilateral and regional trade agreements. These pacts are creating new pathways for commodities, shifting traditional trade relationships and impacting price discovery for key products like soybeans, wheat, and corn.',
        'This paper maps out the most significant changes, analyzing how reduced tariffs and new phytosanitary standards are benefiting some producers while disadvantaging others. We assess the long-term implications for global food security and the profitability of the agricultural sector in key exporting and importing nations.'
    ]
  },
];

export const esgArticles: InsightArticle[] = [
  {
    id: 'esg-001',
    title: 'The Rise of Green Bonds: Financing the Sustainable Transition',
    category: 'ESG & Sustainable Investing',
    view: View.ESG,
    date: '2024-07-25',
    author: 'S. Iyer',
    summary: 'A look into the rapidly growing market for green bonds, how they are being used to fund environmental projects, and what investors need to know.',
     content: [
        'The market for green bonds has seen exponential growth in recent years, becoming a key tool for channeling capital towards projects with positive environmental outcomes. These fixed-income instruments are used to finance everything from renewable energy infrastructure to sustainable agriculture and clean transportation.',
        'In this report, we provide a comprehensive overview of the green bond market, including the standards and frameworks that govern issuance (such as the Green Bond Principles). We also analyze the risk-return profile of these assets and discuss their role in a diversified investment portfolio, both for impact and for financial returns.'
    ]
  },
  {
    id: 'esg-002',
    title: 'Corporate Governance in 2024: Key Trends and Shareholder Activism',
    category: 'ESG & Sustainable Investing',
    view: View.ESG,
    date: '2024-07-11',
    author: 'J. Rao',
    summary: 'Our latest review of corporate governance trends, focusing on the increasing influence of shareholder proposals related to climate change and social issues.',
    content: [
        'The "G" in ESG—governance—is arguably the most critical pillar for long-term value creation. Good corporate governance ensures accountability, transparency, and the alignment of management incentives with shareholder interests. In 2024, the governance landscape is being shaped by a new wave of shareholder activism focused on climate risk and social responsibility.',
        'This analysis reviews the key trends from the latest proxy season, highlighting the increasing success of shareholder proposals demanding greater disclosure on climate transition plans and workforce diversity. We discuss the implications for boards of directors and how strong governance frameworks can turn these challenges into strategic opportunities.'
    ]
  },
];

export const cryptoArticles: InsightArticle[] = [
  {
    id: 'crypto-001',
    title: 'The Institutional Case for Bitcoin: A Sober Reassessment',
    category: 'Cryptocurrencies',
    view: View.Cryptocurrencies,
    date: '2024-08-05',
    author: 'A. Chetty',
    summary: 'Beyond the hype, we assess Bitcoin\'s role as a potential portfolio diversifier and a non-sovereign store of value in the current macroeconomic environment.',
     content: [
        'After more than a decade of existence, Bitcoin continues to be a subject of intense debate in the investment community. Is it a speculative bubble, a legitimate inflation hedge, or a new institutional asset class? This paper cuts through the noise to provide a sober assessment of Bitcoin\'s potential role in a diversified portfolio.',
        'We analyze its historical correlation with other asset classes, its performance during periods of market stress, and the evolving infrastructure that is making it more accessible to institutional investors. While we acknowledge the significant risks, including regulatory uncertainty and extreme volatility, we argue that a small, disciplined allocation may offer diversification benefits that are increasingly hard to find in traditional markets.'
    ]
  },
  {
    id: 'crypto-002',
    title: 'Regulatory Headwinds: The Global Push to Regulate Digital Assets',
    category: 'Cryptocurrencies',
    view: View.Cryptocurrencies,
    date: '2024-07-28',
    author: 'Global Research Team',
    summary: 'A comprehensive overview of the current regulatory landscape for cryptocurrencies in major jurisdictions, including the US, EU, and Asia.',
    content: [
        'The regulatory environment for digital assets is one of the most critical factors that will shape the future of the industry. Around the world, governments and financial authorities are grappling with how to balance innovation with investor protection and financial stability. The lack of a harmonized global approach creates a complex and fragmented landscape for market participants.',
        'This report provides a snapshot of the current regulatory frameworks in key jurisdictions, including the Markets in Crypto-Assets (MiCA) regulation in the European Union, the ongoing legislative efforts in the United States, and the more restrictive approaches taken in parts of Asia. Understanding these different approaches is essential for any institution operating in the digital asset space.'
    ]
  },
];

export const calendarEvents: EconomicEvent[] = [
  {
    id: 'cal-001',
    date: 'Aug 13, 2024',
    time: '12:30',
    event: 'Consumer Price Index (YoY)',
    country: 'United States',
    importance: 'High',
    actual: '3.1%',
    forecast: '3.1%',
    previous: '3.0%'
  },
  {
    id: 'cal-002',
    date: 'Aug 14, 2024',
    time: '06:00',
    event: 'GDP Growth Rate (QoQ)',
    country: 'United Kingdom',
    importance: 'High',
    actual: '-',
    forecast: '0.2%',
    previous: '0.1%'
  },
  {
    id: 'cal-003',
    date: 'Aug 15, 2024',
    time: '12:30',
    event: 'Initial Jobless Claims',
    country: 'United States',
    importance: 'Medium',
    actual: '-',
    forecast: '230K',
    previous: '225K'
  },
  {
    id: 'cal-004',
    date: 'Aug 16, 2024',
    time: '09:00',
    event: 'Consumer Price Index (YoY)',
    country: 'Eurozone',
    importance: 'High',
    actual: '-',
    forecast: '5.2%',
    previous: '5.3%'
  },
];