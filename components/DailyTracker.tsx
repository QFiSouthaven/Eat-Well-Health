
import React, { useState } from 'react';
import { DailyLog } from '../types';
import useLocalStorage from '../hooks/useLocalStorage';
import TrackerForm from './TrackerForm';
import TrackerVisuals from './TrackerVisuals';

const DailyTracker: React.FC = () => {
  const [logs, setLogs] = useLocalStorage<DailyLog[]>('dailyLogs', []);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSaveLog = (log: DailyLog) => {
    const existingIndex = logs.findIndex(l => l.id === log.id);
    if (existingIndex > -1) {
      const updatedLogs = [...logs];
      updatedLogs[existingIndex] = log;
      setLogs(updatedLogs);
    } else {
      setLogs([...logs, log].sort((a, b) => new Date(a.id).getTime() - new Date(b.id).getTime()));
    }
  };
  
  const selectedLog = logs.find(log => log.id === selectedDate);

  return (
    <div className="p-4 md:p-6 space-y-8">
       <div className="text-center">
          <h2 className="text-3xl font-bold text-text-primary">Daily Wellness Tracker</h2>
          <p className="text-text-secondary mt-2">Log your journey to see your progress and gain insights.</p>
      </div>
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-base-200 p-6 rounded-lg shadow-md">
           <h3 className="text-xl font-bold mb-4 text-text-primary">Log for {selectedDate}</h3>
           <input
             type="date"
             value={selectedDate}
             onChange={(e) => setSelectedDate(e.target.value)}
             className="w-full p-2 bg-base-200 text-text-primary border border-base-300 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          <TrackerForm log={selectedLog} onSave={handleSaveLog} date={selectedDate} />
        </div>
        <div className="bg-base-200 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold mb-4 text-text-primary">Your Week at a Glance</h3>
            <TrackerVisuals logs={logs} />
        </div>
      </div>
    </div>
  );
};

export default DailyTracker;