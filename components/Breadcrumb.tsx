// components/Breadcrumb.tsx
import React from 'react';
import { View } from '../types';

interface BreadcrumbProps {
  path: { label: string; view?: View }[];
  setActiveView: (view: View) => void;
  onNavigateHome?: () => void;
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ path, setActiveView, onNavigateHome }) => {
  return (
    <nav aria-label="breadcrumb" className="mb-6 text-base">
      <ol className="flex items-center flex-wrap gap-y-1 text-gray-600">
        {path.map((item, index) => (
          <li key={index} className="flex items-center">
            {item.view && index < path.length - 1 ? (
              <button
                onClick={() => {
                  if (item.view === View.Home && onNavigateHome) {
                    onNavigateHome();
                  } else {
                    setActiveView(item.view!);
                  }
                }}
                className="hover:underline hover:text-black"
              >
                {item.label}
              </button>
            ) : (
              <span className="font-semibold text-gray-800">{item.label}</span>
            )}
            {index < path.length - 1 && (
              <span className="mx-2" aria-hidden="true">&rarr;</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;