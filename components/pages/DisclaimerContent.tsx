import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const DisclaimerContent: React.FC = () => {
  return (
    <ContentSection title={View.Disclaimer}>
        <div className="space-y-4 text-gray-700">
          <p>
            The information contained on this website is for informational purposes only and does not constitute an offer to sell or a solicitation of an offer to buy any securities in any jurisdiction. Chetty & Son, Inc. does not provide investment advice through this website, and the content herein should not be construed as such.
          </p>
          <p>
            All content, including but not limited to reports, letters, and news releases, is provided "as is" without warranty of any kind, either express or implied. While we strive to provide accurate and timely information, there may be inadvertent technical or factual inaccuracies and typographical errors. We reserve the right to make changes and corrections at any time, without notice.
          </p>
           <p>
            Past performance is not indicative of future results. The value of investments and the income from them can go down as well as up, and investors may not get back the amount originally invested. Investments in the securities market are subject to market risks. Please read all related documents carefully before investing.
          </p>
        </div>
    </ContentSection>
  );
};

export default DisclaimerContent;