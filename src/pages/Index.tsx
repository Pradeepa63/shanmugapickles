
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { Product } from "../data/products";
import HeroSection from "@/components/home/HeroSection";
import CategorySection from "@/components/home/CategorySection";
import ProductsSection from "@/components/home/ProductsSection";

const Index = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  useEffect(() => {
    fetchProducts();
  }, []);
  
  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('pickles')
        .select('*, categories(*)')
        .order('created_at', { ascending: false })
        .limit(4); // Limit to exactly 4 products
        
      if (error) {
        console.error("Error fetching products:", error);
        return;
      }
      
      if (data && data.length > 0) {
        // Transform Supabase data to match the complete Product type
        const transformedProducts: Product[] = data.map(item => ({
          id: item.id,
          name: item.name,
          price: item.amount,
          compareAtPrice: undefined,
          image: item.image || "/dili.jpg",
          images: [item.image || "/dili.jpg"],
          category: item.categories?.name || "dill", // Use category name from joined table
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
        
        setFeaturedProducts(transformedProducts);
      }
    } catch (err) {
      console.error("Failed to fetch products:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow pt-20 md:pt-0">
        <HeroSection />
        <CategorySection />
        
        <ProductsSection 
          title="Top Pickles"
          description="Our most loved pickles that keep our customers coming back for more."
          products={featuredProducts}
          linkText="View All Products"
          linkUrl="/products"
          isLoading={isLoading}
        />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
