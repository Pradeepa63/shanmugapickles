
import { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Heart } from "lucide-react";
import { Product } from "../../data/products";
import { useCartContext } from "../../context/CartContext";
import CategoryBadge from "./CategoryBadge";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { addToCart } = useCartContext();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="group block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="rounded-lg overflow-hidden bg-white shadow-sm transition-all duration-300 transform group-hover:shadow-md group-hover:translate-y-[-4px]">
        <div className="relative aspect-[3/4] overflow-hidden">
          {!imageLoaded && (
            <div className="absolute inset-0 bg-cream-100 flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-pickle-300 border-t-pickle-600 rounded-full animate-spin-slow"></div>
            </div>
          )}
          <img
            src={product.image}
            alt={product.name}
            className={`w-full h-full object-cover transition-all duration-500 ${
              isHovered ? "scale-105" : "scale-100"
            } ${imageLoaded ? "opacity-100" : "opacity-0"}`}
            onLoad={() => setImageLoaded(true)}
          />
          
          {/* Category Badge */}
          <div className="absolute top-3 left-3 z-10">
            <CategoryBadge category={product.category} />
          </div>
          
          {/* Action Buttons */}
          <div
            className={`absolute right-3 top-3 flex flex-col gap-2 transition-all duration-300 transform ${
              isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2"
            }`}
          >
            <button
              onClick={handleToggleFavorite}
              className="w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center transition-colors hover:bg-cream-100"
              aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            >
              <Heart
                size={18}
                className={isFavorite ? "fill-red-500 text-red-500" : "text-pickle-600"}
              />
            </button>
          </div>
        </div>
        
        <div className="p-4">
          <h3 className="font-medium text-lg text-pickle-800 mb-1 group-hover:text-pickle-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-pickle-500 text-sm mb-3 line-clamp-2">
            {product.shortDescription}
          </p>
          
          <div className="flex items-center justify-between">
            <div>
              <span className="font-semibold text-pickle-800">${product.price.toFixed(2)}</span>
              {product.compareAtPrice && (
                <span className="text-sm text-pickle-400 line-through ml-2">
                  ${product.compareAtPrice.toFixed(2)}
                </span>
              )}
            </div>
            
            <button
              onClick={handleAddToCart}
              className="w-10 h-10 rounded-full bg-pickle-500 text-white flex items-center justify-center transition-all hover:bg-pickle-600 active:scale-95"
              aria-label="Add to cart"
            >
              <ShoppingCart size={18} />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
