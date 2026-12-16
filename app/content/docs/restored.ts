import type { Doc } from "../doc";

/**
 * Pages of the original design restored after they were left out of the rebuild. Their text is the original's, with
 * em dashes replaced and the changes listed in docs/launch-checklist.md under "Restored pages".
 */
export const restoredDocs: Record<string, Doc> = {
  // ---------------------------------------------------------------- Company

  "/about/our-people": {
    lead: "Our firm is led by a dedicated team of professionals with decades of experience in disciplined capital allocation and business management. Our decentralised structure empowers the managers of our operating businesses, while the corporate office, led by the Chetty family, focuses on major capital allocation decisions and nurturing a culture of integrity and long-term thinking.",
    sections: [
      {
        title: "Leadership",
        blocks: [
          {
            points: [
              {
                title: "A. Chetty, Chairman of the Board",
                icon: "crown",
                text: "Mr. Chetty founded the firm in 1970 and has served as Chairman since its inception. His investment philosophy, articulated in his annual [letters to shareholders](/about/letters), guides the firm's long-term strategy. He is responsible for the company's major investment decisions and capital allocation strategy.",
              },
              {
                title: "K. Chetty, Chief Executive Officer",
                icon: "briefcase",
                text: "As CEO, K. Chetty oversees the operations of the firm's diverse subsidiaries and works closely with their management teams. With over 25 years of experience within the company, he ensures that the firm's core principles are upheld across all business units.",
              },
              {
                title: "S. Iyer, Chief Financial Officer",
                icon: "calculator",
                text: "Ms. Iyer is responsible for the firm's financial reporting, treasury functions, and internal controls. Prior to joining Chetty & Son, she was a partner at a major accounting firm and brings extensive experience in financial oversight and risk management.",
              },
              {
                title: "J. Rao, General Counsel & Corporate Secretary",
                icon: "scale",
                text: "Mr. Rao oversees all legal, regulatory, and corporate governance matters for the firm. He plays a critical role in structuring acquisitions and ensuring compliance across our operating companies.",
              },
            ],
          },
        ],
      },
      {
        title: "How the firm is run",
        blocks: [
          {
            steps: [
              "The family office owns the firm, appoints its leadership and sets the long-term objectives and risk appetite.",
              "The Chief Executive Officer is accountable to the family office for the whole firm: its clients, people, risk and results.",
              "The Investment Committee sets investment policy and limits, and approves every significant commitment of capital.",
              "The Chief Investment Officer runs the portfolios within the committee's policy and reports to it on performance and risk.",
              "Analysts research opportunities, monitor every holding and bring recommendations to the Chief Investment Officer and the committee.",
            ],
          },
          "See [Ownership & Governance](/about/governance) for the committees and the documents that govern them.",
        ],
      },
      {
        title: "Our culture",
        blocks: [
          {
            points: [
              { title: "Stewardship", icon: "shield", text: "We treat our clients' capital as our own, with a profound sense of responsibility." },
              { title: "Integrity", icon: "scale", text: "We operate with unwavering ethical standards and transparency in all our dealings." },
              { title: "Long-term perspective", icon: "hourglass", text: "We make decisions based on decades, not quarters, fostering a stable and patient environment." },
              { title: "Meritocracy", icon: "award", text: "We value intellectual curiosity and rigorous analysis, and we reward performance based on merit." },
            ],
          },
        ],
      },
      {
        title: "Biographies for the press",
        blocks: [{ docs: [{ title: "Executive biographies", meta: "Chairman, Chief Executive Officer, Chief Financial Officer and General Counsel" }, { title: "Press kit", meta: "Firm overview, emblem and approved photographs" }] }],
      },
    ],
    related: ["/about/governance", "/about/letters", "/about/investment-philosophy", "/careers"],
    contact: { team: "Media", box: "media", text: "Interview and speaking requests for the firm's leadership." },
  },

  "/about/investment-philosophy": {
    lead: "Our investment philosophy is straightforward and has remained unchanged since our inception. We seek to acquire significant stakes in businesses with durable competitive advantages, run by competent and honest management, at sensible prices.",
    sections: [
      {
        title: "Investment principles",
        blocks: [
          {
            points: [
              { title: "Think like owners", icon: "home", text: "We are business analysts, not market timers or security analysts. We invest in businesses, not stocks." },
              { title: "Margin of safety", icon: "shield-check", text: "We insist on a margin of safety in every investment, purchasing assets for significantly less than their intrinsic value." },
              { title: "Long-term horizon", icon: "hourglass", text: "Our preferred holding period is forever. We believe that true value compounds over decades, not quarters." },
              { title: "Rationality and discipline", icon: "compass", text: "We remain disciplined in our approach, guided by fundamentals and unaffected by market sentiment." },
            ],
          },
        ],
      },
      {
        title: "Our framework",
        blocks: [
          "We focus on what is knowable and important. Our framework involves a rigorous assessment of a company's financial strength, its competitive position within its industry, the quality of its management, and its intrinsic value. We only proceed when all criteria are met to our exacting standards.",
          {
            steps: [
              "Financial strength: earnings that convert to cash, modest debt and a balance sheet that survives a bad year.",
              "Competitive position: an advantage customers and competitors cannot easily take away.",
              "Management: competent and honest people who allocate capital as owners would.",
              "Intrinsic value: a price well below what the business is worth, so that a mistake in judgement is not a loss of capital.",
            ],
          },
        ],
      },
      {
        title: "In the Chairman's words",
        blocks: [
          { quote: "Successful investing is about owning pieces of wonderful businesses for long periods.", by: "A. Chetty, Chairman" },
          "The Chairman sets out how the firm applies these principles each year in his [letters to shareholders](/about/letters).",
        ],
      },
      {
        title: "Plan with compounding",
        blocks: ["Patience is the principle that does the most work. Use the calculator to see how a starting amount and a monthly addition grow at an assumed annual return; it is arithmetic, not a forecast.", { widget: "growth-calculator" }],
      },
    ],
    related: ["/about/global-research", "/investments/equity-investments", "/about/letters", "/asset-management"],
  },

  "/about/global-research": {
    heading: "Global Research (qGR)",
    lead: "Global Research (qGR) is our proprietary research division dedicated to looking beyond the obvious. In a world saturated with information, our focus is on generating unique insights through a combination of rigorous quantitative analysis and deep qualitative judgement. We believe that a mint-fresh approach is necessary to uncover value that others miss.",
    sections: [
      {
        title: "Our principles",
        blocks: [
          {
            points: [
              {
                title: "Bringing diction to prediction",
                icon: "pen",
                text: "We operate on the principle that a clear, well-defined investment thesis is the foundation of any successful prediction. Our analysts are trained to articulate their reasoning with precision, ensuring that every forecast is backed by a logical and coherent narrative. This diction brings clarity and accountability to our predictive process.",
              },
              {
                title: "Predictive analytics and measurable reliability",
                icon: "gauge",
                text: "Our framework is built on data. We utilise advanced predictive analytics to model future business performance, but we do not rely on black-box algorithms. Every model is transparent and its inputs are understood. We constantly track the performance of our forecasts because we believe that what is measurable is reliable. This feedback loop allows us to continuously refine our methods.",
              },
              {
                title: "Looking beyond the obvious: Earth Analytics",
                icon: "satellite",
                text: "A key part of our edge comes from unconventional data sources. Our Earth Analytics team uses geospatial data, satellite imagery, and other alternative datasets to gain real-time insights into economic activity. From tracking shipping traffic to monitoring agricultural yields, this approach gives us a tangible, ground-truth perspective that financial statements alone cannot provide.",
              },
              {
                title: "Integrated with the terminal",
                icon: "monitor",
                text: "Proprietary insights from qGR, including alternative data streams, are piped directly into [C&S Terminal](/platforms/terminal), providing a unique analytical overlay for our investment teams and clients.",
              },
            ],
          },
        ],
      },
      {
        title: "From question to conviction",
        blocks: [
          {
            steps: [
              "State the thesis in plain words, with what would prove it wrong.",
              "Model the business transparently, with every input sourced.",
              "Test the model against ground truth from Earth Analytics and other alternative data.",
              "Publish the forecast, then track it against what happens.",
            ],
          },
        ],
      },
      {
        title: "Research we publish",
        blocks: [
          {
            links: [
              { href: "/insights/economic-research", title: "Economic Research", text: "Macroeconomic trends and global outlooks." },
              { href: "/insights/product-analysis", title: "Product Analysis", text: "Deep dives into specific asset classes." },
              { href: "/insights/market-commentary", title: "Market Commentary", text: "Timely analysis of market-moving events." },
              { href: "/publications", title: "The C&S Press", text: "The Quarterly Review, The Global Ledger and The Chetty Compendium." },
            ],
          },
        ],
      },
    ],
    related: ["/research", "/about/investment-philosophy", "/about/technology", "/insights"],
  },

  "/about/technology": {
    heading: "Our Technology",
    lead: "At Chetty & Son, technology is not an afterthought; it is the central nervous system of our operations. Our proprietary trading and risk management platform, known internally as The Brain, is the result of decades of continuous, in-house refinement. It is the engine that translates our investment philosophy into disciplined, real-world execution and provides us with a durable competitive edge.",
    sections: [
      {
        title: "Core features of the terminal",
        blocks: [
          {
            points: [
              { title: "Quantum Latency Execution Engine", icon: "zap", text: "Engineered for best-price execution, our system utilises cutting-edge network protocols and co-located servers to minimise order latency across all global exchanges." },
              { title: "Dynamic Risk Oversight Matrix", icon: "shield", text: "Our real-time risk management module stress-tests the entire portfolio against thousands of custom scenarios, providing an unparalleled view of potential exposures." },
              { title: "qGR Integrated Analytics", icon: "cpu", text: "Proprietary insights from our [Global Research](/about/global-research) division (qGR), including alternative data streams, are piped directly into the terminal, providing a unique analytical overlay." },
              { title: "Blockchain-Secured Settlement Ledger", icon: "lock", text: "Every transaction is recorded on a private, immutable ledger, ensuring security, transparency, and auditability in trade settlement. See [C&S Ledger](/platforms/ledger)." },
              { title: "Bespoke Algorithmic Framework", icon: "code", text: "A secure, sandboxed environment allows our analysts to build, backtest, and deploy custom trading algorithms based on our core investment principles." },
              { title: "Global Multi-Asset Connectivity", icon: "globe", text: "Seamless access to equities, derivatives, commodities, and digital assets across all our global [partner exchanges](/about/partner-exchanges) from a single, unified interface." },
            ],
          },
        ],
      },
      {
        title: "Our architectural philosophy",
        blocks: [
          "A simplified view of our data and execution architecture, designed for stability and speed:",
          {
            table: {
              head: ["Layer", "What it does"],
              rows: [
                ["Market data feeds", "Prices, depth and reference data from every exchange we reach, normalised into one stream."],
                ["qGR analytics", "Research, models and alternative data from Global Research."],
                ["The Brain", "Portfolio, risk and decision engine at the centre, where data and analytics meet policy and limits."],
                ["Execution engine", "Routes orders for best execution and confirms every fill."],
                ["Global exchanges", "The venues where orders are executed and settled."],
              ],
            },
          },
        ],
      },
      {
        title: "A tool for stewardship, not speculation",
        blocks: [
          "While our technology is fast, its purpose is not high-frequency trading. It is a tool built to enhance our long-standing philosophy of disciplined, patient capital allocation. It provides us with the clarity to see through market noise, the speed to act on high-conviction ideas, and the security to protect our clients' capital with unwavering diligence.",
        ],
      },
    ],
    related: ["/platforms/terminal", "/platforms", "/about/global-research", "/platforms/ledger"],
  },

  "/about/global-offices": {
    lead: "Our global presence enables us to serve clients, identify investment opportunities, and engage with markets worldwide. Below are the details of each of our offices, with the time there now.",
    sections: [
      { title: "Office directory", blocks: [{ widget: "office-directory" }] },
      {
        title: "Regional offices",
        blocks: [
          {
            links: [
              { href: "/about/international/asia-pacific", title: "Asia-Pacific", text: "Mumbai, Bengaluru, Delhi, Singapore and Sydney." },
              { href: "/about/international/emea", title: "Europe, Middle East & Africa", text: "London and Dubai." },
              { href: "/about/international/latin-america", title: "Latin America", text: "Coordinated through our partner exchanges." },
            ],
          },
        ],
      },
      {
        title: "Write to an office",
        blocks: [
          {
            contacts: [
              { title: "Corporate office", text: "New York, and correspondence for the firm as a whole.", box: "corporate" },
              { title: "Asia-Pacific", text: "Mumbai, Bengaluru and Delhi.", box: "apac" },
              { title: "South-East Asia", text: "Singapore.", box: "sea" },
              { title: "Australia", text: "Sydney.", box: "australia" },
              { title: "Europe", text: "London.", box: "emea" },
              { title: "Middle East & Africa", text: "Dubai.", box: "mea" },
            ],
          },
        ],
      },
    ],
    related: ["/about/presence", "/about/partner-exchanges", "/contact"],
  },

  "/about/partner-exchanges": {
    lead: "We maintain strong relationships with leading exchanges around the globe to enhance market access and liquidity for our clients. Our partnerships are built on a shared commitment to market integrity and innovation.",
    sections: [
      {
        title: "Our partner exchanges",
        blocks: [
          {
            table: {
              head: ["Exchange", "Country"],
              rows: [
                ["B3 (Brasil, Bolsa, Balcão), successor to the Bolsa de Mercadorias & Futuros (BM&F)", "Brazil"],
                ["Gulf Mercantile Exchange (GME), named the Dubai Mercantile Exchange (DME) until September 2024", "United Arab Emirates"],
                ["Korea Exchange (KRX)", "South Korea"],
                ["Singapore Exchange (SGX)", "Singapore"],
                ["Tokyo Commodity Exchange (TOCOM), part of Japan Exchange Group since 2019", "Japan"],
              ],
            },
          },
        ],
      },
      {
        title: "Markets we reach",
        blocks: [
          "Through our partner exchanges and our own memberships, clients reach the world's benchmark futures and options markets. See [Markets](/markets) for exchange profiles of CME, CBOT, NYMEX and COMEX.",
          { pages: ["/markets/cme", "/markets/cbot", "/markets/nymex", "/markets/comex"] },
        ],
      },
      {
        title: "Exchange partnerships and membership",
        blocks: [
          {
            contacts: [
              { title: "Exchange partnerships", text: "For inquiries about exchange integration.", box: "partnerships" },
              { title: "Memberships", text: "For exchange membership inquiries.", box: "memberships" },
            ],
          },
        ],
      },
    ],
    related: ["/markets", "/about/global-offices", "/reference"],
    contact: { team: "Exchange partnerships", box: "partnerships" },
  },

  "/about/international/latin-america": {
    heading: "Latin America",
    lead: "Our strategic focus in Latin America is on providing robust market access, fostering local partnerships, and delivering risk management solutions tailored to the unique economic landscape of the region. We are committed to supporting the growth and development of these dynamic markets.",
    sections: [
      {
        title: "Key offices in the region",
        blocks: [
          "Operations in this region are coordinated through our partner exchanges.",
          { table: { head: ["Partner exchange", "Country"], rows: [["B3 (Brasil, Bolsa, Balcão)", "Brazil"]] } },
        ],
      },
      { title: "Contact", blocks: [{ contacts: [{ title: "Exchange partnerships", text: "Market access in Latin America.", box: "partnerships" }, { title: "Corporate office", text: "New York, which covers the Americas.", box: "corporate" }] }] },
    ],
    related: ["/about/international/emea", "/about/international/asia-pacific", "/about/partner-exchanges"],
    contact: { team: "Exchange partnerships", box: "partnerships" },
  },

  "/about/international/emea": {
    heading: "Europe, Middle East & Africa",
    lead: "Our strategic focus in Europe, the Middle East, and Africa is on providing robust market access, fostering local partnerships, and delivering risk management solutions tailored to the unique economic landscape of the region. We are committed to supporting the growth and development of these dynamic markets.",
    sections: [
      {
        title: "Key offices in the region",
        blocks: [
          {
            contacts: [
              { title: "London, United Kingdom", text: "The Shard, 32 London Bridge Street, London SE1 9SG.", box: "emea" },
              { title: "Dubai, UAE", text: "Burj Khalifa, 1 Sheikh Mohammed bin Rashid Boulevard, Dubai.", box: "mea" },
            ],
          },
        ],
      },
      {
        title: "What we do in the region",
        blocks: [{ list: ["Connection to European investors and cross-border transactions, from London.", "Connection to Gulf investors and the Indian community in the region, from Dubai.", "Market access through the Gulf Mercantile Exchange (formerly the Dubai Mercantile Exchange) and our other [partner exchanges](/about/partner-exchanges)."] }],
      },
    ],
    related: ["/about/international/asia-pacific", "/about/international/latin-america", "/about/global-offices"],
    contact: { team: "Europe, Middle East & Africa", box: "emea" },
  },

  "/about/international/asia-pacific": {
    heading: "Asia-Pacific",
    lead: "Our strategic focus in the Asia-Pacific is on providing robust market access, fostering local partnerships, and delivering risk management solutions tailored to the unique economic landscape of the region. We are committed to supporting the growth and development of these dynamic markets.",
    sections: [
      {
        title: "Key offices in the region",
        blocks: [
          {
            contacts: [
              { title: "Mumbai, India (headquarters)", text: "Jio World Centre, Bandra Kurla Complex, Mumbai 400051.", box: "apac" },
              { title: "Singapore", text: "Marina Bay Financial Centre, 8 Marina Boulevard, Singapore 018981.", box: "sea" },
              { title: "Sydney, Australia", text: "International Towers, Tower 2, 200 Barangaroo Avenue, Sydney NSW 2000.", box: "australia" },
              { title: "Bengaluru and Delhi, India", text: "Regional hubs covering South and North India.", box: "apac" },
            ],
          },
        ],
      },
      {
        title: "Partner exchanges in the region",
        blocks: [{ table: { head: ["Exchange", "Country"], rows: [["Singapore Exchange (SGX)", "Singapore"], ["Korea Exchange (KRX)", "South Korea"], ["Tokyo Commodity Exchange (TOCOM)", "Japan"]] } }],
      },
    ],
    related: ["/about/international/emea", "/about/international/latin-america", "/about/global-offices"],
    contact: { team: "Asia-Pacific", box: "apac" },
  },

  "/about/media-room": {
    heading: "Media Room",
    lead: "Welcome to the Chetty & Son Media Room. This section contains official news releases, media contact information, and other resources for journalists and the press.",
    sections: [
      {
        title: "Press releases",
        blocks: [
          {
            docs: [
              { title: "Chetty & Son Announces Second Quarter 2024 Earnings", meta: "1 August 2024" },
              { title: "Chetty & Son Announces First Quarter 2024 Earnings", meta: "5 May 2024" },
              { title: "Notice of 2024 Annual General Meeting", meta: "15 March 2024" },
              { title: "Chetty & Son Releases 2023 Annual Report", meta: "28 February 2024" },
              { title: "Acquisition of a Significant Stake in Durable Goods Corp.", meta: "10 December 2023" },
              { title: "Chetty & Son Announces Second Quarter 2023 Earnings", meta: "2 August 2023" },
            ],
          },
        ],
      },
      {
        title: "Media inquiries",
        blocks: [{ contacts: [{ title: "Corporate Communications", text: "Journalists and press requests, including interviews with the firm's leadership.", box: "media" }] }],
      },
      {
        title: "Resources",
        blocks: [{ docs: [{ title: "Press kit", meta: "Firm overview, emblem and approved photographs" }, { title: "Executive biographies", meta: "See also [Our People](/about/our-people)" }] }],
      },
    ],
    related: ["/newsroom", "/about/our-people", "/investor-relations"],
  },

  "/about/sustainability": {
    heading: "Sustainability",
    lead: "At Chetty & Son, our long-term perspective naturally aligns with sustainable business practices. We believe that responsible stewardship of environmental, social, and governance (ESG) factors is essential for creating durable value for our stakeholders and the communities in which our operating companies do business.",
    sections: [
      {
        title: "Our approach",
        blocks: [
          "Our decentralised model empowers the management of our subsidiaries to identify and manage the ESG risks and opportunities most relevant to their specific industries. We provide oversight and resources to support these efforts.",
          {
            points: [
              { title: "Environment", icon: "leaf", text: "Climate stewardship across our operating companies and the real assets we own, from vineyards and farmland to infrastructure." },
              { title: "Society", icon: "users", text: "Fair treatment of employees, suppliers and communities, including our [debt resolution initiative](/about/corporate-citizenship)." },
              { title: "Governance", icon: "scale", text: "Accountability from the family office to every investment decision. See [Ownership & Governance](/about/governance)." },
              { title: "Sustainable finance", icon: "sprout", text: "Green bonds and transition finance through our [Debt Capital Markets](/investment-banking/debt-capital-markets) team." },
            ],
          },
        ],
      },
      { title: "Reports and policies", blocks: [{ docs: [{ title: "Annual Sustainability Report" }, { title: "Climate Stewardship Policy" }, { title: "Diversity and Inclusion Statement" }, { title: "Modern Slavery Act Transparency Statement", meta: "See [Modern Slavery Act](/legal/modern-slavery)" }] }] },
    ],
    related: ["/about/corporate-citizenship", "/insights/esg", "/legal/modern-slavery"],
  },

  // ---------------------------------------------------------------- Wealth

  "/wealth-management/private-banking": {
    lead: "For a select group of clients, we have redefined the banking experience. Our Private Banking suite is built on a foundation of absolute simplicity, unparalleled service, and a complete absence of fine print. It is a direct, transparent partnership designed for individuals who value clarity and time above all else.",
    sections: [
      {
        title: "Foundational services",
        blocks: [
          {
            points: [
              { title: "Dedicated accounts", icon: "server", text: "Segregated savings and fixed deposit accounts with preferential rates, managed by your private banker." },
              { title: "Vault and locker services", icon: "vault", text: "Secure, private access to our high-security vault and locker facilities for your most valuable assets." },
              { title: "Effortless global transactions", icon: "globe", text: "Seamless domestic and international fund transfers with no hidden fees, executed with priority processing." },
              { title: "Loans against securities", icon: "hand-coins", text: "Liquidity against listed shares, bonds and fund units without selling them." },
              { title: "Property finance", icon: "building", text: "Loans for homes and commercial property, in India and abroad." },
              { title: "Promoter financing", icon: "handshake", text: "Structured lending to promoters against holdings in their own companies, within regulatory limits." },
            ],
          },
        ],
      },
      {
        title: "A comprehensive wealth partnership",
        blocks: [
          {
            points: [
              { title: "The C&S Principal Growth Deposit", icon: "trending-up", text: "A fixed deposit with a 10% annual base rate. Any upside generated by the firm on the principal is shared, with 80% of the excess returns credited to you." },
              { title: "Bespoke liquidity and lending", icon: "link", text: "Sophisticated lending solutions structured against your complete asset portfolio, including fine art, private equity holdings, and real estate, providing liquidity without forcing a sale." },
              { title: "The C&S Direct Investment Desk", icon: "target", text: "Exclusive access to co-invest alongside the firm in proprietary private equity deals, venture capital rounds, and pre-IPO placements, curated by our investment committee." },
              { title: "Legacy and Philanthropy Council", icon: "heart", text: "A strategic advisory service that complements your formal [trust and estate plan](/wealth-management/family-trust). We help your family define its core mission, structure philanthropic endeavours for maximum impact, and establish a framework for a lasting, value-driven legacy." },
              { title: "The Digital Vault and consolidated reporting", icon: "layout", text: "A secure, unified dashboard providing a holistic view of your entire net worth, consolidating all assets, public and private, managed by us or held elsewhere, into a single, elegant interface." },
              { title: "Global banking", icon: "plane", text: "Remittances and investments abroad within the Liberalised Remittance Scheme, and banking for non-resident Indians." },
            ],
          },
        ],
      },
      {
        title: "The Pinnacle Card Collection",
        blocks: [
          "We believe in simplicity. We offer three cards, each crafted from a single block of military-grade white titanium. Laser-etched and sand-blasted for a subtle, enduring finish, these cards are a physical testament to our commitment to quality and substance.",
          {
            table: {
              head: ["Card", "What it is for"],
              rows: [
                ["Pinnacle Credit", "Uncapped spending power for your global lifestyle."],
                ["Pinnacle Debit", "Direct, secure access to your primary accounts."],
                ["Pinnacle Forex", "The definitive multi-currency travel card."],
              ],
            },
          },
        ],
      },
      {
        title: "Benefits, stated clearly",
        blocks: [
          {
            table: {
              head: ["Benefit", "Terms"],
              rows: [
                ["2x Points Guarantee", "Earn two reward points for every single currency unit spent, on any transaction, worldwide."],
                ["40% Hotel Privilege", "A flat 40% discount on stays at all IHG, Marriott, and partner group hotels and resorts globally."],
                ["40% Fuel Rebate", "A direct 40% rebate on every litre of fuel purchased, at any station, worldwide."],
                ["Unlimited Lounge Access", "Unrestricted access to any airport lounge in the world for you and a guest."],
                ["40% Education Contribution", "A 40% discount applied to all annual school, university, and education-related fees."],
                ["Elite Club Access", "Complimentary, unlimited access to premier golf courses and private clubs across the globe."],
                ["Pinnacle Concierge", "Direct access to the same [VVIP global concierge service](/wealth-management/concierge) enjoyed by our firm's partners."],
                ["Zero Forex Markup", "All international transactions are processed at the exact interbank exchange rate, with a 0% markup fee."],
              ],
            },
          },
        ],
      },
      {
        title: "The art of the transaction: the C&S Chequebook",
        blocks: [
          "Our commitment to tangible quality extends to every instrument. Your 100-leaf chequebook is hard-bound with the finest leather from family-bred cattle on the hills of northern Scotland. The 250 GSM, off-white paper is clear-cut and embedded with security features as complex as those maintained by the Swiss National Bank, ensuring each transaction is as secure as it is significant.",
        ],
      },
      {
        title: "An uncompromising stance on security",
        blocks: [
          {
            points: [
              { title: "Quantum-encrypted security", icon: "lock", text: "Our cards and cheques are secured with a proprietary, quantum-resistant blockchain ledger, making forgery and unauthorised use a matter of theoretical impossibility." },
              { title: "Zero-downtime guarantee", icon: "shield", text: "Our private financial network operates with complete redundancy, guaranteeing zero downtime, zero transaction rejections, and zero bounced cheques." },
              { title: "Proactive threat neutralisation", icon: "alert-triangle", text: "Monitoring detects and neutralises potential threats before they materialise, providing peace of mind for every transaction you make." },
              { title: "Absolute transaction integrity", icon: "check-circle", text: "Every transaction is final, verified, and immutable. Our system eliminates the possibility of chargebacks or reversals, ensuring complete certainty for all parties." },
            ],
          },
        ],
      },
      {
        title: "Plan a loan",
        blocks: ["Estimate the monthly instalment on a loan against securities or property.", { widget: "loan-calculator" }],
      },
      {
        title: "Our guiding principle: absolute clarity",
        blocks: [{ quote: "There is no fine print. There are no asterisks. There are only the promises we state and the service we deliver. We believe this clarity saves time and builds trust, the only two currencies that truly matter." }],
      },
      {
        title: "By invitation only",
        blocks: [
          "This service is extended by private invitation to existing Ultra High Net Worth clients of the firm. It is a partnership built on a pre-existing foundation of trust and mutual respect.",
          "For inquiries, your dedicated relationship manager can facilitate a direct introduction to our Head of Private Banking.",
        ],
      },
    ],
    related: ["/wealth-management", "/wealth-management/concierge", "/wealth-management/family-trust", "/wealth-management/family-office"],
  },

  "/wealth-management/concierge": {
    heading: "Concierge Services",
    lead: "For our VVIP clients, our commitment extends beyond financial stewardship into every aspect of their lives. We provide a dedicated, 24/7/365 global concierge service designed to manage everything from bespoke travel to dedicated long-term personnel and advanced security solutions. Your time is your most valuable asset; we provide the infrastructure to secure and enhance it.",
    sections: [
      {
        title: "Our promise: proactive, personalised, private",
        blocks: [
          "Our concierge team operates as a personal extension of your own office, anticipating your needs and executing requests with precision. We leverage our extensive global network to unlock unparalleled access to services and experiences, ensuring every detail is handled to the highest standard. All communications and arrangements are conducted with the utmost confidentiality.",
          { stats: [["24/7/365", "Hours of service"], ["8", "Cities in our network"], ["1", "Point of contact"]] },
        ],
      },
      {
        title: "A suite of bespoke services",
        blocks: [
          {
            points: [
              { title: "Private aviation", icon: "plane", text: "Seamless chartering and management of private jets, including ground transportation, in-flight catering, and expedited customs clearance." },
              { title: "Yacht and private charters", icon: "anchor", text: "Discreet chartering of luxury yachts and other private vehicles, complete with professional crew and tailored itineraries." },
              { title: "Exclusive accommodations", icon: "bed", text: "Preferred access and booking at the world's finest hotels, private residences, and exclusive resorts, with personalised arrangements." },
              { title: "Curated cuisine and events", icon: "utensils", text: "Securing reservations at Michelin-starred restaurants, organising private dining experiences, and arranging access to exclusive cultural and sporting events." },
              { title: "Personal logistics", icon: "briefcase", text: "Effortless handling of personal logistics, including secure luggage transportation, relocation services, and sourcing of rare and valuable items." },
              { title: "Global spa and resort access", icon: "sun", text: "Partnerships with world-renowned wellness retreats, spas, and private resorts, ensuring a restorative and bespoke experience." },
            ],
          },
        ],
      },
      {
        title: "Dedicated personnel and advanced solutions",
        blocks: [
          {
            points: [
              { title: "Estate and household staffing", icon: "users", text: "Provision of rigorously trained and vetted long-term staff, including professional butlers, estate managers, and private chefs, ensuring seamless household management." },
              { title: "Aviation and maritime crew", icon: "navigation", text: "Sourcing and management of highly experienced private jet pilots and yacht captains for long-term contractual assignments, adhering to the highest standards of safety and professionalism." },
              { title: "Z+ global security detail", icon: "shield", text: "Deployment of elite, former special forces personnel for comprehensive personal protection, asset security, and secure convoy services, anywhere in the world." },
              { title: "Fine art and valuables management", icon: "palette", text: "Discreet and secure logistics, climate-controlled storage, and expert curation for collections of fine art, jewellery, and other high-value physical assets." },
              { title: "Bespoke medical and wellness retinue", icon: "stethoscope", text: "Arrangement of on-call private physicians, wellness experts, and dedicated medical support teams for travel, residence, and events, ensuring peace of mind." },
              { title: "Pinnacle cardholders", icon: "credit-card", text: "Holders of the [Pinnacle Card Collection](/wealth-management/private-banking) reach the same concierge directly." },
            ],
          },
        ],
      },
      {
        title: "How a request is handled",
        blocks: [
          {
            steps: [
              "You make a request to your concierge by email or through your relationship manager, at any hour.",
              "Your concierge confirms what is needed, the budget and any preferences on file.",
              "We arrange it through our network and confirm every detail in writing.",
              "We stay on call until the request is complete, and record what you liked for next time.",
            ],
          },
        ],
      },
      {
        title: "Your personal point of contact",
        blocks: [
          "This service is available exclusively to our VVIP clients. To activate your personal concierge services or to make a request, please contact our dedicated team directly. We are at your service, day or night.",
          { contacts: [{ title: "Concierge Services", text: "24/7 for our VVIP clients.", box: "concierge" }] },
        ],
      },
    ],
    related: ["/wealth-management/private-banking", "/wealth-management/family-office", "/wealth-management/family-trust"],
  },

  "/wealth-management/family-trust": {
    heading: "Family Trust & Estate",
    lead: "Preserving wealth across generations is a complex legal and administrative undertaking. Our Family Trust & Estate team provides the foundational architecture for your legacy, focusing on the meticulous creation of trusts, fiduciary administration, and the structural execution of your financial and philanthropic goals.",
    sections: [
      {
        title: "Our philosophy: a partnership for generations",
        blocks: [
          "We view our role not as mere advisors, but as long-term partners to your family. Our approach is founded on the same principles that have guided Chetty & Son for over fifty years: prudence, a multi-generational time horizon, and an unwavering commitment to our clients' best interests. We take the time to understand your family's story, values, and vision for the future, ensuring that your legacy is not only preserved but flourishes.",
        ],
      },
      {
        title: "Our fiduciary and administrative services",
        blocks: [
          {
            points: [
              { title: "Trust creation and fiduciary administration", icon: "shield", text: "Expert creation of bespoke trust structures and comprehensive administration, ensuring adherence to your wishes, regulatory compliance, and prudent management of assets." },
              { title: "Estate settlement and tax strategy", icon: "file-text", text: "Meticulous and compassionate execution of estate plans, handling complex asset valuation, distribution, and sophisticated tax strategies with precision and care." },
              { title: "Charitable trust and foundation structuring", icon: "archive", text: "Building the legal and administrative framework for your philanthropic vision, including the establishment and management of private foundations and charitable trusts." },
              { title: "Family governance and succession planning", icon: "users", text: "Facilitating the creation of family constitutions and governance structures to educate the next generation and ensure smooth, multi-generational succession." },
            ],
          },
        ],
      },
      {
        title: "How an engagement runs",
        blocks: [
          {
            steps: [
              "A confidential first conversation with a senior partner about your family, its assets and its wishes.",
              "A written plan: the structures proposed, who will act as trustee, and how assets will be held and passed on.",
              "Drafting and execution of the trust deeds, wills and governance documents with your legal advisers.",
              "Ongoing fiduciary administration, with reporting to the family and a review whenever circumstances change.",
            ],
          },
        ],
      },
      {
        title: "Confidentiality and discretion",
        blocks: [
          "We understand the deeply personal nature of this work. Our team operates with the utmost confidentiality and discretion, providing a private, secure environment for your family to plan for its future. All inquiries and engagements are handled directly by our senior partners.",
          { contacts: [{ title: "Family Trust & Estate", text: "To begin a confidential conversation.", box: "legacy" }] },
        ],
      },
    ],
    related: ["/wealth-management/family-office", "/wealth-management/private-banking", "/insights/wealth-and-family"],
  },

  "/private-markets/venture-capital": {
    heading: "Chetty & Son Ventures: Seeding the Future",
    lead: "We partner with visionary founders at the earliest stages to build generational companies that will redefine industries. Our venture arm is more than a source of capital; we are a dedicated partner providing the deep operational expertise, strategic mentorship, and global network necessary to turn groundbreaking ideas into market-defining enterprises.",
    sections: [
      {
        title: "Our investment thesis: the deep tech frontier",
        blocks: [
          "We invest in foundational technologies that have the power to create entirely new markets or fundamentally reshape existing ones. Our focus is on the hard problems: the technological breakthroughs that require patience, long-term vision, and profound technical expertise. We are actively investing in startups across sectors such as:",
          {
            list: [
              "Artificial intelligence and machine learning",
              "Quantum computing and advanced photonics",
              "Synthetic biology and biotechnology",
              "Next-generation robotics and automation",
              "Advanced materials and sustainable manufacturing",
            ],
          },
        ],
      },
      {
        title: "Our approach: more than a cheque",
        blocks: [
          {
            points: [
              { title: "Patient capital", icon: "hourglass", text: "We provide early-stage capital (Seed and Series A) with a long-term perspective, allowing founders the runway to solve complex technical challenges." },
              { title: "Strategic mentorship", icon: "compass", text: "Our portfolio companies gain direct access to the Chetty & Son leadership and our network of industry veterans for guidance on strategy, growth, and execution." },
              { title: "Incubation and acceleration", icon: "box", text: "We offer more than just advice. We provide our startups with the resources, infrastructure, and operational framework to accelerate their path to market." },
              { title: "Global network access", icon: "globe", text: "Leveraging our firm's global presence, we connect our founders with potential customers, strategic partners, and downstream investors across the world." },
            ],
          },
        ],
      },
      {
        title: "Our portfolio",
        blocks: [
          { table: { head: ["Company", "Field"], rows: [["QuantumLeap AI", "Artificial intelligence"], ["BioSynth Dynamics", "Synthetic biology"], ["Aether Robotics", "Robotics and automation"], ["Nexus Materials", "Advanced materials"]] } },
          { note: "A selection of our current investments. More to be announced soon." },
        ],
      },
      {
        title: "For founders: are you building the future?",
        blocks: [
          "If you are a founder working on a transformative idea in the deep tech space, we want to hear from you. We are looking for relentless, mission-driven teams with the ambition to build enduring companies.",
          {
            faq: [
              { q: "What stages do you invest in?", a: "Seed and Series A, with capacity to follow on in later rounds." },
              { q: "What should a first email include?", a: "Your pitch deck, the problem you solve, what is technically hard about it, and who is on the team." },
              { q: "Do you invest outside India?", a: "Yes. Our global network reaches founders and markets through each of our [offices](/about/global-offices)." },
            ],
          },
          { contacts: [{ title: "Chetty & Son Ventures", text: "Pitch decks and introductions.", box: "ventures" }] },
        ],
      },
    ],
    related: ["/private-markets", "/private-markets/private-equity", "/investments/equity-investments"],
  },

  // ---------------------------------------------------------------- Investments

  "/investments": {
    heading: "Investments",
    lead: "Chetty & Son invests the firm's own capital alongside its clients': in the operating companies it owns, through its equity investments division, in its mutual funds and through its venture arm.",
    sections: [
      { title: "Our investments", blocks: [{ pages: ["/investments/operating-companies", "/investments/equity-investments", "/investments/mutual-funds", "/private-markets/venture-capital"] }] },
      { title: "How we invest", blocks: ["Every investment follows the same [investment philosophy](/about/investment-philosophy): durable businesses, honest and competent management, sensible prices and a long holding period."] },
    ],
    related: ["/about/investment-philosophy", "/investor-relations", "/asset-management"],
  },

  "/investments/equity-investments": {
    heading: "Equity Investments",
    lead: "This is the heart of the firm: our active trading and investment division. It is the engine that pumps capital, driven by our proprietary research and disciplined philosophy. Our team operates across a diverse spectrum of asset classes, empowered by our technology to identify and act on opportunities globally.",
    sections: [
      {
        title: "Pioneering a new asset class: Physical Entity Tokens (PETs)",
        blocks: [
          "In our pursuit of innovation, Chetty & Son has pioneered a proprietary new asset class: Physical Entity Tokens (PETs). A PET is a digital token that represents direct, fractional ownership of a high-value, real-world physical entity. This instrument unlocks the monetary value of previously illiquid assets, creating entirely new markets for our clients.",
          "Investors can go long, short, or hold positions on iconic assets such as a landmark skyscraper, a championship sports stadium, or a portfolio of historical artefacts. PETs represent the future of asset tokenisation, and they are exclusively available through Chetty & Son. Settlement runs on [C&S Ledger](/platforms/ledger).",
        ],
      },
      {
        title: "Our multi-asset universe",
        blocks: [
          {
            points: [
              { title: "Equities", icon: "bar-chart", text: "Direct ownership stakes in publicly traded companies, selected based on our rigorous, value-oriented research." },
              { title: "Derivatives", icon: "layers", text: "Sophisticated use of options, futures, and bespoke contracts for managing risk and expressing high-conviction market views." },
              { title: "Precious metals", icon: "gem", text: "Strategic positions in physical gold and silver, serving as traditional safe-haven assets and a hedge against inflation." },
              { title: "Pooled funds", icon: "pie-chart", text: "Exchange-traded funds and [mutual funds](/investments/mutual-funds) for tactical, diversified exposure to broad market indices and specific sectors." },
              { title: "Fixed income", icon: "landmark", text: "Investments in government bonds and the debt of Public Sector Undertakings (PSUs) for stable returns and capital preservation." },
              { title: "Forex", icon: "dollar-sign", text: "Operating 24/7, our forex desk executes large-scale currency transactions, managing exposure for our global operations and capitalising on macroeconomic shifts." },
              { title: "Private equity", icon: "handshake", text: "Direct, long-term investments in high-potential private companies. We act as strategic partners, not just financiers, to build enduring value." },
              { title: "Venture capital", icon: "sunrise", text: "Seeding the future. We provide early-stage funding to disruptive startups and visionary founders. See [Chetty & Son Ventures](/private-markets/venture-capital)." },
              { title: "Digital assets and cryptocurrencies", icon: "cpu", text: "Active trading of major cryptocurrencies like Bitcoin and Ethereum, complemented by strategic investments in institutional-grade mining operations." },
              { title: "Non-fungible tokens (NFTs)", icon: "palette", text: "Strategic investments in high-value NFTs, focusing on digital art, collectibles, and tokenised real-world assets, combining cultural trend analysis with rigorous valuation." },
              { title: "Tokenised assets and special coins", icon: "key", text: "Beyond our proprietary PETs, we invest in and develop specialised tokens representing unique assets, from carbon credits to intellectual property rights." },
              { title: "Prediction markets and event contracts", icon: "target", text: "Quantitative models applied to global prediction markets, capitalising on event-driven outcomes in finance, politics, and technology." },
            ],
          },
        ],
      },
    ],
    related: ["/investments/operating-companies", "/investments/mutual-funds", "/about/technology", "/global-markets"],
    contact: { team: "Investor relations", box: "ir" },
  },

  // ---------------------------------------------------------------- Investor relations

  "/investor-relations": {
    lead: "Welcome to the Investor Relations centre. This section provides access to key financial information, shareholder documents, and resources to help you stay informed. Use the links below to navigate to the information you need.",
    sections: [
      {
        title: "Investor information",
        blocks: [
          {
            pages: [
              "/investor-relations/reports",
              "/about/letters",
              "/investor-relations/sec-filings",
              "/investor-relations/annual-meeting",
              "/investor-relations/common-stock",
              "/investor-relations/nav-and-dividends",
            ],
          },
        ],
      },
      { title: "More for investors", blocks: [{ links: [{ href: "/investor-relations/news", title: "News releases", text: "Official news releases from Chetty & Son." }, { href: "/investor-relations/downloads", title: "Downloads", text: "Forms and scheme documents for investors and distributors." }, { href: "/subscribe", title: "Subscription Center", text: "Receive news, reports and investor alerts by email." }, { href: "/about/governance", title: "Governance", text: "Board charters and the Code of Business Conduct and Ethics." }] }] },
      {
        title: "Frequently asked questions",
        blocks: [
          {
            faq: [
              { q: "Where can I read the Chairman's letters?", a: "Every letter is listed on [Letters to Shareholders](/about/letters)." },
              { q: "How do I change the address on my shareholding?", a: "Write to the transfer agent named on [Common Stock Information](/investor-relations/common-stock), or to Investor Relations." },
              { q: "Where are fund NAVs and dividends published?", a: "See [NAV & Dividends](/investor-relations/nav-and-dividends) and each fund's fact sheet under [Mutual Funds](/investments/mutual-funds)." },
              { q: "How do I receive results announcements?", a: "Sign up at the [Subscription Center](/subscribe) and choose Firm announcements." },
            ],
          },
        ],
      },
      { title: "Investor relations contact", blocks: [{ contacts: [{ title: "Investor Relations", text: "For shareholders and investment analysts.", box: "ir" }] }] },
    ],
    related: ["/about/letters", "/investments", "/about/governance"],
  },

  "/investor-relations/reports": {
    heading: "Annual & Interim Reports",
    lead: "You can view the Annual and Interim reports of Chetty & Son below. These reports are provided for informational purposes only.",
    sections: [
      {
        title: "Reports by year",
        blocks: [{ docs: [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014, 2013, 2012].flatMap((y) => [{ title: `${y} Annual Report` }, { title: `${y} Interim Report` }]) }],
      },
    ],
    related: ["/about/letters", "/investor-relations/sec-filings", "/investor-relations/annual-meeting"],
  },

  "/investor-relations/sec-filings": {
    heading: "SEC Filings",
    lead: "Chetty & Son's filings with the U.S. Securities and Exchange Commission (SEC) are listed here. These documents provide detailed financial and operational information about the company. Filings are published on the SEC's EDGAR database.",
    sections: [
      {
        title: "Filings by type",
        blocks: [
          {
            docs: [
              { title: "Annual Reports (Form 10-K)" },
              { title: "Quarterly Reports (Form 10-Q)" },
              { title: "Current Reports (Form 8-K)" },
              { title: "Proxy Statements (Form DEF 14A)" },
              { title: "Ownership Reports (Forms 3, 4, 5)" },
            ],
          },
          "Search every filer's documents on [SEC EDGAR](https://www.sec.gov/edgar/search/).",
        ],
      },
    ],
    related: ["/investor-relations/reports", "/investor-relations", "/legal/regulatory-disclosures"],
  },

  "/investor-relations/annual-meeting": {
    heading: "Annual Meeting Information",
    lead: "The Chetty & Son Annual General Meeting is held each year to provide stakeholders with an opportunity to hear from management, ask questions, and vote on corporate matters.",
    sections: [
      {
        title: "2025 Annual General Meeting",
        blocks: ["The 2025 meeting took place on Saturday, 3 May 2025, at 9:00 AM Central Time. Details of the next meeting will be provided in the Annual Report and Proxy Statement."],
      },
      { title: "Meeting materials", blocks: [{ docs: [{ title: "2024 Proxy Statement" }, { title: "2023 Annual Report" }, { title: "Visitor's Guide and Credentials Request" }] }] },
      {
        title: "Attending and voting",
        blocks: [
          {
            faq: [
              { q: "Who may attend?", a: "Shareholders of record on the record date and their appointed proxies, with credentials requested in advance." },
              { q: "Can I vote without attending?", a: "Yes, by proxy, as set out in the Proxy Statement." },
              { q: "How do I submit a question?", a: "Write to Investor Relations before the meeting." },
            ],
          },
        ],
      },
    ],
    related: ["/investor-relations/reports", "/about/letters", "/investor-relations/common-stock"],
  },

  "/investor-relations/common-stock": {
    heading: "Common Stock Information",
    lead: "Information regarding Chetty & Son's common stock. Our company has two classes of common stock designated Class A and Class B.",
    sections: [
      { title: "Stock information", blocks: [{ table: { head: ["Class", "Ticker"], rows: [["Class A Common Stock", "CTY.A"], ["Class B Common Stock", "CTY.B"]] } }] },
      {
        title: "Transfer agent",
        blocks: [
          "For inquiries related to stock records, transfers, and changes of ownership or address, please contact our transfer agent:",
          { facts: [["Transfer agent", "EquiServe Trust Company, N.A."], ["Address", "P.O. Box 43078, Providence, RI 02940-3078"]] },
        ],
      },
    ],
    related: ["/investor-relations/nav-and-dividends", "/investor-relations/annual-meeting", "/investor-relations"],
  },

  "/investor-relations/news": {
    heading: "News Releases",
    lead: "A collection of official news releases from Chetty & Son. All documents are in PDF format.",
    sections: [
      {
        title: "Releases",
        blocks: [
          {
            docs: [
              { title: "Chetty & Son Announces Second Quarter 2024 Earnings", meta: "1 August 2024" },
              { title: "Chetty & Son Announces First Quarter 2024 Earnings", meta: "5 May 2024" },
              { title: "Notice of 2024 Annual General Meeting", meta: "15 March 2024" },
              { title: "Chetty & Son Releases 2023 Annual Report", meta: "28 February 2024" },
              { title: "Acquisition of a Significant Stake in Durable Goods Corp.", meta: "10 December 2023" },
              { title: "Chetty & Son Announces Second Quarter 2023 Earnings", meta: "2 August 2023" },
            ],
          },
        ],
      },
    ],
    related: ["/about/media-room", "/newsroom", "/investor-relations"],
  },

  "/investor-relations/downloads": {
    heading: "Downloads",
    lead: "This section provides access to all necessary documents for our investors and distributors. All documents are in PDF format.",
    sections: [
      { title: "Investor forms", blocks: [{ docs: [{ title: "Account Application Form" }, { title: "Transaction Form" }, { title: "Change of Details Form" }] }] },
      { title: "Scheme documents", blocks: [{ docs: [{ title: "Latest Monthly Factsheet" }, { title: "Investment Outlook Report" }, { title: "Scheme Information Document (SID / KIM / SAI)" }, { title: "Addendums & Notices" }] }] },
    ],
    related: ["/investments/mutual-funds", "/investor-relations/nav-and-dividends", "/investor-relations"],
  },

  // ---------------------------------------------------------------- Markets

  "/markets": {
    heading: "Markets & Market Regulation",
    lead: "We are committed to fair, transparent, and resilient markets. Our regulatory framework is designed to protect all market participants and ensure the integrity of the price discovery process. We work closely with regulatory bodies worldwide to maintain the highest standards of compliance and oversight.",
    sections: [
      {
        title: "Our regulatory principles",
        blocks: [
          {
            points: [
              { title: "Market integrity", icon: "scale", text: "Enforcing rules that prohibit abusive trading practices and ensure a level playing field." },
              { title: "Transparency", icon: "eye", text: "Providing clear, accessible information on market rules, product specifications, and trading data." },
              { title: "Risk management", icon: "shield", text: "Maintaining robust clearing and settlement processes to mitigate counterparty risk." },
              { title: "Compliance", icon: "check-circle", text: "Adhering to all applicable laws and regulations in the jurisdictions where we operate." },
            ],
          },
        ],
      },
      { title: "Our exchanges", blocks: ["Profiles of the benchmark futures exchanges our clients reach through us. All four are owned and operated by CME Group.", { pages: ["/markets/cme", "/markets/cbot", "/markets/nymex", "/markets/comex"] }] },
      { title: "Reference", blocks: [{ links: [{ href: "/reference", title: "Reference", text: "Fees, membership, rulebooks, notices and position limits." }, { href: "/trading-hours", title: "Trading hours", text: "Regular sessions and holidays." }, { href: "/about/partner-exchanges", title: "Partner exchanges", text: "B3, GME, KRX, SGX and TOCOM." }] }] },
    ],
    related: ["/reference", "/about/partner-exchanges", "/global-markets"],
  },

  // ---------------------------------------------------------------- Education

  "/education": {
    lead: "Empowering you with the knowledge and tools to navigate the markets. Whether you're a novice investor or an experienced trader, our resources are designed to help you learn, practise, and stay informed.",
    sections: [
      { title: "Learn", blocks: [{ pages: ["/education/courses", "/education/events-and-webinars", "/education/academic-resources", "/education/futures-fundamentals", "/publications", "/insights"] }] },
      { title: "Practise", blocks: [{ pages: ["/education/trading-simulator", "/education/analytic-tools", "/education/trading-challenge"] }] },
      { title: "Follow the markets", blocks: [{ pages: ["/education/price-action-alerts", "/education/video-archive", "/education/podcasts"] }] },
    ],
    related: ["/insights", "/publications", "/advisory/institute"],
  },

  "/education/courses": {
    heading: "Courses & Lessons",
    lead: "Explore our curriculum of self-paced courses designed to build your market knowledge from the ground up. Each course includes practical examples and quizzes to test your understanding.",
    sections: [
      {
        title: "Curriculum",
        blocks: [
          {
            table: {
              head: ["Course", "Level", "Duration", "What you will learn"],
              rows: [
                ["Introduction to Futures Trading", "Beginner", "4 hours", "The fundamentals of futures markets, including contract specifications, margin, and order types."],
                ["Risk Management for Traders", "Beginner", "3 hours", "Position sizing, stop-loss orders, and portfolio diversification to protect your capital."],
                ["Technical Analysis Masterclass", "Intermediate", "6 hours", "Identifying trends, support and resistance levels, and chart patterns to improve trading decisions."],
                ["Advanced Options Strategies", "Advanced", "8 hours", "Iron condors, butterflies, and ratio spreads to manage risk and express market views."],
              ],
            },
          },
        ],
      },
      { title: "Before you start", blocks: [{ faq: [{ q: "Do the courses cost anything?", a: "No. All courses are free." }, { q: "In what order should I take them?", a: "Start with Introduction to Futures Trading and Risk Management for Traders, then move to the intermediate and advanced courses." }] }] },
    ],
    related: ["/education/futures-fundamentals", "/education/trading-simulator", "/education"],
  },

  "/education/events-and-webinars": {
    heading: "Events & Webinars",
    lead: "Join our market experts for live webinars covering timely topics, trading strategies, and in-depth product analysis. All events are free to attend.",
    sections: [
      {
        title: "Webinars",
        blocks: [
          {
            table: {
              head: ["Webinar", "Presenter", "Length", "About"],
              rows: [
                ["Weekly Market Outlook", "A. Chetty", "1 hour", "A look at the week ahead, covering key economic events and potential market-moving news."],
                ["Trading Psychology: Mastering Your Mindset", "Dr. Evelyn Reed", "1.5 hours", "Overcoming common psychological biases like fear and greed that can impact trading performance."],
              ],
            },
          },
          "Recordings of past sessions are in the [Video Archive](/education/video-archive).",
        ],
      },
    ],
    related: ["/education/video-archive", "/education/podcasts", "/subscribe"],
  },

  "/education/academic-resources": {
    heading: "Academic Resources",
    lead: "Access academic research, white papers, and case studies from leading institutions and our own research teams. These resources provide a deeper, more theoretical understanding of market dynamics.",
    sections: [
      {
        title: "White papers",
        blocks: [
          {
            docs: [
              { title: "The Economic Function of Futures Markets", meta: "A foundational paper on the role of derivatives in price discovery and risk transference in modern economies." },
              { title: "High-Frequency Trading and Market Stability", meta: "A quantitative study on the impact of high-frequency trading algorithms on market liquidity and short-term volatility." },
            ],
          },
        ],
      },
    ],
    related: ["/about/global-research", "/publications", "/education"],
  },

  "/education/futures-fundamentals": {
    heading: "Futures Fundamentals",
    lead: "Futures contracts are a cornerstone of modern finance, allowing market participants to manage risk and speculate on future price movements. This resource provides a comprehensive introduction to the core concepts of futures trading.",
    sections: [
      {
        title: "Key topics covered",
        blocks: [
          {
            points: [
              { title: "What is a futures contract?", icon: "file-text", text: "The basics of standardised agreements to buy or sell an asset at a set price on a future date." },
              { title: "Margin and leverage", icon: "scale", text: "Understanding capital efficiency and risk." },
              { title: "Hedging vs. speculation", icon: "shield", text: "The two primary uses of futures." },
              { title: "Order types", icon: "list", text: "From market orders to stop-limits." },
              { title: "The role of the clearing house", icon: "landmark", text: "Mitigating counterparty risk." },
              { title: "Expiry and settlement", icon: "calendar", text: "Cash settlement, physical delivery and rolling a position." },
            ],
          },
          "Whether you are new to futures or looking for a refresher, this is your starting point.",
        ],
      },
      {
        title: "Glossary",
        blocks: [
          {
            faq: [
              { q: "Initial margin", a: "The deposit required to open a futures position, set by the clearing house." },
              { q: "Maintenance margin", a: "The minimum balance an account must keep; below it, the broker issues a margin call." },
              { q: "Mark to market", a: "The daily settlement of gains and losses on open positions at the day's settlement price." },
              { q: "Contango and backwardation", a: "Contango is when later-dated futures trade above earlier ones; backwardation is the reverse." },
            ],
          },
        ],
      },
    ],
    related: ["/education/courses", "/markets", "/reference/tools-and-resources"],
  },

  "/education/trading-simulator": {
    heading: "Trading Simulator",
    lead: "Hone your trading skills in a real-time, risk-free environment. Our Trading Simulator provides you with $100,000 in virtual capital to practise your strategies across our full range of products. Test new ideas, learn order entry, and build confidence before putting real capital to work.",
    sections: [
      {
        title: "What the simulator includes",
        blocks: [
          "The simulator features live market data, advanced charting tools, and a performance tracker to help you analyse your results. It's the training ground for both new and experienced traders.",
          { points: [{ title: "Live market data", icon: "line-chart", text: "Prices as they trade, on every product." }, { title: "Advanced charting", icon: "candlestick", text: "Indicators and drawing tools." }, { title: "Performance tracker", icon: "gauge", text: "Returns, drawdowns and win rates for every strategy you test." }, { title: "Virtual capital", icon: "wallet", text: "$100,000 to practise with, reset whenever you choose." }] },
        ],
      },
    ],
    related: ["/education/trading-challenge", "/education/analytic-tools", "/platforms/terminal"],
    contact: { team: "Platforms", box: "platforms", text: "Access to the Trading Simulator." },
  },

  "/education/analytic-tools": {
    heading: "Analytic & Trading Tools",
    lead: "Gain a competitive edge with our suite of proprietary analytic and trading tools. From advanced charting with custom indicators to options volatility calculators, our tools are designed to help you identify opportunities and manage risk more effectively.",
    sections: [
      {
        title: "The toolset",
        blocks: [
          { points: [{ title: "Volatility Lab", icon: "line-chart", text: "Analyse historical and implied volatility for options contracts." }, { title: "Correlation Matrix", icon: "table", text: "See how different products and asset classes are moving in relation to one another." }, { title: "Margin Calculator", icon: "calculator", text: "Understand the margin requirements for your positions before you trade." }, { title: "Loan and growth calculators", icon: "percent", text: "Plan instalments and compounding on [Private Banking](/wealth-management/private-banking) and [Wealth Management](/wealth-management)." }] },
          "Access is available to all account holders. Explore the toolset today to enhance your market analysis.",
        ],
      },
    ],
    related: ["/platforms/terminal", "/education/trading-simulator", "/reference/tools-and-resources"],
    contact: { team: "Platforms", box: "platforms" },
  },

  "/education/trading-challenge": {
    heading: "Trading Challenge",
    lead: "Test your skills against the best in our annual Trading Challenge. Compete for prizes and prestige using a real-time simulated trading account.",
    sections: [
      {
        title: "The Global Trading Challenge",
        blocks: [
          { facts: [["Last challenge", "2025 Global Trading Challenge: registration opened 1 October 2024; competition ran 1 to 30 November 2024"], ["Prizes", "Cash prizes and educational resources for the top 10 finishers"], ["Next challenge", "Dates will be announced here and to [subscribers](/subscribe)"]] },
          "The Trading Challenge is a great way to hone your strategy, manage risk under pressure, and learn from other traders. All participants receive access to exclusive educational content during the competition.",
        ],
      },
    ],
    related: ["/education/trading-simulator", "/education/courses", "/subscribe"],
  },

  "/education/price-action-alerts": {
    heading: "Price Action Alerts",
    lead: "Stay ahead of the market with real-time Price Action Alerts. Our system notifies you of significant market movements, key level breaks, and emerging patterns across our product slate.",
    sections: [
      {
        title: "Your alerts, your way",
        blocks: [
          "Customise alerts based on your trading style and interests. Receive notifications via our desktop platform, mobile app, or email. Never miss a potential opportunity again.",
          { points: [{ title: "Market moves", icon: "trending-up", text: "Large price changes in the instruments you follow." }, { title: "Key levels", icon: "target", text: "Breaks of support, resistance and your own levels." }, { title: "Patterns", icon: "candlestick", text: "Emerging chart patterns across our product slate." }, { title: "Delivery", icon: "bell", text: "Desktop, mobile app or email." }] },
        ],
      },
    ],
    related: ["/platforms/terminal", "/education/analytic-tools", "/subscribe"],
    contact: { team: "Platforms", box: "platforms", text: "To configure your alerts." },
  },

  "/education/video-archive": {
    heading: "Video Archive",
    lead: "Missed a live event? Access our archive of past webinars, market commentaries, and educational videos on demand.",
    sections: [
      {
        title: "Videos",
        blocks: [
          {
            table: {
              head: ["Video", "Length", "About"],
              rows: [
                ["Understanding Contango and Backwardation", "15 minutes", "A short explainer on the term structure of futures curves and what it means for traders."],
                ["A Guide to the VIX Index", "12 minutes", "How the Cboe Volatility Index (VIX) is calculated and how it can be used as a market sentiment indicator."],
              ],
            },
          },
        ],
      },
    ],
    related: ["/education/events-and-webinars", "/education/podcasts", "/education/futures-fundamentals"],
  },

  "/education/podcasts": {
    heading: "Podcasts",
    lead: "Tune into our podcasts for market insights, analysis, and interviews with industry leaders. Available wherever you get your podcasts.",
    sections: [
      {
        title: "Episodes",
        blocks: [
          {
            table: {
              head: ["Episode", "Length", "About"],
              rows: [
                ["Market Pulse Weekly: Episode 52", "35 minutes", "The latest inflation data, its impact on central bank policy, and what it means for equity and bond markets."],
                ["Trader's Edge: Interview with a Prop Trader", "45 minutes", "A professional proprietary trader on their daily routine, risk management techniques, and market philosophy."],
              ],
            },
          },
        ],
      },
    ],
    related: ["/education/video-archive", "/insights/market-commentary", "/subscribe"],
  },

  // ---------------------------------------------------------------- Reference

  "/reference": {
    lead: "This section provides important reference materials, tools, and regulatory information for market participants.",
    sections: [
      { title: "Trading", blocks: [{ pages: ["/reference/fees", "/reference/find-a-broker", "/trading-hours", "/reference/membership", "/reference/tools-and-resources", "/reference/position-limits"] }] },
      { title: "Rules and regulation", blocks: [{ pages: ["/reference/rulebooks", "/reference/rule-filings", "/reference/notices", "/reference/regulatory-guidance", "/reference/registrars-advisories", "/markets"] }] },
    ],
    related: ["/markets", "/about/partner-exchanges", "/legal/regulatory-disclosures"],
  },

  "/reference/fees": {
    heading: "Fees",
    lead: "Fee schedules for trading, clearing, and market data are available through our partner exchanges and clearing houses. Fees are a critical component of trading costs and can vary based on several factors.",
    sections: [
      {
        title: "What fees depend on",
        blocks: [
          { points: [{ title: "Product", icon: "box", text: "Fees differ between various futures and options contracts." }, { title: "Account type", icon: "users", text: "Professional traders and institutions may have different fee structures than retail clients." }, { title: "Membership status", icon: "award", text: "Exchange members receive preferential fee rates. See [Membership](/reference/membership)." }, { title: "Execution method", icon: "zap", text: "Fees for electronically traded contracts may differ from those for block trades." }] },
          "For detailed and official fee schedules, please refer to the resources published on the respective exchange websites, such as [CME Group](https://www.cmegroup.com).",
        ],
      },
    ],
    related: ["/reference/membership", "/reference/find-a-broker", "/reference"],
  },

  "/reference/find-a-broker": {
    heading: "Find a Broker",
    lead: "To trade futures and options, you must open an account with a registered brokerage firm, known in the United States as a Futures Commission Merchant (FCM) and in India as a SEBI-registered stock broker. Your broker will maintain your account, process your orders, provide you with market access, and ensure your funds are properly segregated.",
    sections: [
      {
        title: "Choosing a broker",
        blocks: [
          "We do not recommend specific firms. When choosing a broker, you should consider factors such as commission rates, platform technology, customer service, and research tools.",
          { list: ["In the United States, check a firm's registration on the National Futures Association's [BASIC search](https://www.nfa.futures.org/BasicNet/).", "In India, check a broker's registration on [SEBI's list of intermediaries](https://www.sebi.gov.in/intermediaries.html).", "Our own broking business is described on [Securities Broking](/global-markets/securities-broking)."] },
        ],
      },
    ],
    related: ["/global-markets/securities-broking", "/reference/fees", "/security"],
  },

  "/reference/membership": {
    heading: "Membership",
    lead: "Exchange membership offers significant advantages for professional traders and firms, including reduced trading fees, direct market access, and a voice in the governance of the marketplace.",
    sections: [
      {
        title: "Benefits of membership",
        blocks: [{ points: [{ title: "Cost efficiency", icon: "percent", text: "Access the most competitive fee schedules for trading and clearing." }, { title: "Direct access", icon: "zap", text: "Connect directly to trading infrastructure for lower latency." }, { title: "Governance", icon: "scale", text: "Participate in the direction and rulemaking process of the exchange." }, { title: "Product development", icon: "lightbulb", text: "Provide input on new products and services." }] }],
      },
      { title: "Applying", blocks: ["Several types of memberships are available, tailored to different business needs. For more information on eligibility and the application process, please contact our membership department.", { contacts: [{ title: "Memberships", text: "For exchange membership inquiries.", box: "memberships" }] }] },
    ],
    related: ["/reference/fees", "/about/partner-exchanges", "/reference"],
  },

  "/reference/tools-and-resources": {
    heading: "Tools & Resources",
    lead: "We provide a range of tools and resources to help market participants analyse data, manage risk, and execute their strategies more effectively.",
    sections: [
      {
        title: "Tools",
        blocks: [{ points: [{ title: "Margin Calculator", icon: "calculator", text: "Estimate initial and maintenance margin requirements for futures positions." }, { title: "Contract Specifications", icon: "file-text", text: "Detailed information on products, including contract size, tick value, and [trading hours](/trading-hours)." }, { title: "Block Trade Browser", icon: "table", text: "Data on privately negotiated block trades." }, { title: "Historical Data", icon: "database", text: "Historical price and volume data for research and backtesting." }] }],
      },
    ],
    related: ["/education/analytic-tools", "/platforms/terminal", "/reference"],
  },

  "/reference/rulebooks": {
    heading: "Rulebooks",
    lead: "The rules of the exchanges our clients trade on. Each exchange publishes its own rulebook, which is the authoritative text.",
    sections: [
      { title: "Rulebook sections", blocks: [{ docs: [{ title: "CME Group Rulebook: Trading Practices", meta: "1 August 2024" }, { title: "NYMEX Rulebook: Clearing and Settlement", meta: "15 July 2024" }, { title: "COMEX Rulebook: Delivery Procedures", meta: "20 June 2024" }] }, "Current rulebooks are published at [cmegroup.com/rulebook](https://www.cmegroup.com/rulebook/), and Indian exchange rules by [NSE](https://www.nseindia.com) and [SEBI](https://www.sebi.gov.in)."] },
    ],
    related: ["/reference/rule-filings", "/reference/regulatory-guidance", "/markets"],
  },

  "/reference/rule-filings": {
    heading: "Rule Filings",
    lead: "Filings that amend exchange rules or list new products, with the regulator each is filed with.",
    sections: [{ title: "Recent filings", blocks: [{ table: { head: ["Filing", "Date", "Type"], rows: [["Amendments to Position Limits", "10 August 2024", "SEC filing"], ["New Product Listing: Micro Ether Futures", "2 August 2024", "CFTC filing"]] } }] }],
    related: ["/reference/rulebooks", "/reference/position-limits", "/reference/notices"],
  },

  "/reference/notices": {
    heading: "Notices",
    lead: "Market notices and clearing advisories for the products our clients trade.",
    sections: [{ title: "Recent notices", blocks: [{ table: { head: ["Notice", "Date", "Type"], rows: [["Holiday Trading Hours for Labor Day", "15 August 2024", "Market notice"], ["Margin Update for Natural Gas Futures", "14 August 2024", "Clearing advisory"]] } }, "Current holiday schedules are on [Trading Hours](/trading-hours)."] }],
    related: ["/trading-hours", "/reference/registrars-advisories", "/reference/rule-filings"],
  },

  "/reference/regulatory-guidance": {
    heading: "Regulatory Guidance",
    lead: "Interpretive guidance and best practices for market participants.",
    sections: [{ title: "Guidance", blocks: [{ table: { head: ["Guidance", "Date", "Type"], rows: [["Guidance on Position Limits and Exemptions", "5 January 2024", "Interpretive guidance"], ["Best Practices for Algorithmic Trading Systems", "20 November 2023", "Best practices"]] } }] }],
    related: ["/reference/position-limits", "/reference/rulebooks", "/legal/regulatory-disclosures"],
  },

  "/reference/position-limits": {
    heading: "Position Limits",
    lead: "Position limits and accountability levels cap the size of positions a single participant may hold, to prevent manipulation and excessive speculation.",
    sections: [{ title: "Schedules", blocks: [{ table: { head: ["Schedule", "Date", "Type"], rows: [["Spot Month Position Limits for Agricultural Futures", "1 August 2024", "Limit schedule"], ["Accountability Levels for Financial Futures", "1 July 2024", "Accountability level"]] } }] }],
    related: ["/reference/regulatory-guidance", "/reference/rule-filings", "/reference"],
  },

  "/reference/registrars-advisories": {
    heading: "Registrar's Advisories",
    lead: "Advisories on regulatory filings for futures commission merchants and other registrants.",
    sections: [{ title: "Advisories", blocks: [{ table: { head: ["Advisory", "Date", "Type"], rows: [["Advisory on Form 40/40S Submissions for FCMs", "10 May 2024", "FCM advisory"]] } }] }],
    related: ["/reference/notices", "/reference/regulatory-guidance", "/reference"],
  },

  // ---------------------------------------------------------------- Legal and settings

  "/legal/data-terms": {
    heading: "Data Terms of Use",
    lead: "All market data, financial information, and analytics (collectively, \"Data\") provided on the Chetty & Son website are for informational purposes only.",
    sections: [
      { title: "No warranty", blocks: ["The Data is provided on an \"as is\" basis. Chetty & Son, its affiliates, and its third-party data providers do not guarantee the accuracy, completeness, or timeliness of the Data and are not liable for any errors or omissions. Market data may be delayed."] },
      { title: "Permitted use", blocks: ["You may not reproduce, modify, distribute, or commercially exploit any of the Data without the express written consent of Chetty & Son or the relevant third-party provider. The Data is not intended to be investment advice.", "Where our quotes come from is set out in [Market Data Terms](/legal/market-data)."] },
    ],
    related: ["/legal/market-data", "/legal/disclaimer", "/legal/terms"],
  },

  "/legal/modern-slavery": {
    heading: "Modern Slavery Act Transparency Statement",
    lead: "This statement is made pursuant to section 54(1) of the Modern Slavery Act 2015 and constitutes our group's slavery and human trafficking statement for the current financial year.",
    sections: [
      { title: "Our commitment", blocks: ["Chetty & Son is committed to the highest standards of ethical conduct and integrity in its business activities and to preventing slavery and human trafficking in its business and supply chains. Our decentralised structure means that our subsidiary companies are responsible for their own supply chain diligence, but we provide oversight and expect all entities within our group to adhere to this commitment."] },
      { title: "Our policies", blocks: ["Our Code of Business Conduct and Ethics outlines our zero-tolerance approach to modern slavery. We expect all who work with us or on our behalf to support and uphold these principles."] },
      { title: "Raising a concern", blocks: [{ contacts: [{ title: "Regulatory & Compliance", text: "Office of the General Counsel.", box: "compliance" }] }] },
    ],
    related: ["/about/sustainability", "/about/governance", "/legal/terms"],
  },

  "/settings": {
    lead: "This page provides information about the current display settings for the website. At this time, customisation is not available.",
    sections: [
      { title: "Current configuration", blocks: [{ facts: [["Region", "Global"], ["Language", "English"], ["Time zone", "Each visitor's own, for clocks; exchange and office hours in each city's local time"], ["Currency", "Indian Rupee (₹) and U.S. Dollar ($)"]] }, "The website is presented for a global audience with financial figures primarily in Indian Rupees (₹) or U.S. Dollars ($) as specified. Future updates may allow for regional customisation."] },
    ],
    related: ["/legal/cookies", "/legal/privacy", "/sitemap"],
  },
};
