
import { MenuItem } from './types';

export const MENU_DATA: Record<string, MenuItem[]> = {
  "Aloo Fries": [
    { name: "Aloo Fries Medium", price: 70, category: "Aloo Fries", details: "Hand-cut crispy classic fries." },
    { name: "Aloo Fries Large", price: 130, category: "Aloo Fries", details: "Double the goodness." },
    { name: "Cajun & Garlic Fries", price: 150, category: "Aloo Fries", details: "The perfect spice blend." },
    { name: "Chili Fries", price: 160, category: "Aloo Fries" },
    { name: "Cheesy Fries", price: 170, category: "Aloo Fries", details: "Loaded with melty cheese." },
    { name: "Chicken Makhani Fries", price: 190, category: "Aloo Fries", details: "Fusion at its best." },
  ],
  "Da Aloo Special": [
    { name: "Battered Fries", price: 180, category: "Da Aloo Special" },
    { name: "Fried Pizza Ball", price: 180, category: "Da Aloo Special" },
  ],
  "Spirals": [
    { name: "Masala Spiral", price: 90, category: "Spirals" },
    { name: "Cheesy Spiral", price: 120, category: "Spirals" }
  ],
  "Katti Roll": [
    { name: "Veg Katti Roll", price: 120, category: "Katti Roll" },
    { name: "Buff Katti Roll", price: 160, category: "Katti Roll" },
    { name: "Chicken Katti Roll", price: 180, category: "Katti Roll" }
  ],
  "Mo:Mo": [
    {
      name: "Aloo Mo:Mo",
      price: 100,
      category: "Mo:Mo",
      details: "House signature dumplings.",
      variants: [
        { name: "Steam", price: 100 },
        { name: "Kothey", price: 120 },
        { name: "Fried", price: 130 },
        { name: "Jhol", price: 140 },
        { name: "Chilli", price: 150 }
      ]
    },
    {
      name: "Buff Mo:Mo",
      price: 130,
      category: "Mo:Mo",
      variants: [
        { name: "Steam", price: 130 },
        { name: "Kothey", price: 140 },
        { name: "Fried", price: 150 },
        { name: "Jhol", price: 160 },
        { name: "Chilli", price: 180 }
      ]
    }
  ],
  "Burger": [
    {
      name: "Aloo Tikki Burger",
      price: 160,
      category: "Burger",
      extras: [{ name: "Add Cheese", price: 50 }]
    },
    {
      name: "Chicken Burger",
      price: 220,
      category: "Burger",
      extras: [{ name: "Add Cheese", price: 50 }]
    }
  ],
  "Fried Rice": [
    { name: "Veg Fried Rice", price: 130, category: "Fried Rice" },
    { name: "Chicken Fried Rice", price: 180, category: "Fried Rice" }
  ],
  "Cold Drinks": [
    { name: "Coke / Fanta / Sprite", price: 70, category: "Cold Drinks" },
    { name: "Cold Coffee", price: 120, category: "Cold Drinks" }
  ]
};

export const CATEGORY_ICONS: Record<string, string> = {
  "Aloo Fries": "🍟",
  "Da Aloo Special": "🌟",
  "Spirals": "🌀",
  "Katti Roll": "🌯",
  "Mo:Mo": "🥟",
  "Burger": "🍔",
  "Fried Rice": "🍚",
  "Cold Drinks": "🥤"
};
