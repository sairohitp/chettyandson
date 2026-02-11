import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const ResearchPrinciple: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="mt-8 pt-8 border-t border-gray-200">
        <h3 className="mb-4">{title}</h3>
        <div className="space-y-4 text-gray-800">{children}</div>
    </div>
);

const GlobalResearchContent: React.FC = () => {
  return (
    <ContentSection title={View.GlobalResearch}>
      <p>
        Global Research (qGR) is our proprietary research division dedicated to looking beyond the obvious. In a world saturated with information, our focus is on generating unique insights through a combination of rigorous quantitative analysis and deep qualitative judgment. We believe that a 'mint fresh approach' is necessary to uncover value that others miss.
      </p>
      
      <ResearchPrinciple title="Bringing Diction To Prediction">
        <p>
            We operate on the principle that a clear, well-defined investment thesis is the foundation of any successful prediction. Our analysts are trained to articulate their reasoning with precision, ensuring that every forecast is backed by a logical and coherent narrative. This "diction" brings clarity and accountability to our predictive process.
        </p>
      </ResearchPrinciple>
      
      <ResearchPrinciple title="Predictive Analytics & Measurable Reliability">
        <p>
            Our framework is built on data. We utilize advanced predictive analytics to model future business performance, but we do not rely on black-box algorithms. Every model is transparent and its inputs are understood. We constantly track the performance of our forecasts because we believe that what is 'measurable is reliable'. This feedback loop allows us to continuously refine our methods.
        </p>
      </ResearchPrinciple>

      <ResearchPrinciple title="Looking Beyond the Obvious: Earth Analytics">
        <p>
            A key part of our edge comes from unconventional data sources. Our 'Earth Analytics' team uses geospatial data, satellite imagery, and other alternative datasets to gain real-time insights into economic activity. From tracking shipping traffic to monitoring agricultural yields, this approach gives us a tangible, ground-truth perspective that financial statements alone cannot provide.
        </p>
      </ResearchPrinciple>
    </ContentSection>
  );
};

export default GlobalResearchContent;