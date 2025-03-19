
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, Menu, X, Search } from "lucide-react";
import { useCartContext } from "../../context/CartContext";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();
  const { cart } = useCartContext();

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/products", label: "Shop" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "py-3 bg-white/80 backdrop-blur-sm shadow-sm"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-display font-semibold text-pickle-700 transition-transform hover:scale-105"
          >
            Pickle<span className="text-accent">Jar</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.to
                    ? "text-pickle-700 border-b-2 border-pickle-500"
                    : "text-pickle-600 hover:text-pickle-700 hover:border-b-2 hover:border-pickle-300"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-pickle-600 hover:text-pickle-800 transition-colors"
              aria-label="Search"
            >
              <Search size={20} />
            </button>
            <Link
              to="/cart"
              className="text-pickle-600 hover:text-pickle-800 transition-colors relative"
              aria-label="Shopping cart"
            >
              <ShoppingCart size={20} />
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-accent text-pickle-900 text-xs flex items-center justify-center font-bold animate-scale">
                  {cartItemsCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-4 md:hidden">
            <Link
              to="/cart"
              className="text-pickle-600 hover:text-pickle-800 transition-colors relative"
              aria-label="Shopping cart"
            >
              <ShoppingCart size={20} />
              {cartItemsCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-accent text-pickle-900 text-xs flex items-center justify-center font-bold animate-scale">
                  {cartItemsCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-pickle-600 hover:text-pickle-800 transition-colors"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div className="absolute inset-x-0 top-full mt-2 mx-4 animate-fade-in">
            <div className="glass rounded-lg p-2 shadow-lg">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for pickles..."
                className="w-full px-4 py-2 rounded-md border-none bg-transparent focus:outline-none"
                autoFocus
              />
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        <div
          className={`fixed inset-0 z-50 bg-white flex flex-col pt-20 pb-6 px-6 transform transition-transform duration-300 ease-in-out ${
            mobileMenuOpen ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <nav className="flex flex-col space-y-6 mt-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-lg font-medium ${
                  location.pathname === link.to
                    ? "text-pickle-700"
                    : "text-pickle-600"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="flex items-center space-x-2 text-pickle-600 py-2"
            >
              <Search size={20} />
              <span>Search</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
