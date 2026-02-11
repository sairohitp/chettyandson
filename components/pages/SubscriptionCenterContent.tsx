import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const SubscriptionCenterContent: React.FC = () => {
  const [email, setEmail] = React.useState('');
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
    }
  };

  return (
    <ContentSection title={View.SubscriptionCenter}>
      <p className="mb-8 text-gray-700">
        Stay informed with the latest news, reports, and investor alerts from Chetty & Son. Subscribe below to receive email notifications.
      </p>
      
      {subscribed ? (
        <div className="p-6 bg-green-50 border border-green-200 text-center">
            <h3 className="text-xl font-bold text-green-800">Thank You!</h3>
            <p className="mt-2 text-gray-700">You have been successfully subscribed to our mailing list.</p>
        </div>
      ) : (
        <div className="p-6 border border-gray-200 bg-gray-50/50">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-4">
                <label htmlFor="email-sub" className="sr-only">Email Address</label>
                <input
                id="email-sub"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="text-base w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-900"
                placeholder="Enter your email address"
                required
                />
                <button type="submit" className="w-full sm:w-auto bg-blue-900 text-white font-semibold px-6 py-2 rounded-sm hover:bg-black transition-colors duration-200">
                    Subscribe
                </button>
            </form>
            <p className="text-xs text-gray-500 mt-4">
                You can unsubscribe at any time. We respect your privacy and will not share your information. View our <a href="#" className="underline">Privacy Policy</a>.
            </p>
        </div>
      )}
    </ContentSection>
  );
};

export default SubscriptionCenterContent;