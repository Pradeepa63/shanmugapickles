
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Product } from "../data/products";

export const useProducts = (productsPerPage: number = 12) => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  
  // Get initial values from URL params
  const initialCategory = queryParams.get("category") || "";
  const initialSearch = queryParams.get("search") || "";
  const initialPriceRange = [
    parseInt(queryParams.get("minPrice") || "0"),
    parseInt(queryParams.get("maxPrice") || "5000")
  ];
  const initialPage = parseInt(queryParams.get("page") || "1");

  // State management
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
  const [currentPage, setCurrentPage] = useState<number>(initialPage);
  const [totalPages, setTotalPages] = useState<number>(1);
  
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

      // Calculate total pages
      setTotalPages(Math.max(1, Math.ceil(result.length / productsPerPage)));
      
      // Adjust current page if it exceeds the new total pages
      if (currentPage > Math.ceil(result.length / productsPerPage)) {
        setCurrentPage(1);
      }
      
      // Apply pagination
      const paginatedResults = result.slice(
        (currentPage - 1) * productsPerPage,
        currentPage * productsPerPage
      );

      setFilteredProducts(paginatedResults);
      setIsLoading(false);

      const params = new URLSearchParams();
      if (category) params.set("category", category);
      if (searchQuery) params.set("search", searchQuery);
      if (priceRange[0] > 0) params.set("minPrice", priceRange[0].toString());
      if (priceRange[1] < 5000) params.set("maxPrice", priceRange[1].toString());
      if (currentPage > 1) params.set("page", currentPage.toString());

      navigate({ search: params.toString() }, { replace: true });
    }, 300);

    return () => clearTimeout(loadingTimeout);
  }, [category, priceRange, searchQuery, allProducts, navigate, currentPage, productsPerPage]);

  const handleCategoryChange = (value: string) => {
    setCategory(value);
    setCurrentPage(1); // Reset to first page when filter changes
    setMobileFiltersOpen(false);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
    setCurrentPage(1); // Reset to first page when filter changes
  };

  const handlePriceChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    const numValue = parseInt(value);
    
    if (name === "minPrice") {
      setPriceRange([numValue, priceRange[1]]);
    } else if (name === "maxPrice") {
      setPriceRange([priceRange[0], numValue]);
    }
    setCurrentPage(1); // Reset to first page when filter changes
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearFilters = () => {
    setCategory("");
    setPriceRange([0, 5000]);
    setSearchQuery("");
    setCurrentPage(1);
    setMobileFiltersOpen(false);
  };

  return {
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
  };
};
