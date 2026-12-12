export type Letter = {
  year: number;
  published: string;
  sections: { title: string; paragraphs: string[] }[];
  signature: string;
};

/** Letters available as web pages. Earlier letters, from 1975, are available on request. */
export const letters: Letter[] = [
  {
    year: 2025,
    published: "2026-02-27",
    signature: "A. Chetty, Chairman of the Board",
    sections: [
      {
        title: "To the shareholders of Chetty & Son, Inc.",
        paragraphs: [
          "This letter reports on our fifty-fifth full year. The audited results are in the annual report, published with this letter. Here I want to explain what those numbers mean, what went well, what did not, and how we think about the years ahead.",
          "In short: all four operating companies earned more than in the year before, our funds had a mixed year against their benchmarks, and we made no large acquisitions. We ended the year with more cash than we expected to hold, and I will explain why we are comfortable with that.",
        ],
      },
      {
        title: "The operating companies",
        paragraphs: [
          "Apex General Insurance again chose profit over growth. Its premium income rose modestly, and its underwriting discipline meant that claims and expenses stayed comfortably below premiums. The team turned down several large accounts it could not price sensibly. I would rather explain slow growth to you than unexpected losses.",
          "Frontier Rail had its best year. More manufacturers in northern and central India now send their exports by container train rather than by road, and Frontier's inland depots were busy throughout the year. Most of its profit was reinvested in rolling stock and terminal capacity, as it should be while the returns on that investment remain high.",
          "Durable Goods Corp. benefited from steady construction activity. The part of the business I value most, parts and service, grew faster than machine sales, which makes its earnings more stable from one year to the next.",
          "Meridian Power & Gas brought into service more of the solar capacity funded by its 2023 rights issue, and extended its city gas network from its own cash flow. Its debt is the highest in the group, which is normal for a power business, and it is matched by long-term contracts for most of its output. These investments will take several years to earn their full return. We made them knowing that.",
        ],
      },
      {
        title: "Our funds",
        paragraphs: [
          "Funds managed by our two asset management companies had results ranging from somewhat ahead of their benchmarks to somewhat behind. Our equity funds are concentrated, so they will often differ from their benchmarks, sometimes by a wide margin, in either direction. Judging them over a single year tells you little. The quarterly reviews describe each fund's year in detail.",
        ],
      },
      {
        title: "Our mistakes",
        paragraphs: [
          "Our largest mistake of the year was one of omission. We studied a well-run logistics company for many months, concluded it was worth more than its price, and still did not buy, because we wanted the price to fall a little further. It rose instead. Waiting for a slightly better price when the price is already good is an error we have made before, and I am sorry to report it again.",
        ],
      },
      {
        title: "Capital allocation and cash",
        paragraphs: [
          "We ended the year holding more cash than we would like. That is not a forecast that prices will fall. It is the result of our looking at many businesses and finding few offered at prices that leave us a margin of safety. Cash earns little, but it costs us nothing to wait, and it means we can act quickly when an opportunity does come.",
          "The board reviewed our policy of paying no dividend and decided to keep it, because we continue to find ways to reinvest earnings in the businesses we own at good returns. If that stops being true, we will tell you, and we will return the money.",
        ],
      },
      {
        title: "The annual meeting",
        paragraphs: [
          "Our 2026 annual meeting will again be held online, so that shareholders everywhere can take part. K. Chetty and I will answer your questions for as long as you have them. Details are in the proxy statement and on our Annual Meeting page.",
          "Thank you for your trust, and for your patience.",
        ],
      },
    ],
  },
];

export const getLetter = (year: number) => letters.find((l) => l.year === year);
