import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section 
      className="relative min-h-[60vh] md:min-h-[80vh] flex items-center justify-center text-center bg-cover bg-center"
      style={{ backgroundImage: "url('/pickle.jpg')" }} 
    >
     
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="container mx-auto px-4 flex flex-col items-center text-center relative z-10 py-20 md:py-0">

        <div 
          className={`max-w-2xl transition-all duration-1000 transform ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
        
          <h1 className="heading-xl text-white mb-4 md:mb-6">
            Handcrafted Pickles for Pickle Enthusiasts
          </h1>
          <p className="text-md md:text-lg text-gray-200 mb-6 md:mb-8 max-w-lg mx-auto">
            Small-batch pickles made with locally sourced ingredients and traditional family recipes.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/products" className="btn-primary">
              Shop Now
            </Link>
            <Link to="/about" className="btn-primary">
              Our Story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
