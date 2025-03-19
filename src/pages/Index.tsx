
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ProductCard from "../components/ui/ProductCard";
import CategoryBadge from "../components/ui/CategoryBadge";
import { getBestSellers, getNewArrivals } from "../data/products";
import { useIsMobile } from "@/hooks/use-mobile";

const Index = () => {
  const [bestSellers, setBestSellers] = useState(getBestSellers(4));
  const [newArrivals, setNewArrivals] = useState(getNewArrivals(4));
  const [isVisible, setIsVisible] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    // Trigger animation after component mounts
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow pt-20 md:pt-0">
        {/* Hero Section - no background image */}
        <section className="relative min-h-[60vh] md:min-h-[80vh] flex items-center bg-gradient-to-br from-cream-100 to-pickle-50">
          <div className="container mx-auto px-4 relative z-10 py-20 md:py-0">
            <div 
              className={`max-w-2xl transition-all duration-1000 transform ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
            >
              <span className="inline-block py-1 px-3 bg-accent text-pickle-800 text-sm font-medium rounded-full mb-4 md:mb-6">
                Artisanal Pickles
              </span>
              <h1 className="heading-xl text-pickle-800 mb-4 md:mb-6">
                Handcrafted Pickles for Pickle Enthusiasts
              </h1>
              <p className="text-md md:text-lg text-pickle-600 mb-6 md:mb-8 max-w-lg">
                Small-batch pickles made with locally sourced ingredients and traditional family recipes.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/products" className="btn-primary">
                  Shop Now
                </Link>
                <Link to="/about" className="btn-outline">
                  Our Story
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-12 md:py-20 bg-cream-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8 md:mb-12">
              <h2 className="heading-lg text-pickle-800 mb-2 md:mb-4">Explore Our Categories</h2>
              <p className="text-pickle-600 max-w-2xl mx-auto">
                Discover the perfect pickle for every occasion, from traditional dill to adventurous specialty flavors.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {["dill", "spicy", "sweet", "specialty"].map((category) => (
                <Link 
                  key={category} 
                  to={`/products?category=${category}`}
                  className="relative overflow-hidden rounded-lg aspect-square group"
                >
                  <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ 
                      backgroundImage: `url('https://images.unsplash.com/photo-${
                        category === "dill" ? "1584736328218-dc4f0eccb976" : 
                        category === "spicy" ? "1607398202937-38aa9d17a94e" :
                        category === "sweet" ? "1595511890736-b2e644bf378d" :
                        "1583224964978-2d1c9826ab4a"
                      }?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')`
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-pickle-900/80 to-transparent transition-opacity duration-300 group-hover:opacity-90"></div>
                  </div>
                  
                  <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-6">
                    <div className="mb-2 md:mb-3">
                      <CategoryBadge category={category as any} />
                    </div>
                    <h3 className="text-xl md:text-2xl font-display text-white mb-1 md:mb-2 group-hover:translate-x-2 transition-transform duration-300">
                      {category.charAt(0).toUpperCase() + category.slice(1)} Pickles
                    </h3>
                    <p className="text-white/80 mb-3 md:mb-4 text-sm md:text-base max-w-xs">
                      {category === "dill" 
                        ? "Traditional pickles with herbs and garlic." 
                        : category === "spicy" 
                        ? "For those who love heat with their tang." 
                        : category === "sweet" 
                        ? "Balanced sweetness with classic pickle crunch." 
                        : "Unique flavors for the adventurous palate."}
                    </p>
                    <span className="text-accent flex items-center gap-1 group-hover:gap-3 transition-all duration-300 text-sm md:text-base">
                      Explore <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        
        {/* Best Sellers Section */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-12">
              <div>
                <h2 className="heading-lg text-pickle-800 mb-2 md:mb-4">Best Sellers</h2>
                <p className="text-pickle-600 max-w-xl">
                  Our most loved pickles that keep our customers coming back for more.
                </p>
              </div>
              <Link to="/products" className="mt-4 md:mt-0 text-pickle-600 font-medium hover:text-pickle-800 transition-colors flex items-center gap-2">
                View All Products <ArrowRight size={16} />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {bestSellers.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
        
        {/* Banner Section */}
        <section className="py-12 md:py-16 bg-pickle-500 relative overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block py-1 px-3 bg-white text-pickle-700 text-sm font-medium rounded-full mb-4 md:mb-6">
                Free Shipping on Orders Over $50
              </span>
              <h2 className="heading-lg text-white mb-4 md:mb-6">
                Join Our Pickle of the Month Club
              </h2>
              <p className="text-white/90 text-md md:text-lg mb-6 md:mb-8">
                Get a curated selection of our finest pickles delivered to your door each month, with exclusive flavors not available in our store.
              </p>
              <Link to="/subscription" className="btn-primary bg-white text-pickle-700 hover:bg-cream-100">
                Subscribe Now
              </Link>
            </div>
          </div>
        </section>
        
        {/* New Arrivals Section */}
        <section className="py-12 md:py-20 bg-cream-50">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-12">
              <div>
                <h2 className="heading-lg text-pickle-800 mb-2 md:mb-4">New Arrivals</h2>
                <p className="text-pickle-600 max-w-xl">
                  The latest additions to our artisanal pickle collection.
                </p>
              </div>
              <Link to="/products?filter=new" className="mt-4 md:mt-0 text-pickle-600 font-medium hover:text-pickle-800 transition-colors flex items-center gap-2">
                View All New Arrivals <ArrowRight size={16} />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {newArrivals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
        
        {/* Features Section */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8 md:mb-16">
              <h2 className="heading-lg text-pickle-800 mb-2 md:mb-4">Why Choose Our Pickles?</h2>
              <p className="text-pickle-600 max-w-2xl mx-auto">
                We're passionate about creating the perfect pickle experience with quality ingredients and traditional methods.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Small Batch Production",
                  description: "Each jar of pickles is made in small batches to ensure quality and consistency.",
                  icon: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                },
                {
                  title: "Local Ingredients",
                  description: "We source our cucumbers and herbs from local farms to support our community.",
                  icon: "https://images.unsplash.com/photo-1598170845058-cbf7da33a197?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                },
                {
                  title: "Traditional Methods",
                  description: "We use time-tested fermentation and pickling techniques passed down through generations.",
                  icon: "https://images.unsplash.com/photo-1607369576921-df33b5b4be1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                }
              ].map((feature, index) => (
                <div key={index} className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden mb-4 md:mb-6">
                    <img
                      src={feature.icon}
                      alt={feature.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-display text-lg md:text-xl font-medium text-pickle-800 mb-2 md:mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-pickle-600 text-sm md:text-base">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-12 md:py-16 bg-pickle-900 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
                <div>
                  <h2 className="heading-md mb-2 md:mb-3 text-center md:text-left">Ready to Experience Artisanal Pickles?</h2>
                  <p className="text-white/80 max-w-lg text-center md:text-left">
                    Start your pickle journey today with our curated selection of handcrafted flavors.
                  </p>
                </div>
                <Link to="/products" className="btn-primary bg-white text-pickle-900 hover:bg-cream-100 whitespace-nowrap w-full md:w-auto text-center">
                  Shop Now
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
