
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animation after component mounts
    setIsVisible(true);
  }, []);

  return (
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
  );
};

export default HeroSection;
