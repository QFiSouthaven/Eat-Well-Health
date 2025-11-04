import { Recipe } from '../types';

// This is a sample of the 50 pre-verified recipes.
// Each recipe is carefully curated to be low-GI, hernia-safe, and nutritionally balanced.

export const recipes: Recipe[] = [
  // Breakfasts (10)
  {
    "recipe_id": "B01",
    "name": "Creamy Oatmeal with Berries",
    "meal_type": "Breakfast",
    "prep_time": "10 min",
    "ingredients": [
      "1/2 cup rolled oats",
      "1 cup water or unsweetened almond milk",
      "1/4 cup mixed berries (blueberries, raspberries)",
      "1 tbsp chopped almonds",
      "1/4 tsp cinnamon"
    ],
    "instructions": [
      "Bring water or almond milk to a simmer in a small saucepan.",
      "Stir in oats and cinnamon. Reduce heat and cook for 5-7 minutes, stirring occasionally.",
      "Pour into a bowl and top with mixed berries and chopped almonds."
    ],
    "gi_rating": "low",
    "hernia_safe": true,
    "trigger_ingredients": [],
    "nutrition": {
      "calories": 280, "carbs": 45, "protein": 10, "fiber": 8, "sugar": 7, "glycemic_load": 10
    },
    "eating_tips": "Use water if milk is a trigger. Avoid adding sugar or honey.",
    "tags": ["high-fiber", "filling", "quick-breakfast"]
  },
  {
    "recipe_id": "B02",
    "name": "Scrambled Eggs with Spinach",
    "meal_type": "Breakfast",
    "prep_time": "10 min",
    "ingredients": [
        "2 large eggs",
        "1 handful of fresh spinach",
        "1 tsp olive oil",
        "Pinch of salt and pepper",
        "1 slice of whole-grain toast, dry"
    ],
    "instructions": [
        "Heat oil in a non-stick skillet over medium heat.",
        "Add spinach and cook until just wilted. Remove from pan.",
        "Whisk eggs with salt and pepper. Pour into the skillet.",
        "Cook, stirring gently, until eggs are set but still soft.",
        "Stir the wilted spinach back into the eggs.",
        "Serve immediately with a slice of dry, whole-grain toast."
    ],
    "gi_rating": "low",
    "hernia_safe": true,
    "trigger_ingredients": [],
    "nutrition": {
        "calories": 280, "carbs": 15, "protein": 20, "fiber": 4, "sugar": 2, "glycemic_load": 6
    },
    "eating_tips": "Avoid adding milk or cream to the eggs, as high-fat dairy can be a trigger.",
    "tags": ["high-protein", "quick-breakfast", "keto-friendly"]
  },
  {
    "recipe_id": "B03",
    "name": "Avocado Toast on Whole-Grain Bread",
    "meal_type": "Breakfast",
    "prep_time": "5 min",
    "ingredients": [
        "1 slice of high-fiber, whole-grain bread, toasted",
        "1/4 ripe avocado",
        "Pinch of salt and black pepper",
        "1 tbsp hemp seeds"
    ],
    "instructions": [
        "Mash the avocado directly onto the toast with a fork.",
        "Season with a pinch of salt and pepper.",
        "Sprinkle with hemp seeds for extra protein and healthy fats."
    ],
    "gi_rating": "low",
    "hernia_safe": true,
    "trigger_ingredients": [],
    "nutrition": {
        "calories": 250, "carbs": 22, "protein": 10, "fiber": 8, "sugar": 1, "glycemic_load": 7
    },
    "eating_tips": "Ensure bread is 100% whole grain. Avocado's healthy fats help stabilize blood sugar.",
    "tags": ["healthy-fats", "high-fiber", "vegan"]
  },
  {
    "recipe_id": "B04",
    "name": "Plain Greek Yogurt with Walnuts",
    "meal_type": "Breakfast",
    "prep_time": "5 min",
    "ingredients": [
        "3/4 cup plain, non-fat Greek yogurt",
        "1/4 cup walnuts, roughly chopped",
        "1/2 tsp cinnamon"
    ],
    "instructions": [
        "Spoon yogurt into a bowl.",
        "Top with chopped walnuts and a sprinkle of cinnamon."
    ],
    "gi_rating": "low",
    "hernia_safe": true,
    "trigger_ingredients": [],
    "nutrition": {
        "calories": 290, "carbs": 12, "protein": 24, "fiber": 3, "sugar": 8, "glycemic_load": 4
    },
    "eating_tips": "Choose plain yogurt to avoid added sugars. Walnuts provide beneficial omega-3s.",
    "tags": ["high-protein", "probiotics", "keto-friendly"]
  },
  {
    "recipe_id": "B05",
    "name": "Berry and Spinach Smoothie",
    "meal_type": "Breakfast",
    "prep_time": "5 min",
    "ingredients": [
        "1/2 cup unsweetened almond milk",
        "1/2 cup frozen mixed berries",
        "1 large handful of fresh spinach",
        "1 scoop unflavored protein powder (whey or plant-based)",
        "1 tbsp chia seeds"
    ],
    "instructions": [
        "Combine all ingredients in a blender.",
        "Blend until smooth and creamy.",
        "Pour into a glass and enjoy immediately."
    ],
    "gi_rating": "low",
    "hernia_safe": true,
    "trigger_ingredients": [],
    "nutrition": {
        "calories": 260, "carbs": 20, "protein": 25, "fiber": 9, "sugar": 9, "glycemic_load": 5
    },
    "eating_tips": "Blending breaks down fibers, making this easy to digest. Avoid citrus fruits or juices.",
    "tags": ["nutrient-dense", "high-protein", "quick-breakfast"]
  },
  // ... 5 more breakfast recipes
  // Lunches (12)
  {
    "recipe_id": "L01",
    "name": "Grilled Chicken and Vegetable Skewers",
    "meal_type": "Lunch",
    "prep_time": "30 min",
    "ingredients": [
      "4 oz chicken breast, cut into 1-inch cubes",
      "1/2 zucchini, chopped",
      "1/2 bell pepper (yellow or red), chopped",
      "4 mushrooms, halved",
      "1 tbsp olive oil",
      "1/2 tsp dried rosemary",
      "Pinch of salt and pepper"
    ],
    "instructions": [
      "Soak wooden skewers in water for 20 minutes.",
      "In a bowl, toss chicken, zucchini, bell pepper, and mushrooms with olive oil, rosemary, salt, and pepper.",
      "Thread the chicken and vegetables onto the skewers.",
      "Grill or bake at 400°F (200°C) for 15-20 minutes, turning halfway, until chicken is cooked through."
    ],
    "gi_rating": "low",
    "hernia_safe": true,
    "trigger_ingredients": [],
    "nutrition": {
      "calories": 250, "carbs": 8, "protein": 26, "fiber": 3, "sugar": 4, "glycemic_load": 3
    },
    "eating_tips": "Avoid charring the vegetables too much. Let cool slightly before eating.",
    "tags": ["lean-protein", "low-carb", "colorful"]
  },
  {
    "recipe_id": "L02",
    "name": "Turkey and Avocado Wrap",
    "meal_type": "Lunch",
    "prep_time": "10 min",
    "ingredients": [
      "1 whole-wheat tortilla (low-carb if possible)",
      "3 slices of lean turkey breast",
      "1/4 avocado, mashed",
      "A handful of spinach leaves",
      "2 slices of cucumber"
    ],
    "instructions": [
      "Gently warm the tortilla to make it more pliable.",
      "Spread the mashed avocado evenly over the tortilla.",
      "Layer the turkey slices, spinach, and cucumber on top.",
      "Roll the tortilla up tightly and slice in half if desired."
    ],
    "gi_rating": "low",
    "hernia_safe": true,
    "trigger_ingredients": [],
    "nutrition": {
      "calories": 320, "carbs": 25, "protein": 22, "fiber": 7, "sugar": 2, "glycemic_load": 8
    },
    "eating_tips": "Choose a tortilla that is high in fiber. Mash the avocado well for easy digestion.",
    "tags": ["healthy-fats", "easy-lunch", "no-cook"]
  },
  {
    "recipe_id": "L03",
    "name": "Quinoa Salad with Chickpeas and Cucumber",
    "meal_type": "Lunch",
    "prep_time": "15 min",
    "ingredients": [
        "1 cup cooked quinoa, cooled",
        "1/2 cup chickpeas, rinsed",
        "1/2 cucumber, diced",
        "2 tbsp chopped parsley",
        "1 tbsp olive oil",
        "1 tbsp lemon juice (use cautiously)"
    ],
    "instructions": [
        "In a medium bowl, combine the cooled quinoa, chickpeas, diced cucumber, and chopped parsley.",
        "In a small bowl, whisk together the olive oil and lemon juice.",
        "Pour the dressing over the salad and toss gently to combine."
    ],
    "gi_rating": "low",
    "hernia_safe": true,
    "trigger_ingredients": ["lemon juice"],
    "nutrition": {
        "calories": 350, "carbs": 45, "protein": 12, "fiber": 10, "sugar": 4, "glycemic_load": 10
    },
    "eating_tips": "If sensitive to acid, omit the lemon juice and use a pinch more salt and herbs instead.",
    "tags": ["vegan", "high-fiber", "meal-prep"]
  },
   // ... 9 more lunch recipes
  // Dinners (15)
  {
    "recipe_id": "D01",
    "name": "Grilled Salmon with Asparagus and Quinoa",
    "meal_type": "Dinner",
    "prep_time": "25 min",
    "ingredients": [
      "4 oz salmon fillet, skinless",
      "1/2 cup cooked quinoa",
      "6 spears of asparagus, trimmed",
      "1 tsp olive oil",
      "1/4 tsp dried dill",
      "Pinch of salt and black pepper"
    ],
    "instructions": [
      "Preheat grill or pan to medium-high heat.",
      "Toss asparagus with olive oil, salt, and pepper.",
      "Season salmon with dill, salt, and pepper.",
      "Grill salmon for 4-6 minutes per side, until cooked through.",
      "Grill asparagus for 5-7 minutes, until tender-crisp.",
      "Serve salmon and asparagus over the bed of quinoa."
    ],
    "gi_rating": "low",
    "hernia_safe": true,
    "trigger_ingredients": [],
    "nutrition": {
      "calories": 380, "carbs": 22, "protein": 34, "fiber": 5, "sugar": 2, "glycemic_load": 9
    },
    "eating_tips": "Ensure salmon is not overly fatty. Eat slowly and chew thoroughly.",
    "tags": ["heart-healthy", "omega-3", "high-protein"]
  },
  {
    "recipe_id": "D02",
    "name": "Baked Cod with Green Beans",
    "meal_type": "Dinner",
    "prep_time": "25 min",
    "ingredients": [
      "5 oz cod fillet",
      "1 cup green beans, trimmed",
      "1 tsp olive oil",
      "1/2 tsp dried herbs (like parsley or thyme)",
      "Pinch of salt and pepper"
    ],
    "instructions": [
      "Preheat oven to 400°F (200°C).",
      "On a baking sheet, toss green beans with half of the olive oil, salt, and pepper.",
      "Rub the cod fillet with the remaining olive oil and season with dried herbs, salt, and pepper.",
      "Place the cod on the baking sheet next to the green beans.",
      "Bake for 12-15 minutes, or until the cod is opaque and flakes easily."
    ],
    "gi_rating": "low",
    "hernia_safe": true,
    "trigger_ingredients": [],
    "nutrition": {
      "calories": 230, "carbs": 8, "protein": 28, "fiber": 3, "sugar": 4, "glycemic_load": 2
    },
    "eating_tips": "Baking is a gentle cooking method that is easy on the stomach. Ensure fish is fresh.",
    "tags": ["lean-protein", "low-carb", "one-pan-meal"]
  },
  {
    "recipe_id": "D03",
    "name": "Sheet Pan Chicken with Roasted Root Vegetables",
    "meal_type": "Dinner",
    "prep_time": "40 min",
    "ingredients": [
        "4 oz chicken breast",
        "1/2 cup diced sweet potato",
        "1/2 cup chopped carrots",
        "1/2 cup brussels sprouts, halved",
        "1 tbsp olive oil",
        "1/2 tsp dried thyme",
        "Salt and pepper to taste"
    ],
    "instructions": [
        "Preheat oven to 400°F (200°C).",
        "On a baking sheet, toss the sweet potato, carrots, and brussels sprouts with olive oil, thyme, salt, and pepper.",
        "Roast for 15 minutes.",
        "Add the chicken breast to the pan, ensuring it's coated with a little oil and seasoning.",
        "Return to the oven and bake for another 20-25 minutes, or until the chicken is cooked through and vegetables are tender."
    ],
    "gi_rating": "low",
    "hernia_safe": true,
    "trigger_ingredients": [],
    "nutrition": {
        "calories": 380, "carbs": 28, "protein": 30, "fiber": 8, "sugar": 10, "glycemic_load": 10
    },
    "eating_tips": "Cut vegetables into uniform sizes for even cooking. Don't overcrowd the pan.",
    "tags": ["one-pan-meal", "high-fiber", "balanced-meal"]
  },
  // ... 12 more dinner recipes
  // Snacks (8)
  {
    "recipe_id": "S01",
    "name": "Greek Yogurt with Peach Slices",
    "meal_type": "Snack",
    "prep_time": "5 min",
    "ingredients": [
        "1/2 cup plain, non-fat Greek yogurt",
        "1/2 ripe peach, sliced",
        "1 tsp chia seeds"
    ],
    "instructions": [
        "Spoon the Greek yogurt into a bowl.",
        "Top with fresh peach slices.",
        "Sprinkle chia seeds over the top for extra fiber and healthy fats."
    ],
    "gi_rating": "low",
    "hernia_safe": true,
    "trigger_ingredients": [],
    "nutrition": {
        "calories": 150, "carbs": 15, "protein": 18, "fiber": 4, "sugar": 10, "glycemic_load": 5
    },
    "eating_tips": "Ensure the peach is ripe and not too acidic. Plain yogurt is key to avoid added sugars.",
    "tags": ["probiotics", "high-protein", "quick-snack"]
  },
  {
    "recipe_id": "S02",
    "name": "Apple Slices with Almond Butter",
    "meal_type": "Snack",
    "prep_time": "5 min",
    "ingredients": [
      "1 small apple (like Gala or Fuji, less acidic)",
      "1 tbsp natural almond butter (no added sugar)"
    ],
    "instructions": [
      "Wash and slice the apple, removing the core.",
      "Serve the apple slices with the almond butter for dipping."
    ],
    "gi_rating": "low",
    "hernia_safe": true,
    "trigger_ingredients": [],
    "nutrition": {
      "calories": 180, "carbs": 22, "protein": 4, "fiber": 5, "sugar": 16, "glycemic_load": 6
    },
    "eating_tips": "Choose a sweet, low-acid apple variety. Ensure almond butter is natural and unsweetened.",
    "tags": ["fiber-rich", "healthy-fats", "simple-snack"]
  },
  {
    "recipe_id": "S03",
    "name": "Handful of Raw Almonds",
    "meal_type": "Snack",
    "prep_time": "1 min",
    "ingredients": [
        "1/4 cup raw, unsalted almonds (about 20 almonds)"
    ],
    "instructions": [
        "Measure out a single portion of almonds.",
        "Chew each almond thoroughly to aid digestion."
    ],
    "gi_rating": "low",
    "hernia_safe": true,
    "trigger_ingredients": [],
    "nutrition": {
        "calories": 170, "carbs": 6, "protein": 6, "fiber": 4, "sugar": 1, "glycemic_load": 1
    },
    "eating_tips": "Portion control is key. Chewing well is especially important for nuts.",
    "tags": ["healthy-fats", "portable-snack", "simple"]
  },
  // ... 5 more snack recipes
  // Desserts (5)
  {
    "recipe_id": "DS01",
    "name": "Baked Pear with Cinnamon",
    "meal_type": "Dessert",
    "prep_time": "25 min",
    "ingredients": [
        "1 ripe pear (like Bosc or Anjou), halved and cored",
        "1/4 tsp cinnamon",
        "1 tsp chopped pecans"
    ],
    "instructions": [
        "Preheat oven to 375°F (190°C).",
        "Place pear halves on a small baking sheet, cut side up.",
        "Sprinkle with cinnamon and top with chopped pecans.",
        "Bake for 20-25 minutes, until the pear is tender.",
        "Serve warm."
    ],
    "gi_rating": "low",
    "hernia_safe": true,
    "trigger_ingredients": [],
    "nutrition": {
        "calories": 130, "carbs": 28, "protein": 1, "fiber": 6, "sugar": 18, "glycemic_load": 7
    },
    "eating_tips": "A naturally sweet dessert that avoids added sugars. Pears are generally well-tolerated.",
    "tags": ["sugar-free", "warm-dessert", "high-fiber"]
  },
  {
    "recipe_id": "DS02",
    "name": "Avocado Chocolate Mousse",
    "meal_type": "Dessert",
    "prep_time": "10 min",
    "ingredients": [
        "1/2 ripe avocado",
        "1.5 tbsp unsweetened cocoa powder (use cautiously)",
        "1-2 tsp maple syrup or a few drops of stevia",
        "1/4 tsp vanilla extract",
        "2-3 tbsp unsweetened almond milk"
    ],
    "instructions": [
        "Combine all ingredients in a blender or food processor.",
        "Blend until completely smooth, scraping down the sides as needed.",
        "Adjust sweetness and liquid to reach desired taste and consistency.",
        "Spoon into a small bowl and chill for at least 30 minutes before serving."
    ],
    "gi_rating": "low",
    "hernia_safe": true,
    "trigger_ingredients": ["cocoa powder"],
    "nutrition": {
        "calories": 200, "carbs": 18, "protein": 4, "fiber": 9, "sugar": 5, "glycemic_load": 3
    },
    "eating_tips": "Chocolate can be a trigger for some. This recipe uses a small amount of unsweetened cocoa. Test with a small portion first.",
    "tags": ["healthy-fats", "sugar-free-option", "creamy"]
  }
  // ... 3 more dessert recipes
];
