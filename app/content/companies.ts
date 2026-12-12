/**
 * Operating companies. All four are unlisted Indian subsidiaries, so figures are in ₹ crore
 * for Indian financial years (FY25 = April 2024 to March 2025). Fictional; see the footer note.
 */

export type YearRow = { year: string };
export type PnlRow = YearRow & { revenue: number; netIncome: number };
export type BalanceRow = YearRow & {
  shareholderFunds: number;
  equityShareCapital: number;
  reservesAndSurplus: number;
  nonCurrentLiabilities: number;
  currentLiabilities: number;
  /** Total equity and liabilities. */
  totalLiabilities: number;
  nonCurrentAssets: number;
  tangibleAssets: number;
  intangibleAssets: number;
  nonCurrentInvestments: number;
  currentAssets: number;
  cashAndEquivalents: number;
  totalAssets: number;
};
export type OtherRow = YearRow & { contingentLiabilities: number; foreignExchangeExpenditure: number; otherEarnings: number };

export type Company = {
  id: string;
  name: string;
  sector: string;
  headquarters: string;
  acquired: number;
  ownership: number;
  employees: string;
  brief: string;
  about: string[];
  operations: string[];
  pnl: PnlRow[];
  balanceSheet: BalanceRow[];
  other: OtherRow[];
  capitalHistory: { year: number; description: string }[];
  contact: { team: string; box: string };
};

