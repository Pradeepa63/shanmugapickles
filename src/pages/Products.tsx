
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { SlidersHorizontal, X, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ProductCard from "../components/ui/ProductCard";
import { Product } from "../data/products";

const Products = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  
  const initialCategory = queryParams.get("category") || "";
  const initialSearch = queryParams.get("search") || "";
  const initialPriceRange = [
    parseInt(queryParams.get("minPrice") || "0"),
    parseInt(queryParams.get("maxPrice") || "5000")
  ];

  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<{id: string, name: string}[]>([
    { id: "", name: "All Categories" }
  ]);
  const [category, setCategory] = useState<string>(initialCategory);
  const [priceRange, setPriceRange] = useState<number[]>(initialPriceRange);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  
  // Fetch categories from Supabase
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data, error } = await supabase
          .from('categories')
          .select('id, name')
          .order('name', { ascending: true });
          
        if (error) {
          console.error("Error fetching categories:", error);
          return;
        }
        
        if (data && data.length > 0) {
          setCategories([
            { id: "", name: "All Categories" },
            ...data
          ]);
        }
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      }
    };
    
    fetchCategories();
  }, []);

  // Fetch products from Supabase
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('pickles')
        .select('*, categories(name)')
        .order('created_at', { ascending: false });
        
      if (error) {
        console.error("Error fetching products:", error);
        return;
      }
      
      if (data && data.length > 0) {
        // Transform Supabase data to match the Product type
        const transformedProducts: Product[] = data.map(item => ({
          id: item.id,
          name: item.name,
          price: item.amount,
          compareAtPrice: undefined,
          image: item.image || "/dili.jpg",
          images: [item.image || "/dili.jpg"],
          category: item.categories?.name || "dill",
          shortDescription: item.description || "A delicious pickle",
          description: item.description || "A delicious pickle with amazing flavor",
          ingredients: ["Cucumbers", "Water", "Vinegar", "Salt"],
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
            count: 0
          },
          tags: [],
          isNewArrival: false,
          isBestSeller: true,
          isOnSale: false
        }));
        
        setAllProducts(transformedProducts);
      }
    } catch (err) {
      console.error("Failed to fetch products:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Filter products based on search, category, and price
  useEffect(() => {
    if (allProducts.length === 0) return;
    
    setIsLoading(true);

    const loadingTimeout = setTimeout(() => {
      let result = [...allProducts];

      if (category) {
        result = result.filter(product => {
          // Check if the product's category matches the selected category ID
          const categoryMatch = allProducts.find(p => p.id === product.id)?.category === category;
          return categoryMatch;
        });
      }

      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        result = result.filter(
          product => 
            product.name.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query) ||
            product.tags.some(tag => tag.toLowerCase().includes(query))
        );
      }

      result = result.filter(
        product => product.price >= priceRange[0] && product.price <= priceRange[1]
      );

      setFilteredProducts(result);
      setIsLoading(false);

      const params = new URLSearchParams();
      if (category) params.set("category", category);
      if (searchQuery) params.set("search", searchQuery);
      if (priceRange[0] > 0) params.set("minPrice", priceRange[0].toString());
      if (priceRange[1] < 5000) params.set("maxPrice", priceRange[1].toString());

      navigate({ search: params.toString() }, { replace: true });
    }, 300);

    return () => clearTimeout(loadingTimeout);
  }, [category, priceRange, searchQuery, allProducts, navigate]);

  const handleCategoryChange = (value: string) => {
    setCategory(value);
    setMobileFiltersOpen(false);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const handlePriceChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    const numValue = parseInt(value);
    
    if (name === "minPrice") {
      setPriceRange([numValue, priceRange[1]]);
    } else if (name === "maxPrice") {
      setPriceRange([priceRange[0], numValue]);
    }
  };

  const clearFilters = () => {
    setCategory("");
    setPriceRange([0, 5000]);
    setSearchQuery("");
    setMobileFiltersOpen(false);
  };

  const renderFilters = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-medium text-pickle-800 mb-3">Search</h3>
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Search pickles..."
          className="w-full px-3 py-2 border border-cream-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500"
        />
      </div>
      
      <div>
        <h3 className="font-medium text-pickle-800 mb-3">Categories</h3>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label key={cat.id} className="flex items-center">
              <input
                type="radio"
                name="category"
                checked={category === cat.id}
                onChange={() => handleCategoryChange(cat.id)}
                className="w-4 h-4 text-pickle-500 border-cream-300 focus:ring-pickle-500"
              />
              <span className="ml-2 text-pickle-600">{cat.name}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-medium text-pickle-800 mb-3">Price Range</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-pickle-600">Min Price</label>
            <input
              type="number"
              name="minPrice"
              value={priceRange[0]}
              onChange={handlePriceChange}
              min="0"
              max={priceRange[1]}
              className="w-full mt-1 px-3 py-2 border border-cream-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500"
            />
          </div>
          <div>
            <label className="text-sm text-pickle-600">Max Price</label>
            <input
              type="number"
              name="maxPrice"
              value={priceRange[1]}
              onChange={handlePriceChange}
              min={priceRange[0]}
              className="w-full mt-1 px-3 py-2 border border-cream-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500"
            />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="heading-lg text-pickle-800 mb-2">Shop Our Pickles</h1>
            <p className="text-pickle-600 max-w-2xl">
              Browse our selection of handcrafted pickles, made with love using traditional methods and premium ingredients.
            </p>
          </div>

          <div className="lg:hidden mb-6">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="w-full flex items-center justify-center gap-2 py-3 border border-cream-300 rounded-lg text-pickle-600 font-medium"
            >
              <SlidersHorizontal size={18} />
              Filters
            </button>
          </div>

          {mobileFiltersOpen && (
            <div className="fixed inset-0 z-50 bg-black/50 flex justify-end">
              <div className="bg-white w-4/5 h-full p-6 overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-lg font-medium text-pickle-800">Filters</h2>
                  <button
                    onClick={() => setMobileFiltersOpen(false)}
                    className="text-pickle-600"
                  >
                    <X size={24} />
                  </button>
                </div>
                {renderFilters()}
                <div className="mt-8 pt-6 border-t border-cream-200">
                  <button
                    onClick={clearFilters}
                    className="w-full py-2 text-center text-white bg-pickle-600 rounded-md hover:bg-pickle-700 transition-colors"
                  >
                    Clear All Filters
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col lg:flex-row gap-8">
            <div className="hidden lg:block w-64 flex-shrink-0">
              {renderFilters()}
              <div className="mt-8 pt-6 border-t border-cream-200">
                <button
                  onClick={clearFilters}
                  className="w-full py-2 text-center text-white bg-pickle-600 rounded-md hover:bg-pickle-700 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            </div>

            <div className="flex-grow">
              {isLoading ? (
                <div className="flex justify-center items-center py-12">
                  <Loader2 className="h-12 w-12 animate-spin text-pickle-500" />
                </div>
              ) : filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-cream-50 rounded-lg">
                  <h3 className="font-display text-xl font-medium text-pickle-800 mb-3">
                    No Products Found
                  </h3>
                  <p className="text-pickle-600 mb-6">
                    We couldn't find any products matching your current filters.
                  </p>
                  <button onClick={clearFilters} className="btn-primary">
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Products;
