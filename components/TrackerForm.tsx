
import React, { useState, useEffect } from 'react';
import { DailyLog, SymptomLog } from '../types';

interface TrackerFormProps {
    log?: DailyLog;
    onSave: (log: DailyLog) => void;
    date: string;
}

const initialSymptoms: SymptomLog = { heartburn: false, reflux: false, bloating: false, fatigue: false };

const TrackerForm: React.FC<TrackerFormProps> = ({ log, onSave, date }) => {
    const [meals, setMeals] = useState<{ time: string; content: string }[]>([{ time: '08:00', content: '' }]);
    const [bloodGlucose, setBloodGlucose] = useState<number | undefined>(undefined);
    const [symptoms, setSymptoms] = useState<SymptomLog>(initialSymptoms);
    const [energyLevel, setEnergyLevel] = useState<number>(5);
    const [mood, setMood] = useState<number>(5);
    const [sleepQuality, setSleepQuality] = useState<'poor' | 'fair' | 'good' | 'excellent'>('fair');
    const [notes, setNotes] = useState<string>('');

    useEffect(() => {
        if (log) {
            setMeals(log.meals.length > 0 ? log.meals : [{ time: '08:00', content: '' }]);
            setBloodGlucose(log.bloodGlucose);
            setSymptoms(log.symptoms);
            setEnergyLevel(log.energyLevel);
            setMood(log.mood);
            setSleepQuality(log.sleepQuality);
            setNotes(log.notes || '');
        } else {
            // Reset form when date changes to a day with no log
            setMeals([{ time: '08:00', content: '' }]);
            setBloodGlucose(undefined);
            setSymptoms(initialSymptoms);
            setEnergyLevel(5);
            setMood(5);
            setSleepQuality('fair');
            setNotes('');
        }
    }, [log, date]);

    const handleMealChange = (index: number, field: 'time' | 'content', value: string) => {
        const newMeals = [...meals];
        newMeals[index] = { ...newMeals[index], [field]: value };
        setMeals(newMeals);
    };

    const addMeal = () => {
        setMeals([...meals, { time: '12:00', content: '' }]);
    };

    const removeMeal = (index: number) => {
        setMeals(meals.filter((_, i) => i !== index));
    };
    
    const handleSymptomChange = (symptom: keyof SymptomLog) => {
        setSymptoms(prev => ({ ...prev, [symptom]: !prev[symptom] }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newLog: DailyLog = {
            id: date,
            meals: meals.filter(m => m.content.trim() !== ''),
            bloodGlucose,
            symptoms,
            energyLevel,
            mood,
            sleepQuality,
            notes,
        };
        onSave(newLog);
        alert('Log saved!');
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Meals */}
            <div>
                <label className="block font-semibold text-text-secondary mb-2">Meals</label>
                {meals.map((meal, index) => (
                    <div key={index} className="flex gap-2 mb-2 items-center">
                        <input type="time" value={meal.time} onChange={(e) => handleMealChange(index, 'time', e.target.value)} className="p-2 bg-base-200 text-text-primary border border-base-300 rounded-md w-1/4 focus:outline-none focus:ring-2 focus:ring-primary"/>
                        <input type="text" placeholder="What did you eat?" value={meal.content} onChange={(e) => handleMealChange(index, 'content', e.target.value)} className="p-2 bg-base-200 text-text-primary border border-base-300 rounded-md flex-grow focus:outline-none focus:ring-2 focus:ring-primary"/>
                        <button type="button" onClick={() => removeMeal(index)} className="text-red-500 hover:text-red-700 p-2">&times;</button>
                    </div>
                ))}
                <button type="button" onClick={addMeal} className="text-sm text-primary hover:underline">+ Add Meal</button>
            </div>

            {/* Blood Glucose */}
            <div>
                <label htmlFor="glucose" className="block font-semibold text-text-secondary mb-1">Blood Glucose (mg/dL)</label>
                <input id="glucose" type="number" placeholder="e.g., 110" value={bloodGlucose || ''} onChange={(e) => setBloodGlucose(e.target.value ? parseInt(e.target.value) : undefined)} className="w-full p-2 bg-base-200 text-text-primary border border-base-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"/>
            </div>

            {/* Symptoms */}
            <div>
                <label className="block font-semibold text-text-secondary mb-2">Symptoms</label>
                <div className="flex flex-wrap gap-2">
                    {Object.keys(symptoms).map((symptom) => (
                        <button type="button" key={symptom} onClick={() => handleSymptomChange(symptom as keyof SymptomLog)} className={`px-3 py-1 rounded-full text-sm transition-colors ${symptoms[symptom as keyof SymptomLog] ? 'bg-secondary text-white' : 'bg-base-300'}`}>
                            {symptom.charAt(0).toUpperCase() + symptom.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            {/* Sliders */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="energy" className="block font-semibold text-text-secondary mb-1">Energy Level: {energyLevel}</label>
                    <input id="energy" type="range" min="1" max="10" value={energyLevel} onChange={(e) => setEnergyLevel(parseInt(e.target.value))} className="w-full"/>
                </div>
                <div>
                    <label htmlFor="mood" className="block font-semibold text-text-secondary mb-1">Mood: {mood}</label>
                    <input id="mood" type="range" min="1" max="10" value={mood} onChange={(e) => setMood(parseInt(e.target.value))} className="w-full"/>
                </div>
            </div>

            {/* Sleep Quality */}
            <div>
                <label className="block font-semibold text-text-secondary mb-2">Sleep Quality</label>
                <div className="flex gap-2">
                    {(['poor', 'fair', 'good', 'excellent'] as const).map(q => (
                         <button type="button" key={q} onClick={() => setSleepQuality(q)} className={`px-3 py-1 rounded-full text-sm transition-colors ${sleepQuality === q ? 'bg-secondary text-white' : 'bg-base-300'}`}>
                            {q.charAt(0).toUpperCase() + q.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

             {/* Notes */}
             <div>
                <label htmlFor="notes" className="block font-semibold text-text-secondary mb-1">Notes</label>
                <textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full p-2 bg-base-200 text-text-primary border border-base-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary" rows={3}></textarea>
            </div>

            <button type="submit" className="w-full bg-primary hover:bg-primary-focus text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300">Save Log</button>
        </form>
    );
};

export default TrackerForm;