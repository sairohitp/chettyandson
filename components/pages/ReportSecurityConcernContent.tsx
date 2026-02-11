import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const ReportSecurityConcernContent: React.FC = () => {
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <ContentSection title={View.ReportSecurityConcern}>
      <p className="mb-8 text-gray-700">
        We take the security of our systems and data seriously. If you are a security researcher or user who has discovered a potential security vulnerability in any of our systems, we appreciate your help in disclosing it to us in a responsible manner.
      </p>
      
      {submitted ? (
        <div className="p-6 bg-green-50 border border-green-200 text-center">
            <h3 className="text-green-800">Report Received</h3>
            <p className="mt-2 text-gray-700">Thank you for your submission. Our security team will review the information and take appropriate action. We appreciate your contribution to the security of our platform.</p>
        </div>
      ) : (
        <div className="p-6 border border-gray-200 bg-gray-50/50">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="concern-type" className="block text-base font-semibold mb-2">Nature of Concern</label>
                    <input
                        id="concern-type"
                        type="text"
                        className="text-base w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-900"
                        placeholder="e.g., Cross-Site Scripting, Data Exposure"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="concern-details" className="block text-base font-semibold mb-2">Detailed Description</label>
                    <textarea
                        id="concern-details"
                        rows={6}
                        className="text-base w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-900"
                        placeholder="Please provide a detailed description of the vulnerability, including steps to reproduce it."
                        required
                    />
                </div>
                <button type="submit" className="w-full sm:w-auto bg-blue-900 text-white font-semibold px-6 py-2 rounded-sm hover:bg-black transition-colors duration-200">
                    Submit Report
                </button>
            </form>
            <p className="text-xs text-gray-500 mt-4">
                Please do not include any sensitive personal information in your report. All submissions are treated with confidentiality.
            </p>
        </div>
      )}
    </ContentSection>
  );
};

export default ReportSecurityConcernContent;