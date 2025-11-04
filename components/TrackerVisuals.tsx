
import React, { useState, useEffect } from 'react';
import { DailyLog } from '../types';
import { analyzeTrackerData } from '../services/geminiService';
import Spinner from './Spinner';

interface TrackerVisualsProps {
    logs: DailyLog[];
}

const TrackerVisuals: React.FC<TrackerVisualsProps> = ({ logs }) => {
    const [insights, setInsights] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const recentLogs = logs.slice(-7); // Get last 7 days

    const handleAnalyze = async () => {
        if (recentLogs.length < 2) {
            setInsights("Log at least two days of data to get AI-powered insights.");
            return;
        }
        setIsLoading(true);
        setError('');
        try {
            const result = await analyzeTrackerData(recentLogs);
            setInsights(result);
        } catch (err) {
            console.error("Error analyzing tracker data:", err);
            setError("Sorry, there was an issue getting your insights. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        // Automatically generate insights when logs change.
        if (recentLogs.length >= 2) {
            handleAnalyze();
        } else if (recentLogs.length > 0) {
             setInsights("Log at least two days of data to get AI-powered insights.");
        } else {
             setInsights("Start logging your daily data to see trends and insights here.");
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [logs]);

    const getSymptomFrequency = () => {
        const counts: { [key: string]: number } = { heartburn: 0, reflux: 0, bloating: 0, fatigue: 0 };
        recentLogs.forEach(log => {
            for (const symptom in log.symptoms) {
                if (log.symptoms[symptom as keyof typeof log.symptoms]) {
                    counts[symptom]++;
                }
            }
        });
        return Object.entries(counts).sort((a, b) => b[1] - a[1]);
    };
    
    const symptomFrequency = getSymptomFrequency();

    return (
        <div className="space-y-6">
            <div>
                <h4 className="font-semibold text-text-secondary mb-2">Symptom Frequency (Last 7 Days)</h4>
                {recentLogs.length > 0 ? (
                    <div className="space-y-2">
                    {symptomFrequency.map(([symptom, count]) => (
                        <div key={symptom} className="flex items-center">
                            <span className="w-24 capitalize">{symptom}</span>
                            <div className="w-full bg-base-200 rounded-full h-4">
                                <div 
                                    className="bg-secondary h-4 rounded-full" 
                                    style={{ width: `${(count / recentLogs.length) * 100}%` }}
                                ></div>
                            </div>
                            <span className="w-10 text-right text-sm">{count}</span>
                        </div>
                    ))}
                    </div>
                ) : (
                    <p className="text-sm text-text-secondary">No data logged yet.</p>
                )}
            </div>

            <div className="bg-primary/10 p-4 rounded-lg">
                 <h4 className="font-semibold text-text-secondary mb-2">AI-Powered Insights</h4>
                 {isLoading && <Spinner />}
                 {error && <p className="text-red-500 text-sm">{error}</p>}
                 {!isLoading && !error && (
                     <div className="text-text-secondary text-sm whitespace-pre-wrap">{insights}</div>
                 )}
                 <button 
                    onClick={handleAnalyze}
                    disabled={isLoading || recentLogs.length < 2}
                    className="mt-4 text-sm bg-primary text-white py-1 px-3 rounded-md hover:bg-primary-focus disabled:bg-gray-400"
                >
                    {isLoading ? 'Analyzing...' : 'Re-analyze Data'}
                </button>
            </div>
        </div>
    );
};

export default TrackerVisuals;
