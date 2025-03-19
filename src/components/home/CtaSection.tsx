
import { Link } from "react-router-dom";

const CtaSection = () => {
  return (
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
  );
};

export default CtaSection;
