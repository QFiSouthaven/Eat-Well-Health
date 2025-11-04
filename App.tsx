import React, { useState } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import DisclaimerModal from './components/DisclaimerModal';
import MealPlanner from './components/MealPlanner';
import LifestyleGuide from './components/LifestyleGuide';
import DailyTracker from './components/DailyTracker';
import GeminiAssistant from './components/GeminiAssistant';
import { CalendarIcon, ChartBarIcon, BookOpenIcon, ChatBubbleOvalLeftEllipsisIcon } from './components/Icons';

type Tab = 'planner' | 'tracker' | 'assistant' | 'guide';

const App: React.FC = () => {
    const [disclaimerAccepted, setDisclaimerAccepted] = useLocalStorage<boolean>('disclaimerAccepted', false);
    const [activeTab, setActiveTab] = useState<Tab>('planner');

    const handleAcceptDisclaimer = () => {
        setDisclaimerAccepted(true);
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'planner':
                return <MealPlanner />;
            case 'tracker':
                return <DailyTracker />;
            case 'assistant':
                return <GeminiAssistant />;
            case 'guide':
                return <LifestyleGuide />;
            default:
                return <MealPlanner />;
        }
    };
    
    const NavItem = ({ tabName, icon, label }: { tabName: Tab, icon: React.ReactNode, label: string }) => {
        const isActive = activeTab === tabName;
        return (
            <button
                onClick={() => setActiveTab(tabName)}
                className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-300 ${isActive ? 'text-primary' : 'text-text-secondary hover:text-primary'}`}
            >
                {icon}
                <span className="text-xs mt-1">{label}</span>
            </button>
        );
    };

    return (
        <div className="min-h-screen flex flex-col">
            {!disclaimerAccepted && <DisclaimerModal onAccept={handleAcceptDisclaimer} />}
            
            <header className="bg-white shadow-md p-4 sticky top-0 z-10">
                <div className="max-w-6xl mx-auto text-center">
                    <h1 className="text-2xl md:text-3xl font-bold text-primary">Eat Well, Live Happy</h1>
                </div>
            </header>

            <main className="flex-grow bg-base-100 pb-20">
                {disclaimerAccepted && renderContent()}
            </main>

            <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-base-300 shadow-up flex justify-around z-10">
                <NavItem tabName="planner" icon={<CalendarIcon className="h-6 w-6" />} label="Planner" />
                <NavItem tabName="tracker" icon={<ChartBarIcon className="h-6 w-6" />} label="Tracker" />
                <NavItem tabName="assistant" icon={<ChatBubbleOvalLeftEllipsisIcon className="h-6 w-6" />} label="Assistant" />
                <NavItem tabName="guide" icon={<BookOpenIcon className="h-6 w-6" />} label="Guide" />
            </nav>
        </div>
    );
};

export default App;
