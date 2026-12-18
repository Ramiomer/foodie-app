export const categories = [
  'Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Salad',
  'Soup', 'Pasta', 'Seafood', 'Vegan', 'Drinks',
];

export const recipes = [
  {
    id: '1',
    category: 'Breakfast',
    name: 'Fluffy Pancakes',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600',
    ingredients: ['2 cups flour', '2 eggs', '1 cup milk', '2 tbsp sugar'],
    instructions: [
      'Mix the dry ingredients in a bowl.',
      'Whisk in the eggs and milk until smooth.',
      'Pour batter onto a hot pan and flip when bubbles appear.',
    ],
    prepTime: '20 min',
    servings: 4,
    calories: 350,
    difficulty: 'Easy',
  },
  {
    id: '2',
    category: 'Breakfast',
    name: 'Veggie Omelette',
    image: 'https://images.unsplash.com/photo-1510693206972-df098062cb71?w=600',
    ingredients: ['3 eggs', '1 tomato', '1 bell pepper', 'Salt', 'Pepper'],
    instructions: [
      'Chop the vegetables.',
      'Beat the eggs with salt and pepper.',
      'Cook the vegetables, add the eggs, and fold.',
    ],
    prepTime: '10 min',
    servings: 1,
    calories: 280,
    difficulty: 'Easy',
  },
  // كمّل باقي الوصفات بنفس الشكل
];