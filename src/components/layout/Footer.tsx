
import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-cream-100 pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        
          <div className="space-y-4">
            <Link to="/" className="block">
              <h2 className="text-2xl font-display font-semibold text-pickle-700">
                Pickle<span className="text-accent">Jar</span>
              </h2>
            </Link>
            <p className="text-pickle-600 max-w-xs">
              Handcrafted pickles made with the finest ingredients and traditional recipes passed down through generations.
            </p>
            <div className="flex space-x-4 pt-2">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-pickle-500 transition-all hover:bg-pickle-500 hover:text-white"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-pickle-500 transition-all hover:bg-pickle-500 hover:text-white"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-pickle-500 transition-all hover:bg-pickle-500 hover:text-white"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div>
            <h3 className="font-display text-lg font-medium mb-4 text-pickle-700">Shop</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/products" className="text-pickle-600 hover:text-pickle-800 transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/products?category=dill" className="text-pickle-600 hover:text-pickle-800 transition-colors">
                  Dill Pickles
                </Link>
              </li>
              <li>
                <Link to="/products?category=spicy" className="text-pickle-600 hover:text-pickle-800 transition-colors">
                  Spicy Pickles
                </Link>
              </li>
              <li>
                <Link to="/products?category=sweet" className="text-pickle-600 hover:text-pickle-800 transition-colors">
                  Sweet Pickles
                </Link>
              </li>
            </ul>
          </div>

          {/* About Column */}
          <div>
            <h3 className="font-display text-lg font-medium mb-4 text-pickle-700">About</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="text-pickle-600 hover:text-pickle-800 transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="text-pickle-600 hover:text-pickle-800 transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-display text-lg font-medium mb-4 text-pickle-700">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <Mail size={18} className="text-pickle-500 mt-1 flex-shrink-0" />
                <a href="mailto:shanmugapickles@gmail.com" className="text-pickle-600 hover:text-pickle-800 transition-colors">
                shanmugapickles@gmail.com
                </a>
              </li>
              <li>
                <Link to="/contact" className="text-pickle-600 hover:text-pickle-800 transition-colors">
                  Contact Form
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="text-pickle-600 hover:text-pickle-800 transition-colors">
                  Shipping & Returns
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-pickle-600 hover:text-pickle-800 transition-colors">
                  Privacy Policy
                </Link>
              </li><li>
                <Link to="/terms" className="text-pickle-600 hover:text-pickle-800 transition-colors">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

     
    

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-cream-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-pickle-600 text-sm">
            © {currentYear} PickleJar. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6 text-sm">
            <Link to="/privacy" className="text-pickle-600 hover:text-pickle-800 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-pickle-600 hover:text-pickle-800 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
