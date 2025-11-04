import React, { useState, useCallback, useEffect } from 'react';
import { generateLocalMealPlan } from '../data/mealPlannerLogic';
import { MealPlan } from '../types';
import RecipeModal from './RecipeModal';

const MealCard = ({ title, mealName, onClick }: { title: string; mealName: string; onClick: () => void }) => (
    <div className="bg-white p-4 rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-shadow" onClick={onClick}>
        <h3 className="font-bold text-lg text-primary">{title}</h3>
        <p className="text-text-secondary">{mealName}</p>
    </div>
);

const MealPlanner = () => {
    const [mealPlan, setMealPlan] = useState<MealPlan | null>(null);
    const [selectedMeal, setSelectedMeal] = useState<string | null>(null);

    const handleGeneratePlan = useCallback(() => {
        try {
            const plan = generateLocalMealPlan();
            setMealPlan(plan);
        } catch (err) {
            console.error(err);
            // Optionally, set an error state to show in the UI
        }
    }, []);
    
    // Generate a plan on initial component load
    useEffect(() => {
        handleGeneratePlan();
    }, [handleGeneratePlan]);

    return (
        <div className="p-4 md:p-6 space-y-6">
            <div className="text-center">
                <h2 className="text-3xl font-bold text-text-primary">Your Daily Meal Plan</h2>
                <p className="text-text-secondary mt-2">A personalized plan for balanced blood sugar and digestive comfort.</p>
                <button
                    onClick={handleGeneratePlan}
                    className="mt-4 bg-primary hover:bg-primary-focus text-white font-bold py-2 px-6 rounded-full transition-colors duration-300"
                >
                    Generate New Plan
                </button>
            </div>
            
            {mealPlan ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in-up">
                    {mealPlan.breakfast && <MealCard title={`Breakfast (${mealPlan.breakfast.time})`} mealName={mealPlan.breakfast.name} onClick={() => setSelectedMeal(mealPlan.breakfast.name)} />}
                    {mealPlan.morning_snack && <MealCard title={`Morning Snack (${mealPlan.morning_snack.time})`} mealName={mealPlan.morning_snack.name} onClick={() => setSelectedMeal(mealPlan.morning_snack.name)} />}
                    {mealPlan.lunch && <MealCard title={`Lunch (${mealPlan.lunch.time})`} mealName={mealPlan.lunch.name} onClick={() => setSelectedMeal(mealPlan.lunch.name)} />}
                    {mealPlan.afternoon_snack && <MealCard title={`Afternoon Snack (${mealPlan.afternoon_snack.time})`} mealName={mealPlan.afternoon_snack.name} onClick={() => setSelectedMeal(mealPlan.afternoon_snack.name)} />}
                    {mealPlan.dinner && <MealCard title={`Dinner (${mealPlan.dinner.time})`} mealName={mealPlan.dinner.name} onClick={() => setSelectedMeal(mealPlan.dinner.name)} />}
                    {mealPlan.evening_snack && <MealCard title={`Evening Snack (${mealPlan.evening_snack.time})`} mealName={mealPlan.evening_snack.name} onClick={() => setSelectedMeal(mealPlan.evening_snack.name)} />}
                </div>
            ) : (
                 <div className="text-center bg-white p-8 rounded-lg shadow">
                    <p className="text-text-secondary">Click "Generate New Plan" to create your personalized meal guide for the day.</p>
                </div>
            )}

            {selectedMeal && <RecipeModal mealName={selectedMeal} onClose={() => setSelectedMeal(null)} />}
        </div>
    );
};

export default MealPlanner;
