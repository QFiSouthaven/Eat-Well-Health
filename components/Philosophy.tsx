import React from 'react';

const philosophyTopics = [
    { title: "Pleasure Without Guilt", content: "Learn to savor every bite. Mindful eating helps you enjoy your food more fully and recognize your body's signals of fullness, leading to greater satisfaction with smaller portions." },
    { title: "Social Eating Tips", content: "Don't let dietary needs isolate you. Plan ahead: check menus online, call restaurants about accommodations, or eat a small, safe snack before you go so you're not overly hungry." },
    { title: "Mindful Eating Exercises", content: "Before eating, take three deep breaths. Notice the colors, smells, and textures of your food. Chew slowly and put your fork down between bites. This enhances digestion and enjoyment." },
    { title: "Food Joy Journaling", content: "Keep a journal of positive food experiences. Note meals that made you feel energetic, happy, and comfortable. This shifts the focus from what you 'can't' eat to what makes you thrive." },
    { title: "Substitution Cheat Sheet", content: "Craving something sweet? Try baked apples with cinnamon instead of sugary pie. Want something savory? Roasted chickpeas can replace salty chips. Find healthy swaps that satisfy." },
    { title: "Success Stories", content: "Read testimonials from others on a similar journey. Seeing how they've successfully navigated challenges and found joy in their new lifestyle can be incredibly motivating and inspiring." }
];

const PhilosophyCard = ({ title, content }: { title: string, content: string }) => (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow transform hover:-translate-y-1">
        <h3 className="text-xl font-bold text-secondary mb-2">{title}</h3>
        <p className="text-text-secondary">{content}</p>
    </div>
);


const Philosophy = () => {
    return (
        <div className="p-4 md:p-6">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-text-primary">Happy Eating Philosophy</h2>
                <p className="text-text-secondary mt-2">Embrace a joyful and sustainable relationship with food.</p>
            </div>
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Fix: Used spread syntax for props to resolve the type error related to the 'key' prop. */}
                {philosophyTopics.map(topic => (
                    <PhilosophyCard key={topic.title} {...topic} />
                ))}
            </div>
        </div>
    );
};

export default Philosophy;