// components/HoursStatus.tsx
import React, { useState, useEffect } from 'react';
import ContentSection from './ContentSection';

type OverallStatus = 'green' | 'yellow' | 'red';

// Custom hook to provide all time and status details for a location
const useLocationDetails = (
  timezone: string,
  officeStart: { h: number; m: number }, officeEnd: { h: number; m: number }, officeDays: string[],
  marketStart: { h: number; m: number }, marketEnd: { h: number; m: number }, marketDays: string[]
) => {
  const [details, setDetails] = useState({
    timeString: '00:00:00',
    isOfficeOpen: false,
    isMarketOpen: false,
    overallStatus: 'red' as OverallStatus,
  });

  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      
      const timeOptions: Intl.DateTimeFormatOptions = { timeZone: timezone, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
      const newTimeString = new Intl.DateTimeFormat('en-GB', timeOptions).format(now);

      const parts = new Intl.DateTimeFormat('en-US', { timeZone: timezone, weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(now);
      const getPart = (type: Intl.DateTimeFormatPartTypes) => parts.find(p => p.type === type)?.value || '';

      const dayOfWeek = getPart('weekday');
      const currentHour = parseInt(getPart('hour').replace('24', '0'), 10);
      const currentMinute = parseInt(getPart('minute'), 10);
      const currentTimeInMinutes = currentHour * 60 + currentMinute;

      const isTimeInWindow = (start: {h: number, m: number}, end: {h: number, m: number}) => {
        const startTimeInMinutes = start.h * 60 + start.m;
        const endTimeInMinutes = end.h * 60 + end.m;
        return currentTimeInMinutes >= startTimeInMinutes && currentTimeInMinutes < endTimeInMinutes;
      };

      const newIsOfficeOpen = officeDays.includes(dayOfWeek) && isTimeInWindow(officeStart, officeEnd);
      const newIsMarketOpen = marketDays.includes(dayOfWeek) && isTimeInWindow(marketStart, marketEnd);

      let newOverallStatus: OverallStatus = 'red';
      if (newIsOfficeOpen && newIsMarketOpen) {
        newOverallStatus = 'green';
      } else if (newIsOfficeOpen || newIsMarketOpen) {
        newOverallStatus = 'yellow';
      }

      setDetails({
        timeString: newTimeString,
        isOfficeOpen: newIsOfficeOpen,
        isMarketOpen: newIsMarketOpen,
        overallStatus: newOverallStatus,
      });
    };

    checkStatus();
    const timerId = setInterval(checkStatus, 1000);
    return () => clearInterval(timerId);
  }, [timezone, officeStart, officeEnd, officeDays, marketStart, marketEnd, marketDays]);

  return details;
};

// A single row for displaying status
const StatusRow: React.FC<{ title: string; timeRange: string; isOpen: boolean; }> = ({ title, timeRange, isOpen }) => {
  const statusText = isOpen ? "Open" : "Closed";
  const dotColorClass = isOpen ? 'bg-green-500' : 'bg-red-500';
  const textColorClass = isOpen ? 'text-green-700' : 'text-red-700';

  return (
    <div className="flex items-center justify-between text-base py-2 border-b border-gray-100 last:border-b-0">
      <div>
        <p className="font-semibold text-gray-800">{title}</p>
        <p className="text-sm text-gray-500 font-mono">{timeRange}</p>
      </div>
      <div className="flex items-center gap-2">
        <div className={`w-2.5 h-2.5 rounded-full ${dotColorClass}`}></div>
        <span className={`font-semibold ${textColorClass}`}>{statusText}</span>
      </div>
    </div>
  );
};

