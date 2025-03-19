
import { Link } from "react-router-dom";

const PromoBanner = () => {
  return (
    <section className="py-12 md:py-16 bg-pickle-500 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block py-1 px-3 bg-white text-pickle-700 text-sm font-medium rounded-full mb-4 md:mb-6">
            Free Shipping on Orders Over ₹50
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
  );
};

export default PromoBanner;
