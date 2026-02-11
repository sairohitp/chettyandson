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

const MediaRoomContent: React.FC = () => {
  return (
    <ContentSection title={View.MediaRoom}>
      <p className="mb-8 text-gray-700">
        Welcome to the Chetty & Son Media Room. This section contains official news releases, media contact information, and other resources for journalists and the press.
      </p>
      
      <div className="mb-16">
        <h3 className="border-b border-gray-300 pb-2 mb-4">Press Releases</h3>
        <ul className="space-y-4">
            <NewsItem date="August 01, 2024">Chetty & Son Announces Second Quarter 2024 Earnings</NewsItem>
            <NewsItem date="May 05, 2024">Chetty & Son Announces First Quarter 2024 Earnings</NewsItem>
            <NewsItem date="March 15, 2024">Notice of 2024 Annual General Meeting</NewsItem>
            <NewsItem date="February 28, 2024">Chetty & Son Releases 2023 Annual Report</NewsItem>
        </ul>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8 border-t border-gray-200">
        <div>
            <h3 className="mb-2">Media Inquiries</h3>
            <p className="leading-loose">
                Corporate Communications<br />
                Chetty & Son, Inc.<br />
                <a href="mailto:media@chettyandson.com" className="text-blue-900 hover:underline">media@chettyandson.com</a>
            </p>
        </div>
        <div>
            <h3 className="mb-2">Resources</h3>
            <ul className="space-y-2">
                <li><a href="#" className="text-blue-900 hover:underline">Download Press Kit</a></li>
                <li><a href="#" className="text-blue-900 hover:underline">Executive Biographies</a></li>
            </ul>
        </div>
      </div>
    </ContentSection>
  );
};

export default MediaRoomContent;