// A card for each city
const StatusCard: React.FC<{
  city: string;
  timezone: string;
  exchange: string;
  marketDays: string[];
  marketStart: { h: number; m: number };
  marketEnd: { h: number; m: number };
  isSelected: boolean;
  onSelect: () => void;
}> = ({ city, timezone, exchange, marketDays, marketStart, marketEnd, isSelected, onSelect }) => {

  const officeDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const officeStart = { h: 9, m: 0 };
  const officeEnd = { h: 21, m: 0 };

  const { timeString, isOfficeOpen, isMarketOpen, overallStatus } = useLocationDetails(
    timezone, officeStart, officeEnd, officeDays, marketStart, marketEnd, marketDays
  );

  const formatTime = (time: {h: number, m: number}) => `${String(time.h).padStart(2, '0')}:${String(time.m).padStart(2, '0')}`;
  
  const overallStatusColor = {
    green: 'bg-green-500',
    yellow: 'bg-yellow-500',
    red: 'bg-red-500',
  }[overallStatus];
  
  const selectionClasses = isSelected 
    ? 'border-blue-900 ring-2 ring-blue-900/50 shadow-lg' 
    : 'border-gray-200 shadow-sm hover:shadow-md hover:border-gray-300';

  return (
    <button
      onClick={onSelect}
      className={`p-4 bg-white border rounded-sm flex flex-col text-left w-full transition-all duration-200 ${selectionClasses}`}
      aria-pressed={isSelected}
    >
      <div className="flex items-center justify-center gap-2 pb-2 border-b border-gray-200">
        <div className={`w-3 h-3 rounded-full ${overallStatusColor}`}></div>
        <h4 className="font-bold text-lg">{city}</h4>
      </div>
      <div className="text-center">
        <p className="text-2xl font-mono mt-3">{timeString}</p>
      </div>
      <div className="mt-2 flex-grow flex flex-col justify-center">
        <StatusRow title="Office Hours" timeRange={`${formatTime(officeStart)} - ${formatTime(officeEnd)}`} isOpen={isOfficeOpen} />
        <StatusRow title={`Market Hours (${exchange})`} timeRange={`${formatTime(marketStart)} - ${formatTime(marketEnd)}`} isOpen={isMarketOpen} />
      </div>
    </button>
  );
};


interface HoursStatusProps {
  selectedCity: string;
  onSelectCity: (city: string) => void;
}

const HoursStatus: React.FC<HoursStatusProps> = ({ selectedCity, onSelectCity }) => {
  const locations = [
    { city: 'NYC', timezone: 'America/New_York', exchange: 'NYSE', marketDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], marketStart: { h: 9, m: 30 }, marketEnd: { h: 16, m: 0 } },
    { city: 'London', timezone: 'Europe/London', exchange: 'LSE', marketDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], marketStart: { h: 8, m: 0 }, marketEnd: { h: 16, m: 30 } },
    { city: 'Dubai', timezone: 'Asia/Dubai', exchange: 'DFM', marketDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], marketStart: { h: 10, m: 0 }, marketEnd: { h: 15, m: 0 } },
    { city: 'Singapore', timezone: 'Asia/Singapore', exchange: 'SGX', marketDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], marketStart: { h: 9, m: 0 }, marketEnd: { h: 17, m: 0 } },
    { city: 'Mumbai', timezone: 'Asia/Kolkata', exchange: 'NSE', marketDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], marketStart: { h: 9, m: 15 }, marketEnd: { h: 15, m: 30 } },
    { city: 'Sydney', timezone: 'Australia/Sydney', exchange: 'ASX', marketDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], marketStart: { h: 10, m: 0 }, marketEnd: { h: 16, m: 0 } },
  ];

  return (
    <ContentSection title="Global Operations">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {locations.map(loc => (
          <StatusCard
            key={loc.city}
            {...loc}
            isSelected={selectedCity === loc.city}
            onSelect={() => onSelectCity(loc.city)}
          />
        ))}
      </div>
      <p className="text-xs text-gray-500 mt-4 text-right">
        All hours are displayed in local time. Market hours reflect the standard trading session for the primary exchange.
      </p>
    </ContentSection>
  );
};

export default HoursStatus;