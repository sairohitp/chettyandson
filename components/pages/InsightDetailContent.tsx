// components/pages/InsightDetailContent.tsx
import React from 'react';
import ContentSection from '../ContentSection';
import Breadcrumb from '../Breadcrumb';
import { View, InsightArticle } from '../../types';

interface InsightDetailContentProps {
  insight: InsightArticle;
  setActiveView: (view: View) => void;
  onNavigateHome?: () => void;
}

const InsightDetailContent: React.FC<InsightDetailContentProps> = ({ insight, setActiveView, onNavigateHome }) => {
  const breadcrumbPath = [
    { label: View.Home, view: View.Home },
    { label: insight.category, view: insight.view },
    { label: insight.title }, // The current page, no view
  ];

  return (
    <>
      <Breadcrumb path={breadcrumbPath} setActiveView={setActiveView} onNavigateHome={onNavigateHome} />
      <ContentSection title={insight.title}>
        <div className="text-base text-gray-500 -mt-4 mb-8">
          <span>{insight.date}</span> | <span>by {insight.author}</span> | Category: <span>{insight.category}</span>
        </div>
        
        <div className="space-y-4 text-lg leading-relaxed text-gray-800">
           {insight.content ? (
             insight.content.map((paragraph, index) => <p key={index}>{paragraph}</p>)
           ) : (
             <p>{insight.summary}</p>
           )}
        </div>
      </ContentSection>
    </>
  );
};

export default InsightDetailContent;