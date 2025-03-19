
import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { 
  ChevronLeft, 
  ShoppingCart, 
  Heart, 
  Minus, 
  Plus, 
  Truck, 
  Star, 
  StarHalf, 
  Clock 
} from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ProductCard from "../components/ui/ProductCard";
import CategoryBadge from "../components/ui/CategoryBadge";
import { Product, getProductById, getRelatedProducts } from "../data/products";
import { useCartContext } from "../context/CartContext";
import { toast } from "sonner";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCartContext();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [mainImageLoaded, setMainImageLoaded] = useState(false);
  const [thumbnailsLoaded, setThumbnailsLoaded] = useState<boolean[]>([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [activeTab, setActiveTab] = useState<'description' | 'ingredients' | 'nutritional'>('description');
  
  // Fetch product data
  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    setMainImageLoaded(false);
    
    // Simulate loading delay for smooth transitions
    const loadingTimeout = setTimeout(() => {
      if (id) {
        const foundProduct = getProductById(id);
        if (foundProduct) {
          setProduct(foundProduct);
          setThumbnailsLoaded(new Array(foundProduct.images.length).fill(false));
          setRelatedProducts(getRelatedProducts(foundProduct, 4));
        } else {
          // Product not found
          navigate("/products");
          toast.error("Product not found");
        }
      }
      setLoading(false);
    }, 500);
    
    return () => clearTimeout(loadingTimeout);
  }, [id, navigate]);
  
  // Handle quantity changes
  const increaseQuantity = () => {
    setQuantity(prev => prev + 1);
  };
  
  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };
  
  // Handle add to cart
  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
    }
  };
  
  // Handle favorite toggle
  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite);
    if (!isFavorite) {
      toast.success("Added to favorites");
    } else {
      toast.info("Removed from favorites");
    }
  };
  
  // Handle thumbnail loading
  const handleThumbnailLoad = (index: number) => {
    setThumbnailsLoaded(prev => {
      const newLoaded = [...prev];
      newLoaded[index] = true;
      return newLoaded;
    });
  };
  
  // Render ratings
  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={`full-${i}`} className="fill-yellow-400 text-yellow-400" size={18} />);
    }
    
    if (hasHalfStar) {
      stars.push(<StarHalf key="half" className="fill-yellow-400 text-yellow-400" size={18} />);
    }
    
    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="text-gray-300" size={18} />);
    }
    
    return stars;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="mb-6">
            <nav className="flex items-center text-sm text-pickle-600">
              <Link to="/" className="hover:text-pickle-800 transition-colors">Home</Link>
              <span className="mx-2">/</span>
              <Link to="/products" className="hover:text-pickle-800 transition-colors">Products</Link>
              <span className="mx-2">/</span>
              <span className="text-pickle-800">{loading ? "Loading..." : product?.name}</span>
            </nav>
          </div>
          
          {loading ? (
            // Loading State
            <div className="flex flex-col md:flex-row gap-8">
              <div className="w-full md:w-1/2 animate-pulse">
                <div className="aspect-square bg-cream-200 rounded-lg mb-4"></div>
                <div className="flex gap-2">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-20 h-20 bg-cream-200 rounded-lg"></div>
                  ))}
                </div>
              </div>
              <div className="w-full md:w-1/2 animate-pulse">
                <div className="h-8 bg-cream-200 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-cream-200 rounded w-1/4 mb-8"></div>
                <div className="h-4 bg-cream-200 rounded w-full mb-2"></div>
                <div className="h-4 bg-cream-200 rounded w-full mb-2"></div>
                <div className="h-4 bg-cream-200 rounded w-3/4 mb-8"></div>
                <div className="h-10 bg-cream-200 rounded w-full mb-4"></div>
                <div className="h-12 bg-cream-200 rounded w-full"></div>
              </div>
            </div>
          ) : product ? (
            <>
              {/* Product Details */}
              <div className="flex flex-col md:flex-row gap-8 mb-16 animate-fade-in">
                {/* Product Images */}
                <div className="w-full md:w-1/2">
                  {/* Main Image */}
                  <div className="relative aspect-square mb-4 bg-cream-50 rounded-lg overflow-hidden">
                    {!mainImageLoaded && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 border-4 border-pickle-200 border-t-pickle-500 rounded-full animate-spin-slow"></div>
                      </div>
                    )}
                    <img
                      src={product.images[selectedImageIndex]}
                      alt={product.name}
                      className={`w-full h-full object-cover transition-opacity duration-300 ${
                        mainImageLoaded ? "opacity-100" : "opacity-0"
                      }`}
                      onLoad={() => setMainImageLoaded(true)}
                    />
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <CategoryBadge category={product.category} />
                    </div>
                    
                    {/* Favorite Button */}
                    <button
                      onClick={handleToggleFavorite}
                      className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center transition-colors hover:bg-white"
                      aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                    >
                      <Heart
                        size={20}
                        className={isFavorite ? "fill-red-500 text-red-500" : "text-pickle-600"}
                      />
                    </button>
                  </div>
                  
                  {/* Thumbnails */}
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {product.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImageIndex(index)}
                        className={`w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden transition-all ${
                          selectedImageIndex === index
                            ? "ring-2 ring-pickle-500"
                            : "opacity-70 hover:opacity-100"
                        }`}
                        aria-label={`View image ${index + 1}`}
                      >
                        {!thumbnailsLoaded[index] && (
                          <div className="w-full h-full bg-cream-100 flex items-center justify-center">
                            <div className="w-4 h-4 border-2 border-pickle-200 border-t-pickle-500 rounded-full animate-spin-slow"></div>
                          </div>
                        )}
                        <img
                          src={image}
                          alt={`${product.name} - view ${index + 1}`}
                          className={`w-full h-full object-cover ${
                            thumbnailsLoaded[index] ? "opacity-100" : "opacity-0"
                          }`}
                          onLoad={() => handleThumbnailLoad(index)}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Product Info */}
                <div className="w-full md:w-1/2">
                  {/* Product name and badges */}
                  <div className="mb-4">
                    <h1 className="heading-lg text-pickle-800 mb-2">{product.name}</h1>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        {renderStars(product.reviews.average)}
                        <span className="text-pickle-600 ml-1">
                          ({product.reviews.count} reviews)
                        </span>
                      </div>
                      
                      {product.isNewArrival && (
                        <span className="py-1 px-2 bg-blue-50 text-blue-600 text-xs font-medium rounded-full">
                          New Arrival
                        </span>
                      )}
                      
                      {product.isBestSeller && (
                        <span className="py-1 px-2 bg-yellow-50 text-yellow-600 text-xs font-medium rounded-full">
                          Best Seller
                        </span>
                      )}
                    </div>
                  </div>
                  
                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-semibold text-pickle-800">
                        ${product.price.toFixed(2)}
                      </span>
                      {product.compareAtPrice && (
                        <span className="text-lg text-pickle-400 line-through">
                          ${product.compareAtPrice.toFixed(2)}
                        </span>
                      )}
                      {product.isOnSale && (
                        <span className="py-1 px-2 bg-red-50 text-red-600 text-xs font-medium rounded-full">
                          Sale
                        </span>
                      )}
                    </div>
                  </div>
                  
                  {/* Short description */}
                  <p className="text-pickle-600 mb-8">
                    {product.shortDescription}
                  </p>
                  
                  {/* Quantity selector */}
                  <div className="mb-6">
                    <label className="block text-pickle-800 font-medium mb-2">
                      Quantity
                    </label>
                    <div className="flex items-center">
                      <button
                        onClick={decreaseQuantity}
                        disabled={quantity <= 1}
                        className="w-10 h-10 flex items-center justify-center border border-cream-300 rounded-l-md text-pickle-600 hover:bg-cream-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={16} />
                      </button>
                      <input
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-16 h-10 border-y border-cream-300 text-center text-pickle-800 [-moz-appearance:_textfield] [&::-webkit-outer-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <button
                        onClick={increaseQuantity}
                        className="w-10 h-10 flex items-center justify-center border border-cream-300 rounded-r-md text-pickle-600 hover:bg-cream-50 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                  
                  {/* Add to cart button */}
                  <button
                    onClick={handleAddToCart}
                    className="w-full btn-primary flex items-center justify-center gap-2 mb-4"
                  >
                    <ShoppingCart size={18} />
                    Add to Cart
                  </button>
                  
                  {/* Shipping info */}
                  <div className="bg-cream-50 p-4 rounded-lg mb-8">
                    <div className="flex items-start gap-3 mb-2">
                      <Truck size={18} className="text-pickle-600 mt-0.5" />
                      <div>
                        <p className="text-pickle-800 font-medium">Free shipping</p>
                        <p className="text-sm text-pickle-600">
                          On orders over $50. Otherwise flat rate of $5.99.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock size={18} className="text-pickle-600 mt-0.5" />
                      <div>
                        <p className="text-pickle-800 font-medium">Estimated delivery</p>
                        <p className="text-sm text-pickle-600">
                          3-5 business days after shipping
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Product details tabs */}
                  <div>
                    <div className="flex border-b border-cream-200 mb-4">
                      <button
                        onClick={() => setActiveTab('description')}
                        className={`py-2 px-4 text-sm font-medium transition-colors ${
                          activeTab === 'description'
                            ? 'text-pickle-800 border-b-2 border-pickle-500'
                            : 'text-pickle-600 hover:text-pickle-800'
                        }`}
                      >
                        Description
                      </button>
                      <button
                        onClick={() => setActiveTab('ingredients')}
                        className={`py-2 px-4 text-sm font-medium transition-colors ${
                          activeTab === 'ingredients'
                            ? 'text-pickle-800 border-b-2 border-pickle-500'
                            : 'text-pickle-600 hover:text-pickle-800'
                        }`}
                      >
                        Ingredients
                      </button>
                      <button
                        onClick={() => setActiveTab('nutritional')}
                        className={`py-2 px-4 text-sm font-medium transition-colors ${
                          activeTab === 'nutritional'
                            ? 'text-pickle-800 border-b-2 border-pickle-500'
                            : 'text-pickle-600 hover:text-pickle-800'
                        }`}
                      >
                        Nutritional Info
                      </button>
                    </div>
                    
                    <div className="text-pickle-600">
                      {activeTab === 'description' && (
                        <p>{product.description}</p>
                      )}
                      
                      {activeTab === 'ingredients' && (
                        <ul className="list-disc pl-5 space-y-1">
                          {product.ingredients.map((ingredient, index) => (
                            <li key={index}>{ingredient}</li>
                          ))}
                        </ul>
                      )}
                      
                      {activeTab === 'nutritional' && (
                        <div>
                          <p className="mb-2">Serving Size: {product.nutritionalInfo.servingSize}</p>
                          <div className="space-y-1">
                            <p>Calories: {product.nutritionalInfo.calories}</p>
                            <p>Fat: {product.nutritionalInfo.fat}g</p>
                            <p>Carbs: {product.nutritionalInfo.carbs}g</p>
                            <p>Protein: {product.nutritionalInfo.protein}g</p>
                            <p>Sodium: {product.nutritionalInfo.sodium}mg</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Related Products */}
              <div className="mb-12 animate-fade-in">
                <h2 className="heading-md text-pickle-800 mb-6">You Might Also Like</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {relatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <h2 className="heading-md text-pickle-800 mb-3">Product Not Found</h2>
              <p className="text-pickle-600 mb-6">
                Sorry, we couldn't find the product you're looking for.
              </p>
              <Link to="/products" className="btn-primary inline-flex items-center gap-2">
                <ChevronLeft size={16} />
                Back to Products
              </Link>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ProductDetail;
