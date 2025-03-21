
import { Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import ProductCard from "../ui/ProductCard";
import { Product } from "@/data/products";

type ProductsSectionProps = {
  title: string;
  description: string;
  products: Product[];
  linkText: string;
  linkUrl: string;
  isLoading?: boolean;
};

const ProductsSection = ({ 
  title, 
  description, 
  products, 
  linkText, 
  linkUrl,
  isLoading = false
}: ProductsSectionProps) => {
  return (
    <section className="py-16 bg-gradient-to-b from-white to-cream-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="heading-lg text-pickle-800 mb-3">{title}</h2>
          <p className="text-pickle-600 max-w-2xl mx-auto">{description}</p>
        </div>
        
        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-12 w-12 animate-spin text-pickle-500" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
        
        <div className="text-center mt-12">
          <Link to={linkUrl} className="btn-secondary">
            {linkText}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
