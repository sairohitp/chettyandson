import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const NewsItem: React.FC<{ date: string; children: React.ReactNode }> = ({ date, children }) => (
  <li className="flex flex-col sm:flex-row items-baseline pb-3 border-b border-gray-100">
    <span className="w-48 text-gray-600 mb-1 sm:mb-0">{date}</span>
    <a href="#" className="text-blue-900 hover:underline">
      {children}
    </a>
  </li>
);

const NewsContent: React.FC = () => {
  return (
    <ContentSection title={View.News}>
      <p className="mb-8 text-gray-700">
        A collection of official news releases from Chetty & Son. All documents are in PDF format.
      </p>
      <ul className="space-y-4">
        <NewsItem date="August 01, 2024">Chetty & Son Announces Second Quarter 2024 Earnings</NewsItem>
        <NewsItem date="May 05, 2024">Chetty & Son Announces First Quarter 2024 Earnings</NewsItem>
        <NewsItem date="March 15, 2024">Notice of 2024 Annual General Meeting</NewsItem>
        <NewsItem date="February 28, 2024">Chetty & Son Releases 2023 Annual Report</NewsItem>
        <NewsItem date="December 10, 2023">Acquisition of a Significant Stake in 'Durable Goods Corp.'</NewsItem>
        <NewsItem date="August 02, 2023">Chetty & Son Announces Second Quarter 2023 Earnings</NewsItem>
      </ul>
    </ContentSection>
  );
};

export default NewsContent;
