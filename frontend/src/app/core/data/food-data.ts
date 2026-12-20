import { Food } from '../model/food.model';

export const FOOD_DATA: Food[] = [

  {
    id: 1,
    name: 'Margherita Pizza',
    category: 'Pizza',
    description: 'Classic pizza with mozzarella cheese and fresh basil.',
    price: 299,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600',
    rating: 4.8,
    isVeg: true,
    isPopular: true,
    isAvailable: true,
    preparationTime: 20,
    ingredients: [
      'Mozzarella',
      'Tomato',
      'Basil',
      'Pizza Dough'
    ],
    allergens: ['Milk', 'Wheat']
  },

  {
    id: 2,
    name: 'Chicken Burger',
    category: 'Burger',
    description: 'Juicy grilled chicken with fresh vegetables and cheese.',
    price: 249,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600',
    rating: 4.6,
    isVeg: false,
    isPopular: true,
    isAvailable: true,
    preparationTime: 15,
    ingredients: [
      'Chicken',
      'Cheese',
      'Lettuce',
      'Burger Bun',
      'Mayonnaise'
    ],
    allergens: ['Milk', 'Wheat', 'Egg']
  },

  {
    id: 3,
    name: 'Paneer Butter Masala',
    category: 'Main Course',
    description: 'Soft paneer cooked in rich and creamy tomato gravy.',
    price: 319,
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600',
    rating: 4.9,
    isVeg: true,
    isPopular: true,
    isAvailable: true,
    preparationTime: 25,
    ingredients: [
      'Paneer',
      'Butter',
      'Tomato',
      'Cashew',
      'Cream'
    ],
    allergens: ['Milk', 'Cashew']
  },

  {
    id: 4,
    name: 'Chicken Biryani',
    category: 'Main Course',
    description: 'Aromatic basmati rice cooked with chicken and spices.',
    price: 349,
    image: 'https://images.unsplash.com/photo-1563379091339-03246963d51a?w=600',
    rating: 4.8,
    isVeg: false,
    isPopular: true,
    isAvailable: true,
    preparationTime: 30,
    ingredients: [
      'Chicken',
      'Basmati Rice',
      'Curd',
      'Spices'
    ],
    allergens: ['Milk']
  },

  {
    id: 5,
    name: 'French Fries',
    category: 'Starters',
    description: 'Golden crispy potato fries served with tomato ketchup.',
    price: 149,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600',
    rating: 4.5,
    isVeg: true,
    isPopular: false,
    isAvailable: true,
    preparationTime: 10,
    ingredients: [
      'Potato',
      'Salt',
      'Oil'
    ],
    allergens: []
  },

  {
    id: 6,
    name: 'Chocolate Brownie',
    category: 'Desserts',
    description: 'Warm chocolate brownie with a rich chocolate flavour.',
    price: 199,
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600',
    rating: 4.7,
    isVeg: false,
    isPopular: true,
    isAvailable: true,
    preparationTime: 10,
    ingredients: [
      'Chocolate',
      'Butter',
      'Flour',
      'Egg',
      'Sugar'
    ],
    allergens: ['Milk', 'Wheat', 'Egg']
  },

  {
    id: 7,
    name: 'Cold Coffee',
    category: 'Beverages',
    description: 'Refreshing chilled coffee blended with creamy milk.',
    price: 159,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600',
    rating: 4.6,
    isVeg: true,
    isPopular: false,
    isAvailable: true,
    preparationTime: 5,
    ingredients: [
      'Coffee',
      'Milk',
      'Sugar',
      'Ice'
    ],
    allergens: ['Milk']
  },

  {
    id: 8,
    name: 'Garden Salad',
    category: 'Starters',
    description: 'Fresh vegetables and greens with a light dressing.',
    price: 179,
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600',
    rating: 4.4,
    isVeg: true,
    isPopular: false,
    isAvailable: true,
    preparationTime: 10,
    ingredients: [
      'Lettuce',
      'Tomato',
      'Cucumber',
      'Olive Oil'
    ],
    allergens: []
  }

];
