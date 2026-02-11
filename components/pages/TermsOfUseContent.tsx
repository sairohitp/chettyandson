import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const TermsOfUseContent: React.FC = () => {
  return (
    <ContentSection title={View.TermsOfUse}>
        <div className="space-y-4 text-gray-700">
            <p>
                By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using this website's particular services, you shall be subject to any posted guidelines or rules applicable to such services. Any participation in this service will constitute acceptance of this agreement.
            </p>
            <h3 className="pt-4">Intellectual Property</h3>
            <p>
                The Site and its original content, features, and functionality are owned by Chetty & Son, Inc. and are protected by international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.
            </p>
            <h3 className="pt-4">Disclaimer of Warranty</h3>
            <p>
                The materials on this website are provided "as is". Chetty & Son makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties, including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>
            <h3 className="pt-4">Limitation of Liability</h3>
            <p>
                In no event shall Chetty & Son or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Chetty & Son's website.
            </p>
        </div>
    </ContentSection>
  );
};

export default TermsOfUseContent;