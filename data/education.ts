import { EducationResource } from '../types';

export const courses: EducationResource[] = [
  {
    id: 'course-001',
    title: 'Introduction to Futures Trading',
    type: 'Course',
    level: 'Beginner',
    duration: '4 Hours',
    date: '2024-08-01',
    description: 'A comprehensive guide to the fundamentals of futures markets, including contract specifications, margin, and order types.'
  },
  {
    id: 'course-002',
    title: 'Advanced Options Strategies',
    type: 'Course',
    level: 'Advanced',
    duration: '8 Hours',
    date: '2024-07-15',
    description: 'Explore complex options strategies like iron condors, butterflies, and ratio spreads to manage risk and express market views.'
  },
  {
    id: 'course-003',
    title: 'Technical Analysis Masterclass',
    type: 'Course',
    level: 'Intermediate',
    duration: '6 Hours',
    date: '2024-06-20',
    description: 'Learn to identify trends, support/resistance levels, and chart patterns to improve your trading decisions.'
  },
  {
    id: 'course-004',
    title: 'Risk Management for Traders',
    type: 'Course',
    level: 'Beginner',
    duration: '3 Hours',
    date: '2024-05-10',
    description: 'Understand the principles of position sizing, stop-loss orders, and portfolio diversification to protect your capital.'
  },
];

export const webinars: EducationResource[] = [
  {
    id: 'web-001',
    title: 'Weekly Market Outlook',
    type: 'Webinar',
    author: 'A. Chetty',
    date: '2024-08-12',
    duration: '1 Hour',
    description: 'Join our Chief Market Strategist for a look at the week ahead, covering key economic events and potential market-moving news.'
  },
  {
    id: 'web-002',
    title: 'Trading Psychology: Mastering Your Mindset',
    type: 'Webinar',
    author: 'Dr. Evelyn Reed',
    date: '2024-08-05',
    duration: '1.5 Hours',
    description: 'Learn to overcome common psychological biases like fear and greed that can impact trading performance.'
  },
];

export const videos: EducationResource[] = [
  {
    id: 'vid-001',
    title: 'Understanding Contango and Backwardation',
    type: 'Video',
    date: '2024-07-25',
    duration: '15 Minutes',
    description: 'A short, animated explainer on the term structure of futures curves and what it means for traders.'
  },
  {
    id: 'vid-002',
    title: 'A Guide to the VIX Index',
    type: 'Video',
    date: '2024-07-18',
    duration: '12 Minutes',
    description: 'Learn how the CBOE Volatility Index (VIX) is calculated and how it can be used as a market sentiment indicator.'
  },
];

export const podcasts: EducationResource[] = [
  {
    id: 'pod-001',
    title: 'Market Pulse Weekly: Episode 52',
    type: 'Podcast',
    date: '2024-08-09',
    duration: '35 Minutes',
    description: 'This week, we discuss the latest inflation data, its impact on central bank policy, and what it means for equity and bond markets.'
  },
  {
    id: 'pod-002',
    title: "Trader's Edge: Interview with a Prop Trader",
    type: 'Podcast',
    date: '2024-08-02',
    duration: '45 Minutes',
    description: 'An exclusive interview with a professional proprietary trader on their daily routine, risk management techniques, and market philosophy.'
  },
];

export const academicResources: EducationResource[] = [
  {
    id: 'acad-001',
    title: 'The Economic Function of Futures Markets',
    type: 'Video', // Reusing type for consistency
    date: '2023-10-15',
    author: 'Dr. John Smith, University of Chicago',
    description: 'A foundational white paper exploring the role of derivatives in price discovery and risk transference in modern economies. (PDF Download)'
  },
  {
    id: 'acad-002',
    title: 'High-Frequency Trading and Market Stability',
    type: 'Video',
    date: '2023-09-02',
    author: 'Dr. Emily Johnson, MIT',
    description: 'A quantitative study on the impact of high-frequency trading algorithms on market liquidity and short-term volatility. (PDF Download)'
  },
];
