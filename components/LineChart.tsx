import React from 'react';

const LineChart: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[220px] border border-gray-200 bg-gray-50/50 p-4 relative">
      <svg width="100%" height="100%" viewBox="0 0 300 150" preserveAspectRatio="none">
        {/* Grid lines */}
        {[30, 60, 90, 120].map(y => (
          <line key={y} x1="0" y1={y} x2="300" y2={y} stroke="#e5e7eb" strokeWidth="1" />
        ))}
        {/* Data line */}
        <polyline
          fill="none"
          stroke="#1e3a8a"
          strokeWidth="2"
          points="0,130 50,100 100,110 150,80 200,60 250,40 300,20"
        />
      </svg>
      <div className="absolute bottom-2 left-4 text-xs text-gray-500">1Y Ago</div>
      <div className="absolute bottom-2 right-4 text-xs text-gray-500">Today</div>
    </div>
  );
};

export default LineChart;
