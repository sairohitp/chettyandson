import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const CookieNoticeContent: React.FC = () => {
  return (
    <ContentSection title={View.CookieNotice}>
        <div className="space-y-4 text-gray-700">
            <p>
                This website uses cookies to enhance user experience, analyze performance and traffic on our website, and to assist in our marketing efforts. A "cookie" is a small text file that is stored on your device when you visit a website.
            </p>
            <h3 className="pt-4">How We Use Cookies</h3>
            <ul className="list-disc list-inside space-y-2">
                <li><strong>Essential Cookies:</strong> These are necessary for the website to function and cannot be switched off. They are usually only set in response to actions made by you, such as setting your privacy preferences.</li>
                <li><strong>Performance Cookies:</strong> These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site. They help us to know which pages are the most and least popular and see how visitors move around the site.</li>
                <li><strong>Functional Cookies:</strong> These cookies enable the website to provide enhanced functionality and personalization.</li>
            </ul>
            <h3 className="pt-4">Your Choices</h3>
            <p>
                You can manage your cookie preferences through your browser settings. Most browsers allow you to block or delete cookies. However, if you block our cookies, our website may not work as intended.
            </p>
            <p>
                By continuing to browse the site, you are agreeing to our use of cookies as described in this notice.
            </p>
        </div>
    </ContentSection>
  );
};

export default CookieNoticeContent;