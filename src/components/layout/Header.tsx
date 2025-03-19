
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useUser } from "@/context/UserContext";
import { useIsMobile } from "@/hooks/use-mobile";
import { 
  ShoppingCart, 
  Menu, 
  X, 
  Search, 
  User,
  LogOut,
  ShieldCheck
} from "lucide-react";
import { useCartContext } from "../../context/CartContext";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();
  const { cart } = useCartContext();
  const { user, profile, isAdmin, signOut } = useUser();
  const isMobile = useIsMobile();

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

  // Admin links only shown to admins
  const adminLinks = [
    { to: "/admin", label: "Admin Dashboard" },
  ];

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "py-3 bg-white/80 backdrop-blur-sm shadow-sm"
          : "py-4 md:py-6 bg-white md:bg-white/90"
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
          <nav className="hidden md:flex items-center space-x-6">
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
            {isAdmin && adminLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-all duration-200 flex items-center ${
                  location.pathname === link.to
                    ? "text-accent border-b-2 border-accent"
                    : "text-accent hover:text-pickle-700 hover:border-b-2 hover:border-accent"
                }`}
              >
                <ShieldCheck size={16} className="mr-1" />
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-pickle-600 hover:text-pickle-800 transition-colors p-2 rounded-full hover:bg-pickle-50"
              aria-label="Search"
            >
              <Search size={20} />
            </button>
            <Link
              to="/cart"
              className="text-pickle-600 hover:text-pickle-800 transition-colors relative p-2 rounded-full hover:bg-pickle-50"
              aria-label="Shopping cart"
            >
              <ShoppingCart size={20} />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-accent text-pickle-900 text-xs flex items-center justify-center font-bold animate-scale">
                  {cartItemsCount}
                </span>
              )}
            </Link>
            
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center space-x-2 text-pickle-600 hover:text-pickle-800 transition-colors">
                    <Avatar className="h-8 w-8 border border-pickle-200">
                      <AvatarImage src={profile?.avatar_url || ""} />
                      <AvatarFallback className="bg-pickle-100 text-pickle-700">
                        {profile?.username?.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col">
                      <span>{profile?.username}</span>
                      <span className="text-xs text-muted-foreground">{user.email}</span>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/profile" className="cursor-pointer">
                      <User className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </Link>
                  </DropdownMenuItem>
                  {isAdmin && (
                    <DropdownMenuItem asChild>
                      <Link to="/admin" className="cursor-pointer">
                        <ShieldCheck className="mr-2 h-4 w-4" />
                        <span>Admin Dashboard</span>
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                to="/auth"
                className="text-pickle-600 hover:text-pickle-800 font-medium transition-colors"
              >
                Sign In
              </Link>
            )}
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

        {/* Mobile Menu - Modified to remove sliding animation */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 bg-white flex flex-col pt-20 pb-6 px-6">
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
              {isAdmin && adminLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-lg font-medium text-accent flex items-center"
                >
                  <ShieldCheck size={18} className="mr-2" />
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto space-y-4">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="flex items-center space-x-2 text-pickle-600 py-2"
              >
                <Search size={20} />
                <span>Search</span>
              </button>
              
              {user ? (
                <div className="border-t border-pickle-100 pt-4">
                  <div className="flex items-center space-x-3 mb-4">
                    <Avatar className="h-10 w-10 border border-pickle-200">
                      <AvatarImage src={profile?.avatar_url || ""} />
                      <AvatarFallback className="bg-pickle-100 text-pickle-700">
                        {profile?.username?.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{profile?.username}</div>
                      <div className="text-sm text-pickle-500">{user.email}</div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Link
                      to="/profile"
                      className="flex items-center text-pickle-600 py-2"
                    >
                      <User size={20} className="mr-2" />
                      <span>Profile</span>
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="flex items-center text-pickle-600 py-2"
                    >
                      <LogOut size={20} className="mr-2" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              ) : (
                <Link
                  to="/auth"
                  className="btn-primary w-full justify-center"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
