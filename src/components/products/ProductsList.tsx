
import React from "react";
import { Loader2 } from "lucide-react";
import ProductCard from "../ui/ProductCard";
import { Product } from "../../data/products";
import ProductsPagination from "./ProductsPagination";

interface ProductsListProps {
  isLoading: boolean;
  filteredProducts: Product[];
  clearFilters: () => void;
  totalPages: number;
  currentPage: number;
  handlePageChange: (page: number) => void;
}

const ProductsList: React.FC<ProductsListProps> = ({
  isLoading,
  filteredProducts,
  clearFilters,
  totalPages,
  currentPage,
  handlePageChange,
}) => {
  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <Loader2 className="h-12 w-12 animate-spin text-pickle-500" />
      </div>
    );
  }

  if (filteredProducts.length === 0) {
    return (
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
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      <ProductsPagination 
        totalPages={totalPages}
        currentPage={currentPage}
        handlePageChange={handlePageChange}
      />
    </>
  );
};

export default ProductsList;
