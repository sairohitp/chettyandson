import { View, Exchange } from '../types';

export const exchanges: Exchange[] = [
  {
    id: 'cme',
    name: 'Chicago Mercantile Exchange',
    acronym: View.CME,
    description: 'The Chicago Mercantile Exchange (CME) is the world\'s leading and most diverse derivatives marketplace, handling 3 billion contracts worth approximately $1 quadrillion annually. It provides a platform for managing risk and capturing opportunities across a wide range of asset classes.',
    history: 'Founded in 1898 as the Chicago Butter and Egg Board, the CME has a long history of innovation. It pioneered financial futures in the 1970s and launched the first electronic trading platform, Globex, in 1992, transforming the industry.',
    keyProducts: [
      { name: 'Interest Rate Futures', description: 'Benchmark products like Eurodollar and Fed Fund futures used to manage interest rate risk.' },
      { name: 'Equity Index Futures', description: 'Futures on major indices such as the S&P 500 (E-mini) and Nasdaq-100.' },
      { name: 'Foreign Exchange (FX) Futures', description: 'A comprehensive suite of futures on major global currencies.' },
      { name: 'Agricultural Futures', description: 'Products including Live Cattle and Lean Hogs futures.' },
    ],
    marketDataUrl: '#',
  },
  {
    id: 'cbot',
    name: 'Chicago Board of Trade',
    acronym: View.CBOT,
    description: 'The Chicago Board of Trade (CBOT), part of CME Group, is a premier marketplace for agricultural and financial futures. It is the global benchmark for key agricultural commodities and U.S. Treasury futures.',
    history: 'Established in 1848, the CBOT is one of the world\'s oldest futures and options exchanges. It initially focused on agricultural commodities like corn, wheat, and soybeans, and later expanded into financial products, most notably U.S. Treasury bond futures.',
    keyProducts: [
      { name: 'Agricultural Futures & Options', description: 'Global benchmarks for Corn, Soybeans, Wheat, and Oats.' },
      { name: 'U.S. Treasury Futures & Options', description: 'The world\'s most liquid market for managing U.S. interest rate risk, including 2, 5, 10, and 30-year bond futures.' },
      { name: 'Equity Index Futures', description: 'Includes futures on the Dow Jones Industrial Average (DJIA).' },
    ],
    marketDataUrl: '#',
  },
  {
    id: 'nymex',
    name: 'New York Mercantile Exchange',
    acronym: View.NYMEX,
    description: 'The New York Mercantile Exchange (NYMEX) is the world\'s foremost commodity exchange for energy products. It provides a transparent and efficient marketplace for the trading of energy futures and options, serving as the global benchmark for energy pricing.',
    history: 'NYMEX was founded in 1872 by a group of dairy merchants. It evolved over the decades, and in 1978, it introduced the heating oil futures contract, its first successful energy product. This was followed by the landmark West Texas Intermediate (WTI) crude oil futures in 1983, which remains the global benchmark for crude oil.',
    keyProducts: [
      { name: 'Crude Oil Futures (WTI)', description: 'The world\'s most liquid and actively traded crude oil contract.' },
      { name: 'Natural Gas Futures (Henry Hub)', description: 'The pricing benchmark for the North American natural gas market.' },
      { name: 'Refined Products', description: 'Includes futures for gasoline (RBOB) and heating oil.' },
      { name: 'Platinum & Palladium', description: 'Benchmark futures for platinum group metals.' },
    ],
    marketDataUrl: '#',
  },
  {
    id: 'comex',
    name: 'Commodity Exchange, Inc.',
    acronym: View.COMEX,
    description: 'COMEX is the world\'s leading futures and options market for trading metals. It provides a regulated and liquid venue for price discovery and risk management in the global metals industry.',
    history: 'COMEX was formed in 1933 through the merger of four smaller exchanges. It quickly became the primary marketplace for metals trading in the U.S. The launch of the gold futures contract in 1974, following the end of the Bretton Woods system, established COMEX as the global benchmark for gold pricing.',
    keyProducts: [
      { name: 'Gold Futures & Options', description: 'The world\'s benchmark gold futures contract.' },
      { name: 'Silver Futures & Options', description: 'The most liquid and actively traded silver contract globally.' },
      { name: 'Copper Futures & Options', description: 'The leading benchmark for the global copper industry.' },
      { name: 'Aluminum Futures', description: 'Futures contracts for managing aluminum price risk.' },
    ],
    marketDataUrl: '#',
  },
];
