import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

const SettingItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
    <div className="flex justify-between items-center border-b border-gray-100 py-3">
        <span className="text-gray-700 font-semibold">{label}</span>
        <span className="font-sans text-right">{value}</span>
    </div>
);

const SettingsContent: React.FC = () => {
  return (
    <ContentSection title={View.Settings}>
        <p className="mb-8 text-gray-700">
            This page provides information about the current display settings for the website. At this time, customization is not available.
        </p>
        <div className="p-6 border border-gray-200 bg-gray-50/50">
            <h3 className="mb-4">Current Configuration</h3>
            <div className="text-base space-y-2">
                <SettingItem label="Region" value="Global" />
                <SettingItem label="Language" value="English (US)" />
                <SettingItem label="Timezone" value="Coordinated Universal Time (UTC)" />
                <SettingItem label="Currency" value="Indian Rupee (₹) & U.S. Dollar ($)" />
            </div>
             <p className="text-xs text-gray-500 mt-6">
                The website is currently presented for a global audience with financial figures primarily in Indian Rupees (₹) or U.S. Dollars ($) as specified. Future updates may allow for regional customization.
            </p>
        </div>
    </ContentSection>
  );
};

export default SettingsContent;