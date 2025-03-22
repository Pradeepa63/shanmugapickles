
import React from "react";
import { X } from "lucide-react";

interface ProductsFiltersProps {
  categories: { id: string; name: string }[];
  category: string;
  searchQuery: string;
  priceRange: number[];
  handleCategoryChange: (value: string) => void;
  handleSearchChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handlePriceChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  clearFilters: () => void;
  mobileFiltersOpen: boolean;
  setMobileFiltersOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const ProductsFilters: React.FC<ProductsFiltersProps> = ({
  categories,
  category,
  searchQuery,
  priceRange,
  handleCategoryChange,
  handleSearchChange,
  handlePriceChange,
  clearFilters,
  mobileFiltersOpen,
  setMobileFiltersOpen,
}) => {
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

      <div className="pt-6 border-t border-cream-200">
        <button
          onClick={clearFilters}
          className="w-full py-2 text-center text-white bg-pickle-600 rounded-md hover:bg-pickle-700 transition-colors"
        >
          Clear All Filters
        </button>
      </div>
    </div>
  );

  return (
    <>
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
          </div>
        </div>
      )}

      <div className="hidden lg:block w-64 flex-shrink-0">
        {renderFilters()}
      </div>
    </>
  );
};

export default ProductsFilters;
