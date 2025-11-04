
import React, { useEffect, useState } from 'react';
import { getRecipeByName } from '../data/mealPlannerLogic';
import { Recipe } from '../types';
import { XIcon } from './Icons';
import Spinner from './Spinner';

interface RecipeModalProps {
  mealName: string;
  onClose: () => void;
}

const RecipeModal: React.FC<RecipeModalProps> = ({ mealName, onClose }) => {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const foundRecipe = getRecipeByName(mealName);
    if (foundRecipe) {
      setRecipe(foundRecipe);
    }
    setLoading(false);
  }, [mealName]);

  // Handle click outside modal to close
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4 animate-fade-in"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto transform transition-all animate-fade-in-up">
        <div className="sticky top-0 bg-white p-4 border-b flex justify-between items-center z-10">
          <h2 className="text-2xl font-bold text-primary">{mealName}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
            <XIcon className="h-6 w-6" />
          </button>
        </div>
        
        <div className="p-6">
          {loading && <Spinner />}
          {!loading && !recipe && <p className="text-center text-text-secondary">Recipe details not found.</p>}
          {recipe && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">Details</h3>
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-text-secondary">
                  <span><strong>Prep Time:</strong> {recipe.prep_time}</span>
                  <span><strong>GI Rating:</strong> <span className="capitalize">{recipe.gi_rating}</span></span>
                  <span><strong>Hernia Safe:</strong> {recipe.hernia_safe ? 'Yes' : 'No'}</span>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">Nutrition (approx.)</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
                  <p><strong>Calories:</strong> {recipe.nutrition.calories}</p>
                  <p><strong>Carbs:</strong> {recipe.nutrition.carbs}g</p>
                  <p><strong>Protein:</strong> {recipe.nutrition.protein}g</p>
                  <p><strong>Fiber:</strong> {recipe.nutrition.fiber}g</p>
                  <p><strong>Sugar:</strong> {recipe.nutrition.sugar}g</p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">Ingredients</h3>
                <ul className="list-disc list-inside space-y-1 text-text-secondary">
                  {recipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">Instructions</h3>
                <ol className="list-decimal list-inside space-y-2 text-text-secondary">
                  {recipe.instructions.map((step, i) => <li key={i}>{step}</li>)}
                </ol>
              </div>
              
              {recipe.eating_tips && (
                 <div>
                    <h3 className="text-xl font-semibold text-text-primary mb-2">Eating Tip</h3>
                    <p className="text-text-secondary italic">"{recipe.eating_tips}"</p>
                </div>
              )}

            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeModal;
