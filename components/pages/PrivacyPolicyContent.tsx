import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const PrivacyPolicyContent: React.FC = () => {
  return (
    <ContentSection title={View.PrivacyPolicy}>
        <div className="space-y-4 text-gray-700">
          <p>
            Chetty & Son, Inc. ("we," "us," or "our") is committed to protecting the privacy and security of your personal information. This Privacy Policy describes how we collect, use, disclose, and protect the information we obtain from visitors to our website.
          </p>
           <h3 className="pt-4">Information We Collect</h3>
          <p>
            We may collect personal information that you voluntarily provide to us, such as your name, email address, and contact details when you communicate with us. We may also automatically collect non-personal information, such as your IP address and browsing behavior, through cookies and similar technologies to improve our website.
          </p>
          <h3 className="pt-4">How We Use Your Information</h3>
          <p>
            Your information is used to respond to your inquiries, provide you with requested information, and maintain and improve our website's functionality and security. We do not sell or rent your personal information to third parties.
          </p>
          <h3 className="pt-4">Data Security</h3>
          <p>
            We implement reasonable administrative, technical, and physical safeguards to protect your personal information from unauthorized access, use, or disclosure.
          </p>
        </div>
    </ContentSection>
  );
};

export default PrivacyPolicyContent;