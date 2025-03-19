
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ProductCard from "../ui/ProductCard";
import { Product } from "@/data/products";

interface ProductsSectionProps {
  title: string;
  description: string;
  products: Product[];
  linkText: string;
  linkUrl: string;
  bgColor?: string;
}

const ProductsSection = ({ 
  title, 
  description, 
  products, 
  linkText, 
  linkUrl,
  bgColor = "bg-white"
}: ProductsSectionProps) => {
  return (
    <section className={`py-12 md:py-20 ${bgColor}`}>
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-12">
          <div>
            <h2 className="heading-lg text-pickle-800 mb-2 md:mb-4">{title}</h2>
            <p className="text-pickle-600 max-w-xl">
              {description}
            </p>
          </div>
          <Link to={linkUrl} className="mt-4 md:mt-0 text-pickle-600 font-medium hover:text-pickle-800 transition-colors flex items-center gap-2">
            {linkText} <ArrowRight size={16} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
