import React from 'react';

interface ContentSectionProps {
  title: string;
  children: React.ReactNode;
  id?: string;
}

const ContentSection: React.FC<ContentSectionProps> = ({ title, children, id }) => {
  return (
    <section id={id} className="w-full">
      <h2 className="border-b border-gray-200 pb-3 mb-6">{title}</h2>
      <div className="text-base leading-relaxed space-y-4">
        {children}
      </div>
    </section>
  );
};

export default ContentSection;