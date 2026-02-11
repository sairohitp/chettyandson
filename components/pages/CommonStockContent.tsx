import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const CommonStockContent: React.FC = () => {
  return (
    <ContentSection title={View.CommonStock}>
      <p className="mb-8 text-gray-700">
        Information regarding Chetty & Son's common stock. Our company has two classes of common stock designated Class A and Class B.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h3 className="mb-2">Stock Information</h3>
          <p><strong>Class A Common Stock</strong></p>
          <p className="mb-4">Ticker: CTY.A</p>
          <p><strong>Class B Common Stock</strong></p>
          <p>Ticker: CTY.B</p>
        </div>
        <div>
          <h3 className="mb-2">Transfer Agent</h3>
          <p className="text-gray-700 mb-4">
            For inquiries related to stock records, transfers, and changes of ownership or address, please contact our transfer agent:
          </p>
          <p className="leading-loose">
            EquiServe Trust Company, N.A.<br />
            P.O. Box 43078<br />
            Providence, RI 02940-3078<br />
            (877) 602-7300
          </p>
        </div>
      </div>
    </ContentSection>
  );
};

export default CommonStockContent;