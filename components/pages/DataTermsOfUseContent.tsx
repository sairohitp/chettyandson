import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const DataTermsOfUseContent: React.FC = () => {
  return (
    <ContentSection title={View.DataTermsOfUse}>
        <div className="space-y-4 text-gray-700">
            <p>
                All market data, financial information, and analytics (collectively, "Data") provided on the Chetty & Son website are for informational purposes only.
            </p>
            <h3 className="pt-4">No Warranty</h3>
            <p>
                The Data is provided on an "as is" basis. Chetty & Son, its affiliates, and its third-party data providers do not guarantee the accuracy, completeness, or timeliness of the Data and are not liable for any errors or omissions. Market data may be delayed.
            </p>
            <h3 className="pt-4">Permitted Use</h3>
            <p>
                You may not reproduce, modify, distribute, or commercially exploit any of the Data without the express written consent of Chetty & Son or the relevant third-party provider. The Data is not intended to be investment advice.
            </p>
        </div>
    </ContentSection>
  );
};

export default DataTermsOfUseContent;