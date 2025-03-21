
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { getBestSellers } from "../data/products";
import HeroSection from "@/components/home/HeroSection";
import CategorySection from "@/components/home/CategorySection";
import ProductsSection from "@/components/home/ProductsSection";

const Index = () => {
  const [bestSellers, setBestSellers] = useState(getBestSellers());
  const [isLoading, setIsLoading] = useState(false);
  
  useEffect(() => {
    fetchProducts();
  }, []);
  
  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('pickles')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (error) {
        console.error("Error fetching products:", error);
        return;
      }
      
      if (data && data.length > 0) {
        // Transform Supabase data to match product format
        const transformedProducts = data.map(item => ({
          id: item.id,
          name: item.name,
          description: item.description || "",
          price: item.amount,
          category: "dill", // Default category if not specified
          image: item.image || "/dili.jpg",
          tags: [],
          featured: true,
          inStock: item.quantity > 0
        }));
        
        setBestSellers(transformedProducts);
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
          products={bestSellers}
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
