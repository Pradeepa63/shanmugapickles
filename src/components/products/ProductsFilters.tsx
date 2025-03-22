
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
  searchQuery,
  handleSearchChange,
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
