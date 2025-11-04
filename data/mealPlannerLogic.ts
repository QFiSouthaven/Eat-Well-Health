import { Recipe, MealPlan } from '../types';
import { recipes } from './recipes';

const getRandomItem = <T>(arr: T[]): T => {
    if (arr.length === 0) {
        throw new Error("Cannot get random item from an empty array.");
    }
    return arr[Math.floor(Math.random() * arr.length)];
}

export const generateLocalMealPlan = (): MealPlan => {
    const breakfastOptions = recipes.filter(r => r.meal_type.toLowerCase() === 'breakfast');
    const lunchOptions = recipes.filter(r => r.meal_type.toLowerCase() === 'lunch');
    const dinnerOptions = recipes.filter(r => r.meal_type.toLowerCase() === 'dinner');
    const snackOptions = recipes.filter(r => r.meal_type.toLowerCase() === 'snack');

    // Ensure we have options to prevent errors
    if (!breakfastOptions.length || !lunchOptions.length || !dinnerOptions.length || snackOptions.length < 2) {
        // In a real app, you might want more graceful error handling here
        alert("Error: Not enough recipes in the database to generate a full meal plan.");
        throw new Error("Not enough recipes in the static data to generate a full meal plan.");
    }

    // FIX: Add explicit types for meal variables to resolve type inference errors.
    const breakfast: Recipe = getRandomItem(breakfastOptions);
    const lunch: Recipe = getRandomItem(lunchOptions);
    const dinner: Recipe = getRandomItem(dinnerOptions);

    // Get two different snacks
    const morningSnack: Recipe = getRandomItem(snackOptions);
    let afternoonSnack: Recipe = getRandomItem(snackOptions);
    // Ensure snacks are different if possible
    if (snackOptions.length > 1) {
        while (afternoonSnack.recipe_id === morningSnack.recipe_id) {
            afternoonSnack = getRandomItem(snackOptions);
        }
    }

    return {
        breakfast: { name: breakfast.name, time: "8:00 AM" },
        morning_snack: { name: morningSnack.name, time: "10:30 AM" },
        lunch: { name: lunch.name, time: "1:00 PM" },
        afternoon_snack: { name: afternoonSnack.name, time: "4:00 PM" },
        dinner: { name: dinner.name, time: "7:00 PM" },
    };
};

export const getRecipeByName = (name: string): Recipe | undefined => {
    return recipes.find(r => r.name === name);
};
