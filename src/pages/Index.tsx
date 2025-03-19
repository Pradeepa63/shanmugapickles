
import { useState } from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { getBestSellers, getNewArrivals } from "../data/products";
import HeroSection from "@/components/home/HeroSection";
import CategorySection from "@/components/home/CategorySection";
import ProductsSection from "@/components/home/ProductsSection";
import PromoBanner from "@/components/home/PromoBanner";
import FeaturesSection from "@/components/home/FeaturesSection";
import CtaSection from "@/components/home/CtaSection";

const Index = () => {
  const [bestSellers] = useState(getBestSellers(4));
  const [newArrivals] = useState(getNewArrivals(4));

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
        
        <PromoBanner />
        
        <ProductsSection 
          title="New Arrivals"
          description="The latest additions to our artisanal pickle collection."
          products={newArrivals}
          linkText="View All New Arrivals"
          linkUrl="/products?filter=new"
          bgColor="bg-cream-50"
        />
        
        <FeaturesSection />
        <CtaSection />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
