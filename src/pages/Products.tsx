
import { SlidersHorizontal } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ProductsFilters from "../components/products/ProductsFilters";
import ProductsList from "../components/products/ProductsList";
import { useProducts } from "../hooks/useProducts";

const Products = () => {
  const {
    filteredProducts,
    categories,
    category,
    priceRange,
    searchQuery,
    mobileFiltersOpen,
    setMobileFiltersOpen,
    isLoading,
    currentPage,
    totalPages,
    handleCategoryChange,
    handleSearchChange,
    handlePriceChange,
    handlePageChange,
    clearFilters
  } = useProducts();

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

          <div className="flex flex-col lg:flex-row gap-8">
            <ProductsFilters 
              categories={categories}
              category={category}
              searchQuery={searchQuery}
              priceRange={priceRange}
              handleCategoryChange={handleCategoryChange}
              handleSearchChange={handleSearchChange}
              handlePriceChange={handlePriceChange}
              clearFilters={clearFilters}
              mobileFiltersOpen={mobileFiltersOpen}
              setMobileFiltersOpen={setMobileFiltersOpen}
            />

            <div className="flex-grow">
              <ProductsList 
                isLoading={isLoading}
                filteredProducts={filteredProducts}
                clearFilters={clearFilters}
                totalPages={totalPages}
                currentPage={currentPage}
                handlePageChange={handlePageChange}
              />
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Products;
