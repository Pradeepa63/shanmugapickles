
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { SlidersHorizontal, X, ChevronDown, CheckIcon } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ProductCard from "../components/ui/ProductCard";
import CategoryBadge from "../components/ui/CategoryBadge";
import { Product, products } from "../data/products";

const Products = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  
  // Get filters from URL
  const initialCategory = queryParams.get("category") || "";
  const initialSort = queryParams.get("sort") || "featured";
  const initialSearch = queryParams.get("search") || "";
  const initialPriceRange = [
    parseInt(queryParams.get("minPrice") || "0"),
    parseInt(queryParams.get("maxPrice") || "100")
  ];
  
  // State
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [category, setCategory] = useState<string>(initialCategory);
  const [sortOption, setSortOption] = useState<string>(initialSort);
  const [priceRange, setPriceRange] = useState<number[]>(initialPriceRange);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  
  const categories = [
    { id: "", name: "All Categories" },
    { id: "dill", name: "Dill" },
    { id: "spicy", name: "Spicy" },
    { id: "sweet", name: "Sweet" },
    { id: "specialty", name: "Specialty" }
  ];
  
  const sortOptions = [
    { id: "featured", name: "Featured" },
    { id: "price-asc", name: "Price: Low to High" },
    { id: "price-desc", name: "Price: High to Low" },
    { id: "name-asc", name: "Name: A to Z" },
    { id: "name-desc", name: "Name: Z to A" }
  ];

  // Apply filters and update URL
  useEffect(() => {
    setIsLoading(true);
    
    // Simulate loading delay for smooth transitions
    const loadingTimeout = setTimeout(() => {
      // Filter products
      let result = [...products];
      
      // Apply category filter
      if (category) {
        result = result.filter(product => product.category === category);
      }
      
      // Apply search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        result = result.filter(
          product => 
            product.name.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query) ||
            product.tags.some(tag => tag.toLowerCase().includes(query))
        );
      }
      
      // Apply price filter
      result = result.filter(
        product => product.price >= priceRange[0] && product.price <= priceRange[1]
      );
      
      // Apply sorting
      switch (sortOption) {
        case "price-asc":
          result.sort((a, b) => a.price - b.price);
          break;
        case "price-desc":
          result.sort((a, b) => b.price - a.price);
          break;
        case "name-asc":
          result.sort((a, b) => a.name.localeCompare(b.name));
          break;
        case "name-desc":
          result.sort((a, b) => b.name.localeCompare(a.name));
          break;
        default:
          // Featured sorting - best sellers first, then new arrivals
          result.sort((a, b) => {
            if (a.isBestSeller && !b.isBestSeller) return -1;
            if (!a.isBestSeller && b.isBestSeller) return 1;
            if (a.isNewArrival && !b.isNewArrival) return -1;
            if (!a.isNewArrival && b.isNewArrival) return 1;
            return 0;
          });
      }
      
      setFilteredProducts(result);
      setIsLoading(false);
      
      // Update URL with filters
      const params = new URLSearchParams();
      if (category) params.set("category", category);
      if (sortOption !== "featured") params.set("sort", sortOption);
      if (searchQuery) params.set("search", searchQuery);
      if (priceRange[0] > 0) params.set("minPrice", priceRange[0].toString());
      if (priceRange[1] < 100) params.set("maxPrice", priceRange[1].toString());
      
      // Replace state to avoid browser history pollution
      navigate({ search: params.toString() }, { replace: true });
    }, 300);
    
    return () => clearTimeout(loadingTimeout);
  }, [category, sortOption, priceRange, searchQuery, navigate]);

  // Handle filter changes
  const handleCategoryChange = (value: string) => {
    setCategory(value);
    setMobileFiltersOpen(false);
  };
  
  const handleSortChange = (value: string) => {
    setSortOption(value);
  };
  
  const handlePriceChange = (event: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const newPriceRange = [...priceRange];
    newPriceRange[index] = parseInt(event.target.value);
    setPriceRange(newPriceRange);
  };
  
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };
  
  const clearFilters = () => {
    setCategory("");
    setSortOption("featured");
    setPriceRange([0, 100]);
    setSearchQuery("");
    setMobileFiltersOpen(false);
  };

  // Filter panels
  const renderFilters = () => (
    <div className="space-y-6">
      {/* Search */}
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
      
      {/* Categories */}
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
      
      {/* Price Range */}
      <div>
        <h3 className="font-medium text-pickle-800 mb-3">Price Range</h3>
        <div className="space-y-4">
          <div className="flex justify-between">
            <span className="text-pickle-600">${priceRange[0]}</span>
            <span className="text-pickle-600">${priceRange[1]}</span>
          </div>
          <div className="relative">
            <input
              type="range"
              min={0}
              max={100}
              value={priceRange[0]}
              onChange={(e) => handlePriceChange(e, 0)}
              className="w-full h-2 bg-cream-200 rounded-lg appearance-none cursor-pointer"
            />
            <input
              type="range"
              min={0}
              max={100}
              value={priceRange[1]}
              onChange={(e) => handlePriceChange(e, 1)}
              className="w-full h-2 bg-cream-200 rounded-lg appearance-none cursor-pointer absolute top-0"
            />
          </div>
          <div className="flex gap-2">
            <div>
              <label className="text-xs text-pickle-600 block mb-1">Min ($)</label>
              <input
                type="number"
                min={0}
                max={priceRange[1]}
                value={priceRange[0]}
                onChange={(e) => handlePriceChange(e, 0)}
                className="w-full px-2 py-1 border border-cream-300 rounded-md text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-pickle-600 block mb-1">Max ($)</label>
              <input
                type="number"
                min={priceRange[0]}
                max={100}
                value={priceRange[1]}
                onChange={(e) => handlePriceChange(e, 1)}
                className="w-full px-2 py-1 border border-cream-300 rounded-md text-sm"
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Clear Filters */}
      <button
        onClick={clearFilters}
        className="text-pickle-600 text-sm hover:text-pickle-800 transition-colors"
      >
        Clear All Filters
      </button>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="heading-lg text-pickle-800 mb-2">Shop Our Pickles</h1>
            <p className="text-pickle-600 max-w-2xl">
              Browse our selection of handcrafted pickles, made with love using traditional methods and premium ingredients.
            </p>
          </div>
          
          {/* Mobile Filters Button */}
          <div className="lg:hidden mb-6">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="w-full flex items-center justify-center gap-2 py-3 border border-cream-300 rounded-lg text-pickle-600 font-medium"
            >
              <SlidersHorizontal size={18} />
              Filters & Sorting
            </button>
          </div>
          
          {/* Main Content */}
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters - Desktop */}
            <div className="hidden lg:block w-64 flex-shrink-0">
              {renderFilters()}
            </div>
            
            {/* Product Grid */}
            <div className="flex-grow">
              {/* Sort - Desktop */}
              <div className="hidden lg:flex justify-between items-center mb-6">
                <p className="text-pickle-600">
                  Showing <span className="font-medium text-pickle-800">{filteredProducts.length}</span> {filteredProducts.length === 1 ? 'product' : 'products'}
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-pickle-600">Sort by:</span>
                  <select
                    value={sortOption}
                    onChange={(e) => handleSortChange(e.target.value)}
                    className="px-3 py-2 border border-cream-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-pickle-500"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              {/* Active Filters */}
              {(category || searchQuery || priceRange[0] > 0 || priceRange[1] < 100) && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {category && (
                    <div className="flex items-center gap-1 py-1 px-3 bg-cream-100 rounded-full text-pickle-700 text-sm">
                      <span>Category: {categories.find(c => c.id === category)?.name}</span>
                      <button onClick={() => setCategory("")} aria-label="Remove filter">
                        <X size={14} />
                      </button>
                    </div>
                  )}
                  
                  {searchQuery && (
                    <div className="flex items-center gap-1 py-1 px-3 bg-cream-100 rounded-full text-pickle-700 text-sm">
                      <span>Search: {searchQuery}</span>
                      <button onClick={() => setSearchQuery("")} aria-label="Remove filter">
                        <X size={14} />
                      </button>
                    </div>
                  )}
                  
                  {(priceRange[0] > 0 || priceRange[1] < 100) && (
                    <div className="flex items-center gap-1 py-1 px-3 bg-cream-100 rounded-full text-pickle-700 text-sm">
                      <span>Price: ${priceRange[0]} - ${priceRange[1]}</span>
                      <button onClick={() => setPriceRange([0, 100])} aria-label="Remove filter">
                        <X size={14} />
                      </button>
                    </div>
                  )}
                  
                  <button
                    onClick={clearFilters}
                    className="flex items-center gap-1 py-1 px-3 bg-white border border-cream-300 rounded-full text-pickle-600 text-sm hover:bg-cream-50 transition-colors"
                  >
                    Clear All
                  </button>
                </div>
              )}
              
              {/* Products Grid */}
              {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[...Array(6)].map((_, index) => (
                    <div key={index} className="animate-pulse">
                      <div className="bg-cream-200 rounded-lg aspect-[3/4] mb-4"></div>
                      <div className="h-4 bg-cream-200 rounded w-3/4 mb-2"></div>
                      <div className="h-4 bg-cream-200 rounded w-1/2"></div>
                    </div>
                  ))}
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
                  <button
                    onClick={clearFilters}
                    className="btn-primary"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      
      {/* Mobile Filters Drawer */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity duration-300 ${
          mobileFiltersOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileFiltersOpen(false)}
      >
        <div
          className={`absolute right-0 top-0 bottom-0 w-80 max-w-full bg-white p-6 overflow-y-auto transition-transform duration-300 ${
            mobileFiltersOpen ? "translate-x-0" : "translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-display text-xl font-medium text-pickle-800">
              Filters & Sorting
            </h2>
            <button
              onClick={() => setMobileFiltersOpen(false)}
              className="text-pickle-600 hover:text-pickle-800 transition-colors"
              aria-label="Close filters"
            >
              <X size={24} />
            </button>
          </div>
          
          <div className="mb-6">
            <h3 className="font-medium text-pickle-800 mb-3">Sort By</h3>
            <select
              value={sortOption}
              onChange={(e) => handleSortChange(e.target.value)}
              className="w-full px-3 py-2 border border-cream-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-pickle-500"
            >
              {sortOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.name}
                </option>
              ))}
            </select>
          </div>
          
          <div className="border-t border-cream-200 my-6 pt-6">
            {renderFilters()}
          </div>
          
          <button
            onClick={() => setMobileFiltersOpen(false)}
            className="w-full btn-primary mt-6"
          >
            Apply Filters
          </button>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Products;
