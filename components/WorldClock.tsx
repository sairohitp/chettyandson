// components/WorldClock.tsx
import React, { useState, useEffect } from 'react';
import ContentSection from './ContentSection';

const useWorldTime = (timezone: string) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);

  const timeOptions: Intl.DateTimeFormatOptions = {
    timeZone: timezone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  };
  const timeString = new Intl.DateTimeFormat('en-GB', timeOptions).format(currentTime);

  const tzOptions: Intl.DateTimeFormatOptions = {
    timeZone: timezone,
    timeZoneName: 'short',
  };
  const tzString = new Intl.DateTimeFormat('en-US', tzOptions).formatToParts(currentTime).find(part => part.type === 'timeZoneName')?.value || '';
  
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    weekday: 'short',
    hour: 'numeric',
    hour12: false,
  }).formatToParts(currentTime);
  
  const getPart = (type: string) => parts.find(p => p.type === type)?.value;

  const dayOfWeek = getPart('weekday');
  const hour = parseInt(getPart('hour') || '0', 10);

  const officeDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const isWeekday = officeDays.includes(dayOfWeek || '');
  const isWorkHour = hour >= 9 && hour < 17; // 9:00 AM to 4:59 PM

  const isOfficeHours = isWeekday && isWorkHour;

  return { timeString, tzString, isOfficeHours, dayOfWeek };
};

interface ClockItemProps {
  city: string;
  timezone: string;
}

const ClockItem: React.FC<ClockItemProps> = ({ city, timezone }) => {
  const { timeString, tzString, isOfficeHours, dayOfWeek } = useWorldTime(timezone);
  
  const statusText = isOfficeHours ? "Open" : "Closed";
  const statusColorClass = isOfficeHours ? 'text-green-700' : 'text-red-700';
  const dotColorClass = isOfficeHours ? 'bg-green-500' : 'bg-red-500';

  return (
    <div className="p-4 border border-gray-200 bg-white text-center rounded-sm shadow-sm">
      <div className="flex items-center justify-center gap-x-2">
         <div 
            className={`w-2 h-2 rounded-full ${dotColorClass}`}
            title={statusText}
         ></div>
        <h4 className={`font-semibold text-sm uppercase ${statusColorClass}`}>{city}</h4>
      </div>
      <p className="text-2xl font-mono mt-3">{timeString}</p>
      <p className={`text-xs font-semibold mt-1 ${statusColorClass}`}>{statusText}</p>
      <p className="text-xs text-gray-500 mt-1 font-mono">{dayOfWeek}, {tzString}</p>
    </div>
  );
};


const WorldClock: React.FC = () => {
  const offices = [
    { city: 'NYC', timezone: 'America/New_York' },
    { city: 'London', timezone: 'Europe/London' },
    { city: 'Dubai', timezone: 'Asia/Dubai' },
    { city: 'Singapore', timezone: 'Asia/Singapore' },
    { city: 'Mumbai', timezone: 'Asia/Kolkata' },
    { city: 'Sydney', timezone: 'Australia/Sydney' },
  ];
  
  return (
    <ContentSection title="Global Presence">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {offices.map(office => (
          <ClockItem key={office.city} city={office.city} timezone={office.timezone} />
        ))}
      </div>
    </ContentSection>
  );
};

export default WorldClock;