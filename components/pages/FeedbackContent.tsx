import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const FeedbackContent: React.FC = () => {
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <ContentSection title={View.Feedback}>
      <p className="mb-8 text-gray-700">
        We value your input and are always looking for ways to improve our website and services. Please use the form below to share your feedback, suggestions, or comments with us.
      </p>
      
      {submitted ? (
        <div className="p-6 bg-green-50 border border-green-200 text-center">
            <h3 className="text-green-800">Thank You!</h3>
            <p className="mt-2 text-gray-700">Your feedback has been submitted successfully. We appreciate you taking the time to help us improve.</p>
        </div>
      ) : (
        <div className="p-6 border border-gray-200 bg-gray-50/50">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="feedback-type" className="block text-base font-semibold mb-2">Feedback Type</label>
                    <select
                        id="feedback-type"
                        className="text-base w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-900"
                        required
                    >
                        <option>General Comment</option>
                        <option>Suggestion for Improvement</option>
                        <option>Report a Website Issue</option>
                        <option>Praise</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="feedback-details" className="block text-base font-semibold mb-2">Your Feedback</label>
                    <textarea
                        id="feedback-details"
                        rows={6}
                        className="text-base w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-900"
                        placeholder="Please provide your detailed feedback here."
                        required
                    />
                </div>
                <button type="submit" className="w-full sm:w-auto bg-blue-900 text-white font-semibold px-6 py-2 rounded-sm hover:bg-black transition-colors duration-200">
                    Submit Feedback
                </button>
            </form>
        </div>
      )}
    </ContentSection>
  );
};

export default FeedbackContent;