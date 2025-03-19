
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import CategoryBadge from "../ui/CategoryBadge";

const CategorySection = () => {
  return (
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
  );
};

export default CategorySection;
