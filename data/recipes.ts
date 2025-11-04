import { Recipe } from '../types';

export const recipes: Recipe[] = [
  // Breakfasts
  {
    recipe_id: 'bk001',
    name: 'Scrambled Eggs with Spinach',
    meal_type: 'Breakfast',
    prep_time: '10 mins',
    ingredients: ['2 large eggs', '1 cup spinach', '1 tbsp milk (or unsweetened almond milk)', '1 tsp olive oil', 'Salt and pepper to taste'],
    instructions: [
      'Heat olive oil in a non-stick skillet over medium heat.',
      'Add spinach and cook until just wilted. Remove from pan.',
      'In a bowl, whisk eggs, milk, salt, and pepper.',
      'Pour egg mixture into the skillet. Cook, stirring gently, until eggs are softly set.',
      'Stir in the wilted spinach and serve immediately.'
    ],
    gi_rating: 'low',
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: { calories: 220, carbs: 3, protein: 15, fiber: 1, sugar: 1, glycemic_load: 1 },
    eating_tips: 'Eat slowly and chew thoroughly. Avoid adding acidic ingredients like tomatoes or hot sauce.',
    tags: ['high-protein', 'low-carb', 'quick']
  },
  {
    recipe_id: 'bk002',
    name: 'Greek Yogurt with Berries & Seeds',
    meal_type: 'Breakfast',
    prep_time: '5 mins',
    ingredients: ['1 cup plain Greek yogurt (2%)', '1/2 cup mixed berries (fresh or frozen)', '1 tbsp chia seeds', '1 tbsp slivered almonds'],
    instructions: [
        'In a bowl, combine the Greek yogurt and mixed berries.',
        'Sprinkle chia seeds and slivered almonds on top.',
        'Stir gently and serve immediately.'
    ],
    gi_rating: 'low',
    hernia_safe: true,
    trigger_ingredients: ["berries (if sensitive)"],
    nutrition: { calories: 340, carbs: 22, protein: 25, fiber: 9, sugar: 12, glycemic_load: 7 },
    eating_tips: 'The high protein and fiber content provides long-lasting satiety and stable blood sugar. A fantastic replacement for high-carb cereals.',
    tags: ['high-protein', 'fiber-rich', 'no-cook', 'quick']
  },
  // Lunches
  {
    recipe_id: 'lu001',
    name: 'Grilled Chicken Salad',
    meal_type: 'Lunch',
    prep_time: '20 mins',
    ingredients: ['4 oz grilled chicken breast, sliced', '3 cups mixed greens', '1/4 avocado, sliced', '1/2 cucumber, sliced', '1 tbsp olive oil'],
    instructions: [
      'Arrange mixed greens, cucumber, and avocado in a large bowl.',
      'Top with sliced grilled chicken.',
      'Drizzle with olive oil and toss gently.'
    ],
    gi_rating: 'low',
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: { calories: 350, carbs: 10, protein: 30, fiber: 7, sugar: 2, glycemic_load: 2 },
    eating_tips: 'A simple olive oil drizzle is often the safest and best dressing for hernia concerns. Avoid acidic vinaigrettes.',
    tags: ['lean-protein', 'healthy-fats', 'low-carb']
  },
  {
    recipe_id: 'lu002',
    name: 'Tuna Salad Lettuce Wraps',
    meal_type: 'Lunch',
    prep_time: '10 mins',
    ingredients: ['1 can (5 oz) tuna in water, drained', '2 tbsp plain Greek yogurt or mashed avocado', '1 celery stalk, finely chopped', '4 large lettuce leaves (butter or romaine)', 'Salt and pepper to taste'],
    instructions: [
      'In a bowl, mix together tuna, Greek yogurt (or avocado), and celery.',
      'Season with salt and pepper.',
      'Spoon the tuna salad into the center of each lettuce leaf and wrap.'
    ],
    gi_rating: 'low',
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: { calories: 250, carbs: 5, protein: 25, fiber: 2, sugar: 2, glycemic_load: 1 },
    eating_tips: 'Using Greek yogurt instead of mayonnaise reduces fat content. Avocado provides healthy fats.',
    tags: ['high-protein', 'quick', 'low-carb']
  },
  // Dinners
  {
    recipe_id: 'di001',
    name: 'Baked Salmon with Asparagus',
    meal_type: 'Dinner',
    prep_time: '25 mins',
    ingredients: ['5 oz salmon fillet', '1 bunch asparagus, trimmed', '1 tbsp olive oil', '1 tsp dried dill', 'Salt and pepper'],
    instructions: [
      'Preheat oven to 400°F (200°C).',
      'Toss asparagus with half the olive oil, salt, and pepper on a baking sheet.',
      'Rub salmon with remaining oil, dill, salt, and pepper. Place on the same baking sheet.',
      'Bake for 15-20 minutes, or until salmon is opaque and flakes easily.'
    ],
    gi_rating: 'low',
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: { calories: 400, carbs: 8, protein: 40, fiber: 4, sugar: 4, glycemic_load: 2 },
    eating_tips: 'Ensure salmon is fully cooked. A simple preparation like this is easy on the digestive system.',
    tags: ['omega-3', 'high-protein', 'one-pan']
  },
  {
    recipe_id: 'di002',
    name: 'Turkey Meatballs with Mushroom Gravy',
    meal_type: 'Dinner',
    prep_time: '35 mins',
    ingredients: ['1 lb ground turkey', '1/4 cup oat flour', '1 egg, beaten', '1 tsp dried sage', '1.5 cups sliced cremini mushrooms', '1.5 tbsp olive oil', '1.5 cups low-sodium beef broth', '1.5 tbsp cornstarch', 'Serve with 2 cups zucchini noodles per person'],
    instructions: [
      'In a bowl, combine ground turkey, oat flour, egg, and sage. Form into 1-inch meatballs (makes about 16).',
      'Heat olive oil in a large skillet and brown meatballs on all sides. Remove and set aside.',
      'In the same skillet, sauté mushrooms until golden. In a small bowl, whisk cornstarch with 3 tbsp of cold broth to make a slurry.',
      'Add remaining broth to the skillet, bring to a simmer, then whisk in the slurry. Simmer for 2-3 minutes until thickened.',
      'Return meatballs to the skillet, coat with gravy, and simmer for 5 more minutes. Serve over fresh zucchini noodles.'
    ],
    gi_rating: 'low',
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: { calories: 420, carbs: 15, protein: 40, fiber: 5, sugar: 7, glycemic_load: 6 },
    eating_tips: 'A savory, comforting meal that avoids acidic tomato sauce. Oat flour is a low-GI binder for the meatballs.',
    tags: ['lean-protein', 'low-carb', 'comfort-food']
  },
  // Snacks
  {
    recipe_id: 'sn001',
    name: 'Greek Yogurt with Berries',
    meal_type: 'Snack',
    prep_time: '5 mins',
    ingredients: ['1/2 cup plain Greek yogurt', '1/4 cup mixed berries (blueberries, raspberries)', '1 tbsp chopped almonds'],
    instructions: [
      'Combine yogurt and berries in a bowl.',
      'Sprinkle with almonds and serve.'
    ],
    gi_rating: 'low',
    hernia_safe: true,
    trigger_ingredients: ['berries'],
    nutrition: { calories: 150, carbs: 10, protein: 12, fiber: 3, sugar: 7, glycemic_load: 3 },
    eating_tips: 'Choose full-fat yogurt to slow digestion if tolerated. Avoid adding honey or sugar.',
    tags: ['probiotic', 'snack', 'quick']
  },
  {
    recipe_id: 'sn002',
    name: 'Apple Slices with Almond Butter',
    meal_type: 'Snack',
    prep_time: '5 mins',
    ingredients: ['1 small apple, sliced', '1 tbsp almond butter'],
    instructions: [
      'Slice the apple and discard the core.',
      'Serve with a tablespoon of almond butter for dipping.'
    ],
    gi_rating: 'low',
    hernia_safe: true,
    trigger_ingredients: ['apple skin (if sensitive)'],
    nutrition: { calories: 180, carbs: 20, protein: 4, fiber: 5, sugar: 15, glycemic_load: 7 },
    eating_tips: 'The combination of fiber from the apple and protein/fat from the almond butter helps stabilize blood sugar.',
    tags: ['fiber-rich', 'healthy-fats', 'snack']
  },
  {
    recipe_id: 'sn003',
    name: 'Handful of Walnuts',
    meal_type: 'Snack',
    prep_time: '1 min',
    ingredients: ['1/4 cup walnuts'],
    instructions: ['Measure out a portion and enjoy.'],
    gi_rating: 'low',
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: { calories: 190, carbs: 4, protein: 4, fiber: 2, sugar: 1, glycemic_load: 0 },
    eating_tips: 'A simple, effective snack for managing hunger and blood sugar. Be mindful of portion size.',
    tags: ['omega-3', 'healthy-fats', 'snack']
  },
  {
    recipe_id: "bk006",
    name: "Cottage Cheese with Pear & Walnuts",
    meal_type: "Breakfast",
    prep_time: "5 min",
    ingredients: ["1 cup low-fat (2%) cottage cheese", "1 small pear, chopped", "2 tbsp chopped walnuts", "1/4 tsp cinnamon"],
    instructions: ["Place cottage cheese in a bowl.", "Top with chopped pear, walnuts, and a sprinkle of cinnamon.", "Serve immediately."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 340,
      carbs: 25,
      protein: 28,
      fiber: 7,
      sugar: 15,
      glycemic_load: 7
    },
    eating_tips: "The protein and healthy fats help slow the absorption of sugar from the pear, promoting stable energy levels.",
    tags: ["high-protein", "quick", "no-cook"]
  },
  {
    recipe_id: "bk007",
    name: "Savory Buckwheat Crêpe",
    meal_type: "Breakfast",
    prep_time: "20 min",
    ingredients: ["1/4 cup buckwheat flour", "1 large egg", "1/3 cup unsweetened almond milk", "1 tsp olive oil", "1/2 cup chopped spinach", "1/4 cup sliced mushrooms", "Pinch of dried thyme"],
    instructions: ["Whisk together buckwheat flour, egg, and almond milk until a smooth batter forms.", "Heat olive oil in a non-stick skillet over medium heat. Sauté mushrooms until browned, then add spinach and thyme and cook until wilted. Remove from pan.", "Pour half the batter into the hot skillet, swirling to create a thin crêpe. Cook for 2-3 minutes per side.", "Fill with the spinach and mushroom mixture. Repeat for the second crêpe."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 250,
      carbs: 20,
      protein: 12,
      fiber: 6,
      sugar: 3,
      glycemic_load: 9
    },
    eating_tips: "This savory breakfast is a great way to get vegetables in early. Ensure it's not served too hot to avoid discomfort.",
    tags: ["savory", "high-fiber", "vegetarian"]
  },
  {
    recipe_id: "bk008",
    name: "Egg White Veggie Scramble with Avocado Toast",
    meal_type: "Breakfast",
    prep_time: "15 min",
    ingredients: ["4 large egg whites", "1/2 cup chopped red bell pepper", "1 cup spinach", "1 tsp olive oil", "1 slice of whole-grain, low-GI toast", "1/4 avocado, mashed"],
    instructions: ["Toast the bread slice and set aside. Mash the avocado onto the toast.", "Heat olive oil in a non-stick skillet over medium heat. Add bell pepper and cook for 3-4 minutes until slightly softened.", "Add spinach and cook until wilted.", "Pour in egg whites and scramble gently until cooked through.", "Serve the scramble alongside the avocado toast."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 300,
      carbs: 24,
      protein: 20,
      fiber: 9,
      sugar: 5,
      glycemic_load: 8
    },
    eating_tips: "Pairing protein-rich eggs with high-fiber toast and healthy fats from avocado provides long-lasting satiety.",
    tags: ["high-protein", "high-fiber", "balanced"]
  },
  {
    recipe_id: "bk009",
    name: "Raspberry Chia Seed Pudding",
    meal_type: "Breakfast",
    prep_time: "5 min (plus overnight)",
    ingredients: ["3 tbsp chia seeds", "1 cup unsweetened almond milk", "1/2 tsp vanilla extract", "1/2 cup fresh or frozen raspberries", "1 tbsp slivered almonds"],
    instructions: ["In a jar or bowl, whisk together chia seeds, almond milk, and vanilla extract.", "Let it sit for 5 minutes, then whisk again to break up any clumps. Cover and refrigerate for at least 4 hours, or overnight.", "When ready to serve, top with raspberries and slivered almonds."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: ["raspberries (if sensitive)"],
    nutrition: {
      calories: 280,
      carbs: 28,
      protein: 9,
      fiber: 15,
      sugar: 7,
      glycemic_load: 5
    },
    eating_tips: "This is an excellent make-ahead option. The high fiber content is very filling and great for digestive regularity.",
    tags: ["make-ahead", "fiber-rich", "vegan"]
  },
  {
    recipe_id: "bk010",
    name: "Savory Oatmeal with Turkey Sausage",
    meal_type: "Breakfast",
    prep_time: "15 min",
    ingredients: ["1/2 cup rolled oats", "1 cup water or low-sodium chicken broth", "1 cooked lean turkey sausage link, crumbled", "1/2 cup grated zucchini", "1 tbsp ground flaxseed", "Pinch of dried sage"],
    instructions: ["Bring water or broth to a boil in a saucepan. Stir in oats, zucchini, and flaxseed.", "Reduce heat and simmer for 5-7 minutes, stirring occasionally, until oats are cooked and liquid is absorbed.", "Stir in the crumbled turkey sausage and sage.", "Serve warm."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 320,
      carbs: 33,
      protein: 18,
      fiber: 8,
      sugar: 2,
      glycemic_load: 9
    },
    eating_tips: "Using broth instead of water adds a savory depth. Ensure sausage is lean to keep fat content low.",
    tags: ["savory", "high-protein", "comfort-food"]
  },
  {
    recipe_id: "L04",
    name: "Creamy Lentil & Carrot Soup",
    meal_type: "Lunch",
    prep_time: "30 min",
    ingredients: ["1/2 cup red lentils, rinsed", "1 large carrot, chopped", "1 celery stalk, chopped", "1/4 onion, chopped", "4 cups low-sodium vegetable broth", "1/2 tsp dried thyme", "1/4 cup full-fat coconut milk"],
    instructions: ["In a pot, combine lentils, carrot, celery, onion, broth, and thyme.", "Bring to a boil, then reduce heat and simmer for 20-25 minutes, until lentils are tender.", "Stir in the coconut milk and heat through. For a creamier texture, blend half the soup and return it to the pot."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 390,
      carbs: 40,
      protein: 18,
      fiber: 12,
      sugar: 8,
      glycemic_load: 9
    },
    eating_tips: "Allow soup to cool to a warm, not hot, temperature before eating to prevent esophageal irritation.",
    tags: ["high-fiber", "vegan", "comfort-food"]
  },
  {
    recipe_id: "L05",
    name: "Quinoa Buddha Bowl with Roasted Chickpeas",
    meal_type: "Lunch",
    prep_time: "25 min",
    ingredients: ["1 cup cooked quinoa", "1/2 cup canned chickpeas, rinsed and dried", "1 cup broccoli florets", "1/2 cup cubed sweet potato", "1 tbsp olive oil", "2 tbsp tahini", "2-3 tbsp water"],
    instructions: ["Preheat oven to 400°F (200°C). Toss chickpeas, broccoli, and sweet potato with olive oil and roast for 20 minutes until tender.", "While vegetables roast, whisk tahini and water together to make a smooth dressing.", "Assemble the bowl with quinoa, roasted vegetables, and chickpeas. Drizzle with tahini dressing."],
    gi_rating: "medium",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 420,
      carbs: 38,
      protein: 16,
      fiber: 11,
      sugar: 7,
      glycemic_load: 19
    },
    eating_tips: "This bowl has a moderate glycemic load due to quinoa and sweet potato. For better blood sugar control, consider reducing the portion of these ingredients to 1/2 cup each.",
    tags: ["plant-based", "high-fiber", "balanced-bowl"]
  },
  {
    recipe_id: "L06",
    name: "Turkey & Avocado Collard Green Wraps",
    meal_type: "Lunch",
    prep_time: "15 min",
    ingredients: ["2 large collard green leaves", "4 oz sliced roasted turkey breast", "1/4 avocado, mashed", "1/4 cup shredded carrots", "1/4 cup cucumber sticks"],
    instructions: ["Wash collard leaves and trim the thick stem at the bottom. Briefly blanch in boiling water for 30 seconds to soften, then plunge into ice water.", "Pat the leaves dry. Spread mashed avocado down the center of each leaf.", "Layer turkey, carrots, and cucumber sticks on top.", "Fold in the sides and roll tightly like a burrito."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 360,
      carbs: 12,
      protein: 25,
      fiber: 8,
      sugar: 5,
      glycemic_load: 3
    },
    eating_tips: "This is a great bread-free, high-fiber alternative to a traditional sandwich. It's light yet very filling.",
    tags: ["low-carb", "lean-protein", "no-cook"]
  },
  {
    recipe_id: "L07",
    name: "Mini Veggie Frittata Muffins (3)",
    meal_type: "Lunch",
    prep_time: "25 min",
    ingredients: ["4 large eggs", "1/4 cup unsweetened almond milk", "1/2 cup chopped spinach", "1/4 cup diced red bell pepper", "1/4 cup sliced mushrooms", "1 tbsp olive oil"],
    instructions: ["Preheat oven to 375°F (190°C). Grease 6 cups of a muffin tin.", "In a skillet, sauté bell pepper and mushrooms in olive oil until soft. Add spinach and cook until wilted. Distribute evenly among muffin cups.", "In a bowl, whisk eggs and almond milk. Season with a pinch of salt and pepper.", "Pour egg mixture over the vegetables in the tin.", "Bake for 15-18 minutes, until set. Serving size is 3 muffins."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 350,
      carbs: 8,
      protein: 20,
      fiber: 2,
      sugar: 4,
      glycemic_load: 2
    },
    eating_tips: "Make a batch ahead of time for a quick, high-protein lunch. They can be enjoyed warm or cold.",
    tags: ["high-protein", "meal-prep", "low-carb"]
  },
  {
    recipe_id: "L08",
    name: "Cold Brown Rice Salad with Edamame & Chicken",
    meal_type: "Lunch",
    prep_time: "10 min",
    ingredients: ["1 cup cooked and chilled brown rice", "3 oz diced grilled chicken breast", "1/2 cup shelled edamame", "1/4 cup diced red bell pepper", "1 tbsp sesame oil", "1 tsp soy sauce or tamari"],
    instructions: ["In a bowl, combine chilled brown rice, chicken, edamame, and red bell pepper.", "In a small bowl, whisk together sesame oil and soy sauce.", "Pour dressing over the salad and toss to combine. Serve immediately."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 410,
      carbs: 35,
      protein: 24,
      fiber: 8,
      sugar: 4,
      glycemic_load: 9
    },
    eating_tips: "A perfectly balanced meal that's great for meal prep. The fiber and protein keep you full for hours.",
    tags: ["meal-prep", "balanced", "high-protein"]
  },
  {
    recipe_id: "L09",
    name: "Baked Salmon & Sweet Potato Patties",
    meal_type: "Lunch",
    prep_time: "30 min",
    ingredients: ["1 can (5 oz) salmon, drained and flaked", "1 cup mashed sweet potato", "1 egg, beaten", "2 tbsp oat flour", "1 tbsp chopped fresh dill", "Side of 1 cup steamed green beans"],
    instructions: ["Preheat oven to 400°F (200°C). Line a baking sheet with parchment paper.", "In a bowl, mix salmon, mashed sweet potato, egg, oat flour, and dill until well combined.", "Form the mixture into four small patties and place them on the baking sheet.", "Bake for 20 minutes, flipping halfway through, until golden and firm.", "Serve with steamed green beans."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 400,
      carbs: 30,
      protein: 22,
      fiber: 9,
      sugar: 9,
      glycemic_load: 8
    },
    eating_tips: "These patties are easy to digest and packed with omega-3s. Serve with a dollop of plain, low-fat Greek yogurt if tolerated.",
    tags: ["omega-3", "high-protein", "baked"]
  },
  {
    recipe_id: "L10",
    name: "Chicken & Hummus Lettuce Wraps",
    meal_type: "Lunch",
    prep_time: "10 min",
    ingredients: ["4 large butter lettuce leaves", "4 oz shredded cooked chicken", "1/4 cup hummus", "1/4 cup grated carrot"],
    instructions: ["Lay out the four lettuce leaves on a plate.", "In a small bowl, mix the shredded chicken and hummus together.", "Spoon the chicken and hummus mixture evenly into the lettuce leaves.", "Top with grated carrot and enjoy."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 380,
      carbs: 18,
      protein: 25,
      fiber: 8,
      sugar: 7,
      glycemic_load: 5
    },
    eating_tips: "Choose a hummus made without a lot of garlic or lemon juice if you are sensitive. This is a very quick and satisfying meal.",
    tags: ["quick", "no-cook", "lean-protein"]
  },
  {
    recipe_id: "L11",
    name: "Creamy Mushroom & Wild Rice Soup",
    meal_type: "Lunch",
    prep_time: "30 min",
    ingredients: ["1/2 cup cooked wild rice blend", "1 cup sliced cremini mushrooms", "1/4 cup chopped onion", "1 celery stalk, chopped", "1 cup low-sodium vegetable broth", "1 cup unsweetened almond milk", "1/2 cup cannellini beans, rinsed", "1 tsp olive oil"],
    instructions: ["In a pot, heat olive oil and sauté onion, celery, and mushrooms until soft (about 5-7 minutes).", "Add vegetable broth, cooked wild rice, and cannellini beans. Simmer for 10 minutes.", "Stir in the almond milk and heat gently. Do not boil.", "Season with a pinch of salt, pepper, and dried thyme if desired."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 370,
      carbs: 39,
      protein: 17,
      fiber: 10,
      sugar: 6,
      glycemic_load: 9
    },
    eating_tips: "The beans and wild rice provide excellent fiber. Let it cool slightly before eating. This soup is hearty and satisfying.",
    tags: ["vegan", "high-fiber", "comfort-food"]
  },
  {
    recipe_id: "L12",
    name: "Layered Mason Jar Salad with Turkey",
    meal_type: "Lunch",
    prep_time: "15 min",
    ingredients: ["2 tbsp tahini", "3 tbsp water", "1 tsp dried dill", "1/2 cup chickpeas, rinsed", "1/2 cup cooked quinoa", "3 oz diced cooked turkey breast", "1/4 cup chopped cucumber", "1 cup spinach"],
    instructions: ["Prepare the dressing by whisking tahini, water, and dill in the bottom of a mason jar.", "Layer the ingredients in the following order: chickpeas, cucumber, quinoa, turkey, and finally spinach on top.", "Seal the jar and refrigerate. When ready to eat, shake vigorously to distribute the dressing and pour into a bowl."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 430,
      carbs: 36,
      protein: 25,
      fiber: 10,
      sugar: 3,
      glycemic_load: 9
    },
    eating_tips: "Keeping the dressing at the bottom and greens on top prevents sogginess. Perfect for a portable, pre-planned lunch.",
    tags: ["meal-prep", "high-protein", "portable"]
  },
  {
    recipe_id: "D04",
    name: "Sheet Pan Herb Chicken & Root Veggies",
    meal_type: "Dinner",
    prep_time: "40 min",
    ingredients: ["1 (5oz) chicken breast", "1 cup broccoli florets", "1 cup cubed sweet potato", "1/2 cup sliced carrots", "1 tbsp olive oil", "1 tsp dried rosemary", "1/2 tsp dried thyme"],
    instructions: ["Preheat oven to 400°F (200°C).", "Toss sweet potato and carrots with half the olive oil and herbs on a sheet pan. Roast for 15 minutes.", "Add broccoli and the chicken breast (rubbed with remaining oil and herbs) to the pan.", "Roast for another 20-25 minutes, until chicken is cooked through and vegetables are tender."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 450,
      carbs: 35,
      protein: 35,
      fiber: 10,
      sugar: 11,
      glycemic_load: 9
    },
    eating_tips: "A complete, balanced meal on one pan makes for easy cleanup. Ensure chicken is not overcooked to keep it tender.",
    tags: ["one-pan", "high-protein", "meal-prep"]
  },
  {
    recipe_id: "D05",
    name: "Baked Halibut with Quinoa & Green Beans",
    meal_type: "Dinner",
    prep_time: "30 min",
    ingredients: ["1 (5oz) halibut fillet", "1 cup cooked quinoa", "1 cup steamed green beans", "1 tbsp olive oil", "1 tsp dried dill", "Pinch of salt and pepper"],
    instructions: ["Preheat oven to 400°F (200°C).", "Place halibut on a piece of parchment paper. Drizzle with olive oil and season with dill, salt, and pepper.", "Bake for 12-15 minutes until the fish is opaque and flakes easily.", "Serve the baked halibut with the cooked quinoa and steamed green beans."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 430,
      carbs: 30,
      protein: 32,
      fiber: 9,
      sugar: 5,
      glycemic_load: 8
    },
    eating_tips: "Halibut is a very lean, easy-to-digest protein. Steaming green beans keeps them tender and simple.",
    tags: ["lean-protein", "omega-3", "simple"]
  },
  {
    recipe_id: "D06",
    name: "Turkey Meatballs with Mushroom Gravy",
    meal_type: "Dinner",
    prep_time: "35 min",
    ingredients: ["4 oz ground turkey", "1 tbsp oat flour", "1 egg white", "1/2 tsp dried sage", "1 cup sliced cremini mushrooms", "1 tbsp olive oil", "1 cup low-sodium beef broth", "1 tbsp cornstarch", "Serve with 2 cups zucchini noodles"],
    instructions: ["Mix ground turkey, oat flour, egg white, and sage. Form into small meatballs.", "Heat olive oil in a skillet and brown the meatballs. Remove and set aside.", "In the same skillet, sauté mushrooms until golden. Whisk cornstarch with a little cold broth, then add to the skillet with the remaining broth. Simmer until thickened.", "Return meatballs to the skillet and coat with gravy. Serve over fresh zucchini noodles."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 400,
      carbs: 20,
      protein: 30,
      fiber: 8,
      sugar: 9,
      glycemic_load: 6
    },
    eating_tips: "A savory, comforting meal that avoids acidic tomato sauce. The gravy is thickened with cornstarch, which is generally well-tolerated.",
    tags: ["comfort-food", "low-carb", "lean-protein"]
  },
  {
    recipe_id: "D07",
    name: "Mild Coconut Lentil Curry",
    meal_type: "Dinner",
    prep_time: "30 min",
    ingredients: ["1/2 cup red lentils", "1/2 cup canned chickpeas, rinsed", "1/2 can (7oz) full-fat coconut milk", "1.5 cups vegetable broth", "1 tsp grated ginger", "1 tsp turmeric", "1/2 tsp cumin"],
    instructions: ["In a pot, combine lentils, broth, ginger, turmeric, and cumin. Bring to a boil, then simmer for 15 minutes.", "Stir in the chickpeas and coconut milk.", "Continue to simmer for another 10 minutes until lentils are soft and the curry has thickened.", "Serve over steamed cauliflower rice or a very small portion (1/3 cup) of quinoa."],
    gi_rating: "medium",
    hernia_safe: true,
    trigger_ingredients: ["ginger (if sensitive)"],
    nutrition: {
      calories: 490,
      carbs: 55,
      protein: 25,
      fiber: 15,
      sugar: 8,
      glycemic_load: 15
    },
    eating_tips: "This curry is very high in fiber which helps manage blood sugar, but the portion size is key. Serve with cauliflower rice to keep the glycemic load low.",
    tags: ["plant-based", "high-fiber", "vegan"]
  },
  {
    recipe_id: "D08",
    name: "Stuffed Bell Peppers with Turkey & Brown Rice",
    meal_type: "Dinner",
    prep_time: "45 min",
    ingredients: ["1 large yellow or orange bell pepper, halved", "4 oz ground turkey", "1/2 cup cooked brown rice", "1/2 cup finely chopped spinach", "1/4 cup chopped mushrooms", "1 tsp Italian seasoning"],
    instructions: ["Preheat oven to 375°F (190°C).", "In a skillet, cook ground turkey until browned. Drain any fat. Stir in cooked brown rice, spinach, mushrooms, and seasoning.", "Spoon the mixture into the bell pepper halves.", "Place in a baking dish with a little water in the bottom, cover with foil, and bake for 25 minutes. Uncover and bake for 10 more minutes."],
    gi_rating: "medium",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 420,
      carbs: 32,
      protein: 30,
      fiber: 9,
      sugar: 7,
      glycemic_load: 16
    },
    eating_tips: "The brown rice contributes most to the glycemic load. For a lower impact, use less rice and more non-starchy vegetables like mushrooms in the filling.",
    tags: ["high-protein", "balanced", "leftovers-friendly"]
  },
  {
    recipe_id: "D09",
    name: "Pan-Seared Trout with Roasted Carrots & Parsnips",
    meal_type: "Dinner",
    prep_time: "35 min",
    ingredients: ["1 (5oz) trout fillet", "1 large carrot, sliced", "1 large parsnip, sliced", "1 tbsp olive oil", "1 tsp dried thyme", "Salt and pepper"],
    instructions: ["Preheat oven to 425°F (220°C). Toss carrots and parsnips with half the olive oil, thyme, salt, and pepper. Roast for 20-25 minutes until tender.", "While vegetables roast, pat the trout fillet dry. Season with salt and pepper.", "Heat remaining olive oil in a non-stick skillet over medium-high heat. Place trout skin-side down and cook for 3-4 minutes until crispy. Flip and cook for another 2-3 minutes.", "Serve trout with roasted root vegetables."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 460,
      carbs: 30,
      protein: 32,
      fiber: 10,
      sugar: 12,
      glycemic_load: 8
    },
    eating_tips: "Trout skin is delicious and crispy when pan-seared. Roasting root vegetables brings out their natural sweetness.",
    tags: ["omega-3", "high-protein", "high-fiber"]
  },
  {
    recipe_id: "D10",
    name: "Tofu & Broccoli Stir-fry with Mild Sesame Sauce",
    meal_type: "Dinner",
    prep_time: "25 min",
    ingredients: ["5 oz extra-firm tofu, cubed", "2 cups broccoli florets", "1 tbsp sesame oil", "1 tbsp tamari or coconut aminos", "1 tsp grated ginger", "1/2 cup cooked quinoa"],
    instructions: ["Press tofu to remove excess water. In a small bowl, whisk together sesame oil, tamari, and ginger.", "Heat a large skillet or wok over medium-high heat. Add tofu and cook until golden on all sides. Remove from skillet.", "Add broccoli and a splash of water to the skillet, cover and steam for 3-4 minutes until tender-crisp.", "Return tofu to the skillet and pour the sauce over everything. Toss to coat.", "Serve immediately over quinoa."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: ["ginger (if sensitive)"],
    nutrition: {
      calories: 440,
      carbs: 34,
      protein: 25,
      fiber: 11,
      sugar: 6,
      glycemic_load: 9
    },
    eating_tips: "Pressing the tofu is key to getting a good texture. This is a quick, high-fiber, plant-based meal.",
    tags: ["plant-based", "vegan", "quick"]
  },
  {
    recipe_id: "D11",
    name: "Shepherd's Pie with Cauliflower Topping",
    meal_type: "Dinner",
    prep_time: "45 min",
    ingredients: ["5 oz ground turkey", "1/2 cup chopped carrots", "1/2 cup frozen peas", "1/2 cup low-sodium beef broth", "1 tsp dried thyme", "2 cups cauliflower florets", "1 tbsp olive oil"],
    instructions: ["Preheat oven to 400°F (200°C). Steam cauliflower until very tender, then mash with a fork or blender until smooth.", "Heat olive oil in a skillet. Cook ground turkey until browned. Add carrots and cook for 5 minutes. Stir in broth and thyme, then add peas. Simmer for 5 minutes.", "Transfer the turkey mixture to a small baking dish.", "Spread the cauliflower mash evenly over the top.", "Bake for 20 minutes, until the topping is lightly browned and the filling is bubbly."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 380,
      carbs: 20,
      protein: 32,
      fiber: 8,
      sugar: 10,
      glycemic_load: 6
    },
    eating_tips: "This version of a classic comfort dish uses a low-glycemic cauliflower topping instead of potatoes, making it much safer for blood sugar management.",
    tags: ["comfort-food", "low-carb", "high-protein"]
  },
  {
    recipe_id: "D12",
    name: "Deconstructed Chicken Souvlaki Bowl",
    meal_type: "Dinner",
    prep_time: "30 min",
    ingredients: ["5 oz chicken breast, cubed", "1 tsp olive oil", "1 tsp dried oregano", "1/2 cup cooked brown rice", "1/2 cup chopped cucumber", "2 tbsp plain Greek yogurt", "1 tsp fresh dill, chopped"],
    instructions: ["Toss chicken cubes with olive oil and oregano.", "Cook chicken in a skillet over medium-high heat until golden and cooked through (about 7-10 minutes).", "While chicken cooks, mix Greek yogurt and dill to make a simple tzatziki.", "Assemble your bowl: start with a base of brown rice, top with the cooked chicken and chopped cucumber. Add a dollop of the dill yogurt."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 410,
      carbs: 28,
      protein: 35,
      fiber: 5,
      sugar: 4,
      glycemic_load: 8
    },
    eating_tips: "This bowl has all the flavors of souvlaki without acidic lemon or garlic, which can be triggers. It's refreshing and high in protein.",
    tags: ["high-protein", "mediterranean", "balanced-bowl"]
  },
  {
    recipe_id: "D13",
    name: "One-Pan Sausage with Brussels & Butternut Squash",
    meal_type: "Dinner",
    prep_time: "40 min",
    ingredients: ["2 lean turkey or chicken sausage links, sliced", "1 cup Brussels sprouts, halved", "1 cup cubed butternut squash", "1 tbsp olive oil", "1/2 tsp dried sage"],
    instructions: ["Preheat oven to 400°F (200°C).", "On a large sheet pan, toss Brussels sprouts and butternut squash with olive oil and sage.", "Roast for 20 minutes.", "Add the sliced sausage to the pan and toss with the vegetables.", "Return to the oven and roast for another 10-15 minutes, until vegetables are tender and sausage is browned."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 450,
      carbs: 30,
      protein: 25,
      fiber: 11,
      sugar: 9,
      glycemic_load: 8
    },
    eating_tips: "Ensure sausage is lean and low in fat and sodium. This meal is incredibly simple and tastes even better the next day.",
    tags: ["one-pan", "high-fiber", "meal-prep"]
  },
  {
    recipe_id: "D14",
    name: "Creamy Avocado 'Pasta' with Shrimp",
    meal_type: "Dinner",
    prep_time: "20 min",
    ingredients: ["1/2 ripe avocado", "1/4 cup unsweetened almond milk", "1 tbsp fresh basil, chopped", "4 oz cooked shrimp", "1 cup cooked chickpea pasta"],
    instructions: ["In a blender, combine avocado, almond milk, and basil. Blend until a smooth, creamy sauce forms.", "Gently heat the cooked pasta and shrimp in a saucepan over low heat.", "Pour the avocado sauce over the pasta and shrimp, tossing gently to coat everything.", "Season with a pinch of salt and pepper. Serve immediately."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 430,
      carbs: 35,
      protein: 30,
      fiber: 11,
      sugar: 6,
      glycemic_load: 9
    },
    eating_tips: "This creamy sauce is made without dairy, relying on healthy fats from avocado. Chickpea pasta offers more fiber and protein than traditional pasta.",
    tags: ["dairy-free", "healthy-fats", "quick"]
  },
  {
    recipe_id: "D15",
    name: "Lemon Herb Baked Tilapia with Roasted Broccoli",
    meal_type: "Dinner",
    prep_time: "25 min",
    ingredients: ["1 (5oz) tilapia fillet", "2 cups broccoli florets", "1 tbsp olive oil", "1 tsp dried oregano", "1/2 tsp lemon zest", "Pinch of salt and pepper"],
    instructions: ["Preheat oven to 400°F (200°C).", "Toss broccoli florets with half the olive oil, salt, and pepper on a baking sheet. Roast for 10 minutes.", "While broccoli roasts, rub the tilapia fillet with the remaining olive oil, oregano, and lemon zest.", "Add the tilapia to the baking sheet and roast for another 10-12 minutes, until the fish is flaky and broccoli is tender-crisp."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 380,
      carbs: 12,
      protein: 35,
      fiber: 7,
      sugar: 4,
      glycemic_load: 2
    },
    eating_tips: "Using lemon zest provides flavor without the acidity of lemon juice. This is a very light, easy-to-digest, and high-protein meal.",
    tags: ["one-pan", "lean-protein", "low-carb"]
  },
  {
    recipe_id: "S04",
    name: "Steamed Edamame with Sea Salt",
    meal_type: "Snack",
    prep_time: "5 min",
    ingredients: ["1 cup frozen shelled edamame", "Pinch of sea salt"],
    instructions: ["Steam or microwave edamame according to package directions.", "Sprinkle with a pinch of sea salt and serve warm."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 180,
      carbs: 13,
      protein: 15,
      fiber: 8,
      sugar: 3,
      glycemic_load: 4
    },
    eating_tips: "The combination of protein and fiber provides long-lasting energy. Eat them one by one to encourage slower, more mindful eating.",
    tags: ["high-protein", "high-fiber", "vegan", "quick"]
  },
  {
    recipe_id: "S05",
    name: "Celery Sticks with Sunflower Seed Butter",
    meal_type: "Snack",
    prep_time: "3 min",
    ingredients: ["2 medium celery stalks", "1.5 tbsp sunflower seed butter"],
    instructions: ["Wash and trim celery stalks, cutting them into manageable sticks.", "Spread sunflower seed butter evenly into the groove of each stalk."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 150,
      carbs: 7,
      protein: 5,
      fiber: 3,
      sugar: 4,
      glycemic_load: 2
    },
    eating_tips: "Sunflower seed butter is a great alternative to peanut butter and provides healthy fats that help with satiety.",
    tags: ["healthy-fats", "low-carb", "quick", "portable"]
  },
  {
    recipe_id: "S06",
    name: "Avocado Rice Cakes with Hemp Seeds",
    meal_type: "Snack",
    prep_time: "4 min",
    ingredients: ["2 plain brown rice cakes", "1/4 ripe avocado", "1 tsp hemp seeds", "Pinch of salt"],
    instructions: ["Mash the avocado in a small bowl with a pinch of salt.", "Spread the mashed avocado evenly over the two rice cakes.", "Sprinkle with hemp seeds and serve immediately."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 170,
      carbs: 20,
      protein: 5,
      fiber: 6,
      sugar: 1,
      glycemic_load: 7
    },
    eating_tips: "Choose brown rice cakes for more fiber. The healthy fats from avocado help to slow down the digestion of carbohydrates.",
    tags: ["healthy-fats", "quick", "vegan"]
  },
  {
    recipe_id: "S07",
    name: "Cucumber & Turkey Roll-Ups",
    meal_type: "Snack",
    prep_time: "5 min",
    ingredients: ["4 oz sliced roasted turkey breast (low-sodium)", "1/4 cup cucumber, cut into thin matchsticks"],
    instructions: ["Lay the turkey slices flat.", "Place a few cucumber matchsticks at one end of each turkey slice and roll up tightly."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 130,
      carbs: 2,
      protein: 24,
      fiber: 1,
      sugar: 1,
      glycemic_load: 0
    },
    eating_tips: "A light, refreshing, and high-protein snack that won't weigh you down. Ensure turkey is low-sodium and free of additives.",
    tags: ["high-protein", "low-carb", "no-cook", "portable"]
  },
  {
    recipe_id: "S08",
    name: "No-Bake Apricot & Almond Bites",
    meal_type: "Snack",
    prep_time: "5 min",
    ingredients: ["4 dried apricots, finely chopped", "2 tbsp almond flour", "1 tbsp unsweetened shredded coconut", "1/2 tbsp water"],
    instructions: ["In a small bowl, mix the chopped apricots, almond flour, and coconut.", "Add the water and mix with your hands until a sticky dough forms.", "Roll into two small balls. Eat immediately or chill to firm up."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 180,
      carbs: 20,
      protein: 4,
      fiber: 4,
      sugar: 15,
      glycemic_load: 6
    },
    eating_tips: "These bites provide a quick energy boost from natural sugars, balanced by the fats and fiber from almonds. Make a batch ahead for easy snacking.",
    tags: ["quick-energy", "make-ahead", "gluten-free"]
  },
  {
    recipe_id: "DS03",
    name: "Half Baked Apple with Cinnamon Oat Crumble",
    meal_type: "Dessert",
    prep_time: "20 min",
    ingredients: ["1/2 medium Gala apple", "1 tbsp rolled oats", "1 tsp chopped pecans", "1/4 tsp cinnamon", "1 tsp water"],
    instructions: ["Preheat oven to 375°F (190°C).", "Place the apple half, cut-side up, in a small baking dish. Add water to the dish.", "In a small bowl, mix oats, pecans, and cinnamon. Sprinkle this mixture over the apple.", "Bake for 15-20 minutes, until the apple is tender and the topping is golden."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 120,
      carbs: 15,
      protein: 2,
      fiber: 4,
      sugar: 8,
      glycemic_load: 4
    },
    eating_tips: "Peeling the apple can make it even easier to digest. Let it cool slightly before eating.",
    tags: ["warm-dessert", "high-fiber", "naturally-sweet"]
  },
  {
    recipe_id: "DS04",
    name: "Creamy Coconut & Cardamom Pudding",
    meal_type: "Dessert",
    prep_time: "5 min (plus 2 hours chilling)",
    ingredients: ["2 tbsp chia seeds", "1/2 cup light coconut milk (from a can)", "1/4 tsp ground cardamom", "1 tsp pure maple syrup", "1 tbsp toasted unsweetened shredded coconut for topping"],
    instructions: ["In a small jar or bowl, whisk together chia seeds, light coconut milk, cardamom, and maple syrup.", "Let it sit for 5 minutes, then whisk again to prevent clumps.", "Cover and refrigerate for at least 2 hours, or until thick and set.", "Before serving, top with toasted shredded coconut."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 180,
      carbs: 15,
      protein: 4,
      fiber: 8,
      sugar: 5,
      glycemic_load: 3
    },
    eating_tips: "This pudding is very gentle on the stomach. The high fiber content from chia seeds promotes a feeling of fullness.",
    tags: ["make-ahead", "creamy", "dairy-free", "fiber-rich"]
  },
  {
    recipe_id: "DS05",
    name: "Banana & Almond 'Nice Cream'",
    meal_type: "Dessert",
    prep_time: "5 min",
    ingredients: ["1/2 medium banana, frozen in chunks", "1 tbsp unsweetened almond butter", "1 tbsp unsweetened almond milk (if needed)"],
    instructions: ["Place the frozen banana chunks and almond butter in a high-speed blender or food processor.", "Blend on high, scraping down the sides as needed, until the mixture is smooth and creamy like soft-serve ice cream. Add a splash of almond milk only if necessary to help it blend.", "Serve immediately for a soft-serve texture, or transfer to a freezer-safe container and freeze for 30 minutes for a firmer scoop."],
    gi_rating: "low",
    hernia_safe: true,
    trigger_ingredients: [],
    nutrition: {
      calories: 145,
      carbs: 15,
      protein: 4,
      fiber: 3,
      sugar: 7,
      glycemic_load: 4
    },
    eating_tips: "Eating this slowly allows your body to register fullness and prevents discomfort from the cold temperature.",
    tags: ["frozen-treat", "dairy-free", "vegan", "quick"]
  }
];