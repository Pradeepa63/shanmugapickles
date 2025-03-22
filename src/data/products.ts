
export interface Product {
  id: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  image: string;
  images: string[];
  category: "dill" | "spicy" | "sweet" | string; // Added string to accommodate dynamic categories
  shortDescription: string;
  description: string;
  ingredients: string[];
  nutritionalInfo: {
    servingSize: string;
    calories: number;
    fat: number;
    carbs: number;
    protein: number;
    sodium: number;
  };
  reviews: {
    average: number;
    count: number;
  };
  tags: string[];
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isOnSale?: boolean;
}

export const products: Product[] = [
  {
    id: "classic-dill-pickle",
    name: "Classic Dill Pickle",
    price: 8.99,
    image: "/dili.jpg",
    images: [
    "/dili.jpg"
  
    ],
    category: "dill",
    shortDescription: "Traditional dill pickle with a crisp texture and perfect tang.",
    description: "Our Classic Dill Pickle is made using a family recipe...",
    ingredients: ["Cucumbers", "Water", "Vinegar", "Salt", "Fresh Dill", "Garlic", "Mustard Seed", "Coriander"],
    nutritionalInfo: {
      servingSize: "1 pickle (35g)",
      calories: 15,
      fat: 0,
      carbs: 3,
      protein: 0,
      sodium: 380
    },
    reviews: { average: 4.7, count: 128 },
    tags: ["traditional", "classic", "tangy", "crunchy"],
    isBestSeller: true
  },
  {
    id: "spicy-pickle",
    name: "Spicy Habanero Pickle",
    price: 9.99,
    image: "/spciy.jpg",
    images: [
      "/spciy.jpg",

    ],
    category: "spicy",
    shortDescription: "A fiery pickle with habanero peppers for heat seekers.",
    description: "Our Spicy Habanero Pickle is not for the faint of heart...",
    ingredients: ["Cucumbers", "Water", "Vinegar", "Salt", "Fresh Dill", "Habanero Peppers", "Red Pepper Flakes", "Garlic", "Mustard Seed"],
    nutritionalInfo: {
      servingSize: "1 pickle (35g)",
      calories: 15,
      fat: 0,
      carbs: 3,
      protein: 0,
      sodium: 380
    },
    reviews: { average: 4.5, count: 76 },
    tags: ["spicy", "hot", "habanero", "fiery"],
    isBestSeller: true
  },
  {
    id: "sweet-bread-and-butter-pickle",
    name: "Sweet Bread & Butter Pickle",
    price: 8.99,
    image: "/bread.jpg",
    images: [

      "/bread.jpg"
    ],
    category: "sweet",
    shortDescription: "Sweet and tangy sliced pickles perfect for sandwiches and burgers.",
    description: "Our Sweet Bread & Butter Pickles offer the perfect balance of sweetness...",
    ingredients: ["Cucumbers", "Water", "Vinegar", "Sugar", "Salt", "Mustard Seed", "Celery Seed", "Turmeric", "Onion"],
    nutritionalInfo: {
      servingSize: "1 oz (28g)",
      calories: 30,
      fat: 0,
      carbs: 7,
      protein: 0,
      sodium: 220
    },
    reviews: { average: 4.6, count: 103 },
    tags: ["sweet", "tangy", "sandwich", "sliced"]
  }
];


export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getRelatedProducts = (product: Product, limit: number = 4): Product[] => {
  return products
    .filter(p => p.id !== product.id && (p.category === product.category || p.tags.some(tag => product.tags.includes(tag))))
    .sort(() => 0.5 - Math.random())
    .slice(0, limit);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => product.category === category);
};

export const getNewArrivals = (limit: number = 4): Product[] => {
  return products
    .filter(product => product.isNewArrival)
    .sort(() => 0.5 - Math.random())
    .slice(0, limit);
};

export const getBestSellers = (limit: number = 4): Product[] => {
  return products
    .filter(product => product.isBestSeller)
    .sort(() => 0.5 - Math.random())
    .slice(0, limit);
};

export const getOnSaleProducts = (limit: number = 4): Product[] => {
  return products
    .filter(product => product.isOnSale)
    .sort(() => 0.5 - Math.random())
    .slice(0, limit);
};
