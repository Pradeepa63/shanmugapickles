
export interface Product {
  id: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  image: string;
  images: string[];
  category: "dill" | "spicy" | "sweet" | "specialty";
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
    image: "https://images.unsplash.com/photo-1584736328218-dc4f0eccb976?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1584736328218-dc4f0eccb976?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1593483728608-08a571589d5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1607398202937-38aa9d17a94e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    category: "dill",
    shortDescription: "Traditional dill pickle with a crisp texture and perfect tang.",
    description: "Our Classic Dill Pickle is made using a family recipe that's been perfected over generations. Each cucumber is hand-selected for quality and freshness, then pickled in small batches with fresh dill, garlic, and our special blend of spices. The result is a perfectly crunchy pickle with a balanced tang that pairs well with sandwiches or enjoys straight from the jar.",
    ingredients: [
      "Cucumbers",
      "Water",
      "Vinegar",
      "Salt",
      "Fresh Dill",
      "Garlic",
      "Mustard Seed",
      "Coriander"
    ],
    nutritionalInfo: {
      servingSize: "1 pickle (35g)",
      calories: 15,
      fat: 0,
      carbs: 3,
      protein: 0,
      sodium: 380
    },
    reviews: {
      average: 4.7,
      count: 128
    },
    tags: ["traditional", "classic", "tangy", "crunchy"],
    isBestSeller: true
  },
  {
    id: "garlic-dill-pickle",
    name: "Garlic Dill Pickle",
    price: 9.49,
    image: "https://images.unsplash.com/photo-1593483728608-08a571589d5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1593483728608-08a571589d5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584736328218-dc4f0eccb976?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1607398202937-38aa9d17a94e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    category: "dill",
    shortDescription: "Dill pickle infused with roasted garlic for an aromatic flavor profile.",
    description: "For garlic lovers, our Garlic Dill Pickle is the perfect choice. We take our classic dill pickle and add generous amounts of roasted garlic for an intensely aromatic and flavorful experience. Each bite delivers a satisfying crunch with a bold garlic punch that complements the herbaceous dill and tangy brine. Perfect for those who appreciate a more robust flavor profile.",
    ingredients: [
      "Cucumbers",
      "Water",
      "Vinegar",
      "Salt",
      "Fresh Dill",
      "Roasted Garlic",
      "Garlic Powder",
      "Mustard Seed",
      "Coriander"
    ],
    nutritionalInfo: {
      servingSize: "1 pickle (35g)",
      calories: 15,
      fat: 0,
      carbs: 3,
      protein: 0,
      sodium: 390
    },
    reviews: {
      average: 4.9,
      count: 94
    },
    tags: ["garlic", "aromatic", "flavorful", "crunchy"],
    isNewArrival: true
  },
  {
    id: "spicy-pickle",
    name: "Spicy Habanero Pickle",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1607398202937-38aa9d17a94e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1607398202937-38aa9d17a94e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1593483728608-08a571589d5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584736328218-dc4f0eccb976?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    category: "spicy",
    shortDescription: "A fiery pickle with habanero peppers for heat seekers.",
    description: "Our Spicy Habanero Pickle is not for the faint of heart. We've taken our classic dill pickle and cranked up the heat with fresh habanero peppers and red pepper flakes. Each crunchy bite starts with our signature tangy flavor and builds to a pleasant burn that lingers just long enough. A perfect accompaniment to sandwiches, burgers, or for those times when you need to add some excitement to your snacking.",
    ingredients: [
      "Cucumbers",
      "Water",
      "Vinegar",
      "Salt",
      "Fresh Dill",
      "Habanero Peppers",
      "Red Pepper Flakes",
      "Garlic",
      "Mustard Seed"
    ],
    nutritionalInfo: {
      servingSize: "1 pickle (35g)",
      calories: 15,
      fat: 0,
      carbs: 3,
      protein: 0,
      sodium: 380
    },
    reviews: {
      average: 4.5,
      count: 76
    },
    tags: ["spicy", "hot", "habanero", "fiery"],
    isBestSeller: true
  },
  {
    id: "sweet-bread-and-butter-pickle",
    name: "Sweet Bread & Butter Pickle",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1595511890736-b2e644bf378d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1595511890736-b2e644bf378d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584736328218-dc4f0eccb976?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1607398202937-38aa9d17a94e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    category: "sweet",
    shortDescription: "Sweet and tangy sliced pickles perfect for sandwiches and burgers.",
    description: "Our Sweet Bread & Butter Pickles offer the perfect balance of sweetness and tanginess. These thinly sliced pickles are made with a special blend of spices, creating a complex flavor profile that enhances any sandwich or burger. The delicate crunch and sweet-tart flavor make them a favorite even among those who don't typically enjoy pickles. Try them on a grilled cheese sandwich for an elevated experience!",
    ingredients: [
      "Cucumbers",
      "Water",
      "Vinegar",
      "Sugar",
      "Salt",
      "Mustard Seed",
      "Celery Seed",
      "Turmeric",
      "Onion"
    ],
    nutritionalInfo: {
      servingSize: "1 oz (28g)",
      calories: 30,
      fat: 0,
      carbs: 7,
      protein: 0,
      sodium: 220
    },
    reviews: {
      average: 4.6,
      count: 103
    },
    tags: ["sweet", "tangy", "sandwich", "sliced"]
  },
  {
    id: "honey-sweet-pickle",
    name: "Honey Sweet Pickle",
    price: 9.99,
    compareAtPrice: 11.99,
    image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1595511890736-b2e644bf378d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584736328218-dc4f0eccb976?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    category: "sweet",
    shortDescription: "Cucumber pickles sweetened with pure honey for a natural sweetness.",
    description: "Our Honey Sweet Pickles use locally-sourced honey instead of refined sugar for a naturally sweet and complex flavor. These pickles maintain their crunch while delivering a balanced sweetness that's never cloying. The subtle floral notes from the honey complement the cucumber's natural freshness, creating a uniquely delicious pickle that works beautifully as a condiment or straight from the jar.",
    ingredients: [
      "Cucumbers",
      "Water",
      "Vinegar",
      "Honey",
      "Salt",
      "Cinnamon",
      "Cloves",
      "Allspice",
      "Ginger"
    ],
    nutritionalInfo: {
      servingSize: "1 oz (28g)",
      calories: 35,
      fat: 0,
      carbs: 8,
      protein: 0,
      sodium: 210
    },
    reviews: {
      average: 4.8,
      count: 67
    },
    tags: ["honey", "natural", "sweet", "no refined sugar"],
    isOnSale: true
  },
  {
    id: "cucumber-kimchi-pickle",
    name: "Cucumber Kimchi Pickle",
    price: 11.99,
    image: "https://images.unsplash.com/photo-1583224964978-2d1c9826ab4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1583224964978-2d1c9826ab4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1607398202937-38aa9d17a94e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1593483728608-08a571589d5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    category: "specialty",
    shortDescription: "Fusion pickle combining traditional pickling with Korean kimchi spices.",
    description: "Our Cucumber Kimchi Pickle is where East meets West in perfect harmony. We've combined traditional pickling techniques with the spicy, umami-rich flavors of Korean kimchi. Fermented with gochugaru (Korean red pepper flakes), garlic, ginger, and fish sauce, these pickles develop a complex depth of flavor that's both spicy and savory. The perfect accompaniment to rice dishes, noodles, or as part of a charcuterie board for adventurous eaters.",
    ingredients: [
      "Cucumbers",
      "Water",
      "Vinegar",
      "Salt",
      "Gochugaru (Korean Red Pepper Flakes)",
      "Garlic",
      "Ginger",
      "Fish Sauce",
      "Scallions"
    ],
    nutritionalInfo: {
      servingSize: "1 oz (28g)",
      calories: 15,
      fat: 0,
      carbs: 3,
      protein: 1,
      sodium: 410
    },
    reviews: {
      average: 4.4,
      count: 46
    },
    tags: ["fusion", "spicy", "fermented", "umami"],
    isNewArrival: true
  },
  {
    id: "dill-pickle-spears",
    name: "Dill Pickle Spears",
    price: 8.49,
    image: "https://images.unsplash.com/photo-1584736328223-4c8b670ef4b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1584736328223-4c8b670ef4b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584736328218-dc4f0eccb976?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1593483728608-08a571589d5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    category: "dill",
    shortDescription: "Crisp dill pickle spears perfect for snacking or alongside sandwiches.",
    description: "Our Dill Pickle Spears are cut to the perfect size for snacking or serving alongside sandwiches and burgers. Using the same family recipe as our Classic Dill Pickles, these spears maintain the perfect crunch and balanced flavor profile that our customers love. The spear cut creates more surface area for the brine to penetrate, resulting in a consistently flavorful pickle in every bite.",
    ingredients: [
      "Cucumbers",
      "Water",
      "Vinegar",
      "Salt",
      "Fresh Dill",
      "Garlic",
      "Mustard Seed",
      "Coriander"
    ],
    nutritionalInfo: {
      servingSize: "1 spear (30g)",
      calories: 12,
      fat: 0,
      carbs: 3,
      protein: 0,
      sodium: 340
    },
    reviews: {
      average: 4.7,
      count: 89
    },
    tags: ["spears", "snacking", "lunch", "dill"]
  },
  {
    id: "whiskey-sour-pickle",
    name: "Whiskey Sour Pickle",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1591379432329-5c786951f47e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1591379432329-5c786951f47e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583224964978-2d1c9826ab4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ],
    category: "specialty",
    shortDescription: "Craft pickle infused with whiskey and citrus for a sophisticated flavor.",
    description: "Our Whiskey Sour Pickle is a sophisticated take on the classic dill pickle. We've infused our brine with premium Kentucky bourbon, lemon, and a touch of simple syrup to create a pickle that captures the essence of the classic cocktail. The whiskey adds depth without overpowering, while the citrus brings brightness to each crunchy bite. These pickles make an excellent garnish for craft cocktails or a unique addition to a charcuterie board.",
    ingredients: [
      "Cucumbers",
      "Water",
      "Vinegar",
      "Salt",
      "Bourbon Whiskey",
      "Lemon Juice",
      "Cane Sugar",
      "Fresh Dill",
      "Orange Peel"
    ],
    nutritionalInfo: {
      servingSize: "1 pickle (35g)",
      calories: 20,
      fat: 0,
      carbs: 4,
      protein: 0,
      sodium: 350
    },
    reviews: {
      average: 4.9,
      count: 37
    },
    tags: ["whiskey", "craft", "cocktail", "gourmet"],
    isNewArrival: true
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