export const companies: Company[] = [
  {
    id: "apex-insurance",
    name: "Apex General Insurance",
    sector: "General insurance",
    headquarters: "Mumbai",
    acquired: 1985,
    ownership: 100,
    employees: "About 3,800",
    brief: "Commercial property, engineering, marine cargo and liability insurance for Indian businesses.",
    about: [
      "Apex was founded in Mumbai in 1985 to insure the factories and warehouses of western India, and Chetty & Son has owned it since its first year. It now writes commercial cover for about 40,000 businesses, from single-site manufacturers to national logistics groups.",
      "Apex underwrites for profit rather than volume. It declines business it cannot price, keeps reserves above the regulatory minimum and invests its float conservatively, which is why most of its balance sheet is held in long-term investments.",
    ],
    operations: [
      "Commercial lines provide most of the premium: fire and property, engineering and machinery breakdown, marine cargo, and public and product liability. Policies are sold through brokers and through Apex's own branch network in 22 cities.",
      "A small reinsurance team accepts treaty business from other Indian insurers, within limits set each year by the board.",
    ],
    pnl: [
      { year: "FY25", revenue: 15200, netIncome: 1800 },
      { year: "FY24", revenue: 14100, netIncome: 1500 },
      { year: "FY23", revenue: 13500, netIncome: 1200 },
      { year: "FY22", revenue: 12800, netIncome: 1100 },
      { year: "FY21", revenue: 12000, netIncome: 950 },
    ],
    balanceSheet: [
      { year: "FY25", shareholderFunds: 25000, equityShareCapital: 500, reservesAndSurplus: 24500, nonCurrentLiabilities: 1000, currentLiabilities: 74000, totalLiabilities: 100000, nonCurrentAssets: 85000, tangibleAssets: 1500, intangibleAssets: 500, nonCurrentInvestments: 83000, currentAssets: 15000, cashAndEquivalents: 10000, totalAssets: 100000 },
      { year: "FY24", shareholderFunds: 23200, equityShareCapital: 500, reservesAndSurplus: 22700, nonCurrentLiabilities: 1100, currentLiabilities: 69700, totalLiabilities: 94000, nonCurrentAssets: 79000, tangibleAssets: 1400, intangibleAssets: 450, nonCurrentInvestments: 77150, currentAssets: 15000, cashAndEquivalents: 9000, totalAssets: 94000 },
      { year: "FY23", shareholderFunds: 21700, equityShareCapital: 400, reservesAndSurplus: 21300, nonCurrentLiabilities: 1000, currentLiabilities: 65300, totalLiabilities: 88000, nonCurrentAssets: 74000, tangibleAssets: 1300, intangibleAssets: 400, nonCurrentInvestments: 72300, currentAssets: 14000, cashAndEquivalents: 8500, totalAssets: 88000 },
      { year: "FY22", shareholderFunds: 20500, equityShareCapital: 400, reservesAndSurplus: 20100, nonCurrentLiabilities: 900, currentLiabilities: 61600, totalLiabilities: 83000, nonCurrentAssets: 70000, tangibleAssets: 1200, intangibleAssets: 350, nonCurrentInvestments: 68450, currentAssets: 13000, cashAndEquivalents: 8000, totalAssets: 83000 },
      { year: "FY21", shareholderFunds: 19400, equityShareCapital: 300, reservesAndSurplus: 19100, nonCurrentLiabilities: 800, currentLiabilities: 57800, totalLiabilities: 78000, nonCurrentAssets: 66000, tangibleAssets: 1100, intangibleAssets: 300, nonCurrentInvestments: 64600, currentAssets: 12000, cashAndEquivalents: 7500, totalAssets: 78000 },
    ],
    other: [
      { year: "FY25", contingentLiabilities: 520, foreignExchangeExpenditure: 150, otherEarnings: 75 },
      { year: "FY24", contingentLiabilities: 480, foreignExchangeExpenditure: 130, otherEarnings: 65 },
      { year: "FY23", contingentLiabilities: 450, foreignExchangeExpenditure: 110, otherEarnings: 60 },
    ],
    capitalHistory: [
      { year: 2023, description: "Bonus issue of one share for every four held (1:4)." },
      { year: 2021, description: "Bonus issue of one share for every three held (1:3)." },
    ],
    contact: { team: "Policy and claims enquiries", box: "service@apexinsurance.example" },
  },
  {
    id: "frontier-rail",
    name: "Frontier Rail",
    sector: "Rail freight and logistics",
    headquarters: "New Delhi",
    acquired: 2007,
    ownership: 74,
    employees: "About 2,100",
    brief: "Container trains on the Indian Railways network and the inland depots that feed them.",
    about: [
      "Frontier Rail was formed in 2007, after Indian Railways opened container train operations to private companies, and Chetty & Son has held a majority stake since then. It moves export and import containers between the western ports and inland manufacturing centres in northern and central India.",
      "The business is capital-heavy: most of its assets are wagons and container depots. We judge it on return on capital over a full cycle rather than on any one year's volumes.",
    ],
    operations: [
      "Frontier runs scheduled container trains under an operator licence, pays haulage charges to Indian Railways for track access and locomotives, and owns its wagons. Six inland container depots handle customs clearance, storage and road delivery for the last few kilometres.",
      "Most volume is port traffic. Domestic containers, such as cement, grain and consumer goods moving between cities, are a growing share.",
    ],
    pnl: [
      { year: "FY25", revenue: 22800, netIncome: 5600 },
      { year: "FY24", revenue: 21500, netIncome: 5100 },
      { year: "FY23", revenue: 20100, netIncome: 4700 },
      { year: "FY22", revenue: 19500, netIncome: 4500 },
      { year: "FY21", revenue: 18000, netIncome: 4200 },
    ],
    balanceSheet: [
      { year: "FY25", shareholderFunds: 60000, equityShareCapital: 1200, reservesAndSurplus: 58800, nonCurrentLiabilities: 25000, currentLiabilities: 10000, totalLiabilities: 95000, nonCurrentAssets: 80000, tangibleAssets: 75000, intangibleAssets: 1000, nonCurrentInvestments: 4000, currentAssets: 15000, cashAndEquivalents: 5000, totalAssets: 95000 },
      { year: "FY24", shareholderFunds: 54400, equityShareCapital: 1200, reservesAndSurplus: 53200, nonCurrentLiabilities: 23000, currentLiabilities: 9000, totalLiabilities: 86400, nonCurrentAssets: 74000, tangibleAssets: 69000, intangibleAssets: 1000, nonCurrentInvestments: 4000, currentAssets: 12400, cashAndEquivalents: 4000, totalAssets: 86400 },
      { year: "FY23", shareholderFunds: 49300, equityShareCapital: 1000, reservesAndSurplus: 48300, nonCurrentLiabilities: 21000, currentLiabilities: 8000, totalLiabilities: 78300, nonCurrentAssets: 68000, tangibleAssets: 63000, intangibleAssets: 1000, nonCurrentInvestments: 4000, currentAssets: 10300, cashAndEquivalents: 3000, totalAssets: 78300 },
      { year: "FY22", shareholderFunds: 44600, equityShareCapital: 1000, reservesAndSurplus: 43600, nonCurrentLiabilities: 20000, currentLiabilities: 7500, totalLiabilities: 72100, nonCurrentAssets: 62000, tangibleAssets: 57000, intangibleAssets: 1000, nonCurrentInvestments: 4000, currentAssets: 10100, cashAndEquivalents: 2500, totalAssets: 72100 },
      { year: "FY21", shareholderFunds: 40100, equityShareCapital: 1000, reservesAndSurplus: 39100, nonCurrentLiabilities: 18000, currentLiabilities: 7000, totalLiabilities: 65100, nonCurrentAssets: 56000, tangibleAssets: 51000, intangibleAssets: 1000, nonCurrentInvestments: 4000, currentAssets: 9100, cashAndEquivalents: 2000, totalAssets: 65100 },
    ],
    other: [
      { year: "FY25", contingentLiabilities: 800, foreignExchangeExpenditure: 50, otherEarnings: 120 },
      { year: "FY24", contingentLiabilities: 750, foreignExchangeExpenditure: 45, otherEarnings: 110 },
      { year: "FY23", contingentLiabilities: 700, foreignExchangeExpenditure: 40, otherEarnings: 100 },
    ],
    capitalHistory: [{ year: 2023, description: "Bonus issue of one share for every five held (1:5)." }],
    contact: { team: "Bookings and logistics", box: "bookings@frontierrail.example" },
  },
  {
    id: "durable-goods",
    name: "Durable Goods Corp.",
    sector: "Construction and mining equipment",
    headquarters: "Pune",
    acquired: 1978,
    ownership: 100,
    employees: "About 5,400",
    brief: "Excavators, loaders and generator sets for construction, quarrying and mining.",
    about: [
      "Durable Goods began as a repair workshop for earth-moving machines in 1962 and was bought by Chetty & Son in 1978. It now designs and builds its own excavators, wheel loaders and diesel generator sets at two plants near Pune.",
      "Its customers buy on reliability and on the cost of keeping a machine working, so the company spends as much attention on spare parts and field service as on new equipment.",
    ],
    operations: [
      "Machines are sold through 48 independent dealers across India and exported to dealers in South Asia, East Africa and the Middle East. Parts and service contracts provide about a quarter of revenue and most of the stability in earnings.",
      "Engines and hydraulic components are bought from outside suppliers; frames, booms and final assembly are done in-house.",
    ],
    pnl: [
      { year: "FY25", revenue: 11300, netIncome: 980 },
      { year: "FY24", revenue: 10500, netIncome: 850 },
      { year: "FY23", revenue: 9800, netIncome: 720 },
      { year: "FY22", revenue: 9200, netIncome: 650 },
      { year: "FY21", revenue: 8500, netIncome: 550 },
    ],
    balanceSheet: [
      { year: "FY25", shareholderFunds: 12000, equityShareCapital: 900, reservesAndSurplus: 11100, nonCurrentLiabilities: 5000, currentLiabilities: 8000, totalLiabilities: 25000, nonCurrentAssets: 15000, tangibleAssets: 12000, intangibleAssets: 2000, nonCurrentInvestments: 1000, currentAssets: 10000, cashAndEquivalents: 3000, totalAssets: 25000 },
      { year: "FY24", shareholderFunds: 11020, equityShareCapital: 900, reservesAndSurplus: 10120, nonCurrentLiabilities: 4500, currentLiabilities: 7500, totalLiabilities: 23020, nonCurrentAssets: 14000, tangibleAssets: 11000, intangibleAssets: 2000, nonCurrentInvestments: 1000, currentAssets: 9020, cashAndEquivalents: 2500, totalAssets: 23020 },
      { year: "FY23", shareholderFunds: 10170, equityShareCapital: 800, reservesAndSurplus: 9370, nonCurrentLiabilities: 4000, currentLiabilities: 7000, totalLiabilities: 21170, nonCurrentAssets: 13000, tangibleAssets: 10000, intangibleAssets: 2000, nonCurrentInvestments: 1000, currentAssets: 8170, cashAndEquivalents: 2000, totalAssets: 21170 },
      { year: "FY22", shareholderFunds: 9450, equityShareCapital: 800, reservesAndSurplus: 8650, nonCurrentLiabilities: 3500, currentLiabilities: 6500, totalLiabilities: 19450, nonCurrentAssets: 12000, tangibleAssets: 9000, intangibleAssets: 2000, nonCurrentInvestments: 1000, currentAssets: 7450, cashAndEquivalents: 1800, totalAssets: 19450 },
      { year: "FY21", shareholderFunds: 8800, equityShareCapital: 800, reservesAndSurplus: 8000, nonCurrentLiabilities: 3000, currentLiabilities: 6000, totalLiabilities: 17800, nonCurrentAssets: 11000, tangibleAssets: 8000, intangibleAssets: 2000, nonCurrentInvestments: 1000, currentAssets: 6800, cashAndEquivalents: 1500, totalAssets: 17800 },
    ],
    other: [
      { year: "FY25", contingentLiabilities: 300, foreignExchangeExpenditure: 200, otherEarnings: 50 },
      { year: "FY24", contingentLiabilities: 280, foreignExchangeExpenditure: 180, otherEarnings: 45 },
      { year: "FY23", contingentLiabilities: 250, foreignExchangeExpenditure: 160, otherEarnings: 40 },
    ],
    capitalHistory: [{ year: 2023, description: "Bonus issue of one share for every eight held (1:8)." }],
    contact: { team: "Sales and dealer enquiries", box: "sales@durablegoods.example" },
  },
  {
    id: "meridian-power",
    name: "Meridian Power & Gas",
    sector: "Power generation and city gas",
    headquarters: "Ahmedabad",
    acquired: 1996,
    ownership: 88,
    employees: "About 2,900",
    brief: "Power plants that sell to state distribution companies, and city gas networks in three districts.",
    about: [
      "Meridian was set up in 1996 to build one of the first privately owned power stations in Gujarat, with Chetty & Son as its main shareholder. It has since added solar capacity and gas distribution, and most of its electricity is sold under long-term power purchase agreements with state-owned distribution companies.",
      "Long contracts make Meridian's revenue predictable but expose it to the payment habits of its customers, so we watch receivables as closely as output.",
    ],
    operations: [
      "Generation comes from a coal-fired station that is being run down over the next decade, a combined-cycle gas plant and a growing fleet of solar parks. New capacity is solar or storage only.",
      "The gas business supplies piped natural gas to homes, industry and vehicle filling stations in three districts under authorisations from the Petroleum and Natural Gas Regulatory Board.",
    ],
    pnl: [
      { year: "FY25", revenue: 18500, netIncome: 2100 },
      { year: "FY24", revenue: 17900, netIncome: 1900 },
      { year: "FY23", revenue: 17200, netIncome: 1800 },
      { year: "FY22", revenue: 16800, netIncome: 1750 },
      { year: "FY21", revenue: 16000, netIncome: 1600 },
    ],
    balanceSheet: [
      { year: "FY25", shareholderFunds: 35000, equityShareCapital: 2000, reservesAndSurplus: 33000, nonCurrentLiabilities: 40000, currentLiabilities: 10000, totalLiabilities: 85000, nonCurrentAssets: 70000, tangibleAssets: 68000, intangibleAssets: 500, nonCurrentInvestments: 1500, currentAssets: 15000, cashAndEquivalents: 4000, totalAssets: 85000 },
      { year: "FY24", shareholderFunds: 32900, equityShareCapital: 2000, reservesAndSurplus: 30900, nonCurrentLiabilities: 38000, currentLiabilities: 9000, totalLiabilities: 79900, nonCurrentAssets: 65000, tangibleAssets: 63000, intangibleAssets: 500, nonCurrentInvestments: 1500, currentAssets: 14900, cashAndEquivalents: 3500, totalAssets: 79900 },
      { year: "FY23", shareholderFunds: 31000, equityShareCapital: 1800, reservesAndSurplus: 29200, nonCurrentLiabilities: 36000, currentLiabilities: 8000, totalLiabilities: 75000, nonCurrentAssets: 60000, tangibleAssets: 58000, intangibleAssets: 500, nonCurrentInvestments: 1500, currentAssets: 15000, cashAndEquivalents: 3000, totalAssets: 75000 },
      { year: "FY22", shareholderFunds: 29200, equityShareCapital: 1800, reservesAndSurplus: 27400, nonCurrentLiabilities: 34000, currentLiabilities: 7500, totalLiabilities: 70700, nonCurrentAssets: 56000, tangibleAssets: 54000, intangibleAssets: 500, nonCurrentInvestments: 1500, currentAssets: 14700, cashAndEquivalents: 2500, totalAssets: 70700 },
      { year: "FY21", shareholderFunds: 27450, equityShareCapital: 1800, reservesAndSurplus: 25650, nonCurrentLiabilities: 32000, currentLiabilities: 7000, totalLiabilities: 66450, nonCurrentAssets: 52000, tangibleAssets: 50000, intangibleAssets: 500, nonCurrentInvestments: 1500, currentAssets: 14450, cashAndEquivalents: 2000, totalAssets: 66450 },
    ],
    other: [
      { year: "FY25", contingentLiabilities: 150, foreignExchangeExpenditure: 10, otherEarnings: 200 },
      { year: "FY24", contingentLiabilities: 140, foreignExchangeExpenditure: 8, otherEarnings: 180 },
      { year: "FY23", contingentLiabilities: 130, foreignExchangeExpenditure: 5, otherEarnings: 170 },
    ],
    capitalHistory: [
      { year: 2023, description: "Rights issue of ₹200 crore, taken up by Chetty & Son and the minority shareholders in proportion to their holdings, to fund new solar capacity." },
    ],
    contact: { team: "Customer and regulatory affairs", box: "regulatory@meridianpower.example" },
  },
];

export const getCompany = (id: string) => companies.find((c) => c.id === id);
