import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Search, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { getTotalItems } = useCart();
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
    }
  };

  return (
    <header className="bg-white border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">LV</span>
            </div>
            <span className="hidden sm:inline font-bold text-xl text-primary">
              LuxeVault
            </span>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex gap-8">
            <Link
              to="/"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              to="/products"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Shop
            </Link>
            <a
              href="#"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              About
            </a>
            <a
              href="#"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Contact
            </a>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            <form onSubmit={handleSearch} className="hidden md:flex items-center relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-4 pr-10 py-2 bg-gray-100 rounded-lg focus:outline-none focus:bg-white focus:border border-border text-sm w-48"
              />
              <button
                type="submit"
                className="absolute right-3 p-1 hover:text-primary text-muted-foreground"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>
            <Link to="/cart" className="p-2 hover:bg-muted rounded-lg transition-colors relative">
              <ShoppingCart className="w-5 h-5 text-foreground" />
              {getTotalItems() > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-accent text-primary text-xs rounded-full flex items-center justify-center font-bold">
                  {getTotalItems()}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <Link
                to="/profile"
                className="p-2 hover:bg-muted rounded-lg transition-colors flex items-center gap-2"
              >
                <User className="w-5 h-5 text-foreground" />
                <span className="hidden sm:inline text-sm font-medium text-foreground">
                  {user?.name}
                </span>
              </Link>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/login">
                  <Button variant="outline" size="sm">
                    Sign In
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button size="sm" className="bg-accent hover:bg-opacity-90 text-primary">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-border">
            <form onSubmit={handleSearch} className="px-4 py-3 border-b border-border">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-4 pr-10 py-2 bg-gray-100 rounded-lg focus:outline-none focus:bg-white border border-border text-sm"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                >
                  <Search className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
            </form>
            <Link
              to="/"
              className="block py-2 px-4 text-foreground hover:bg-muted rounded transition-colors"
            >
              Home
            </Link>
            <Link
              to="/products"
              className="block py-2 px-4 text-foreground hover:bg-muted rounded transition-colors"
            >
              Shop
            </Link>
            <a
              href="#"
              className="block py-2 px-4 text-foreground hover:bg-muted rounded transition-colors"
            >
              About
            </a>
            <a
              href="#"
              className="block py-2 px-4 text-foreground hover:bg-muted rounded transition-colors"
            >
              Contact
            </a>
            {!isAuthenticated && (
              <>
                <Link
                  to="/login"
                  className="block py-2 px-4 text-foreground hover:bg-muted rounded transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="block py-2 px-4 text-foreground hover:bg-muted rounded transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
