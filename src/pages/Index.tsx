
import { useState } from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { getBestSellers} from "../data/products";
import HeroSection from "@/components/home/HeroSection";
import CategorySection from "@/components/home/CategorySection";
import ProductsSection from "@/components/home/ProductsSection";

const Index = () => {
  // Increase the number of best sellers to show all available ones
  const [bestSellers] = useState(getBestSellers());

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow pt-20 md:pt-0">
        <HeroSection />
        <CategorySection />
        
        <ProductsSection 
          title="Best Sellers"
          description="Our most loved pickles that keep our customers coming back for more."
          products={bestSellers}
          linkText="View All Products"
          linkUrl="/products"
        />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
