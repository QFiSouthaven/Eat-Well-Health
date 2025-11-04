import React, { useState } from 'react';

// Fix: Defined props with an interface for better readability and to resolve a potential type inference issue.
interface AccordionItemProps {
    title: string;
    children: React.ReactNode;
}

const AccordionItem = ({ title, children }: AccordionItemProps) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full text-left p-4 focus:outline-none flex justify-between items-center"
            >
                <span className="text-lg font-semibold text-text-primary">{title}</span>
                <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>▼</span>
            </button>
            {isOpen && <div className="p-4 bg-base-100 text-text-secondary">{children}</div>}
        </div>
    );
};

const LifestyleGuide = () => {
    const herniaPractices = [
        "Eat sitting upright and stay upright for at least 3 hours post-meal.",
        "Consume small, frequent portions to avoid pressure on the stomach.",
        "Chew food slowly and thoroughly, aiming for 20-30 chews per bite.",
        "Avoid wearing tight clothing around your waist.",
        "Elevate the head of your bed by 6-8 inches while sleeping.",
        "Have your last meal 3-4 hours before bedtime.",
    ];

    const sugarManagement = [
        "Always pair carbohydrates with a source of protein or healthy fat to slow sugar absorption.",
        "Monitor post-meal glucose patterns to understand how different foods affect you.",
        "Eat every 3-4 hours to maintain stable blood sugar levels.",
        "Aim for at least 64oz (about 2 liters) of water daily for optimal hydration.",
    ];

    return (
        <div className="p-4 md:p-6">
            <div className="text-center mb-6">
                <h2 className="text-3xl font-bold text-text-primary">Eating Lifestyle Guide</h2>
                <p className="text-text-secondary mt-2">Simple, powerful habits for a healthier you.</p>
            </div>
            <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
                <AccordionItem title="Hiatal Hernia Best Practices">
                    <ul className="list-disc list-inside space-y-2">
                        {herniaPractices.map((item, index) => <li key={index}>{item}</li>)}
                    </ul>
                </AccordionItem>
                <AccordionItem title="Blood Sugar Management">
                    <ul className="list-disc list-inside space-y-2">
                        {sugarManagement.map((item, index) => <li key={index}>{item}</li>)}
                    </ul>
                </AccordionItem>
            </div>
        </div>
    );
};

export default LifestyleGuide;