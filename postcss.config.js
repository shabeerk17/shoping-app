import { useState } from "react";
import { Link } from "react-router-dom";
import { Star, ChevronDown } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

const ALL_PRODUCTS = [
  {
    id: 1,
    name: "Premium Leather Wallet",
    price: "$89.99",
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop",
    rating: 4.8,
    reviews: 124,
  },
  {
    id: 2,
    name: "Luxury Watch",
    price: "$299.99",
    category: "Watches",
    image:
      "https://images.unsplash.com/photo-1579809322190-487f1e7270d9?w=400&h=400&fit=crop",
    rating: 4.9,
    reviews: 89,
  },
  {
    id: 3,
    name: "Designer Sunglasses",
    price: "$199.99",
    category: "Eyewear",
    image:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
    rating: 4.7,
    reviews: 156,
  },
  {
    id: 4,
    name: "Premium Backpack",
    price: "$149.99",
    category: "Bags",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
    rating: 4.8,
    reviews: 203,
  },
  {
    id: 5,
    name: "Silk Scarf",
    price: "$79.99",
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1614707267537-b85faf00021b?w=400&h=400&fit=crop",
    rating: 4.6,
    reviews: 67,
  },
  {
    id: 6,
    name: "Designer Belt",
    price: "$129.99",
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1590195633066-261b964b1cdf?w=400&h=400&fit=crop",
    rating: 4.7,
    reviews: 92,
  },
  {
    id: 7,
    name: "Luxury Perfume",
    price: "$159.99",
    category: "Beauty",
    image:
      "https://images.unsplash.com/photo-1585286891906-6d6d48ff0f3d?w=400&h=400&fit=crop",
    rating: 4.9,
    reviews: 178,
  },
  {
    id: 8,
    name: "Premium Shoes",
    price: "$249.99",
    category: "Footwear",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    rating: 4.8,
    reviews: 134,
  },
];

const CATEGORIES = ["All", "Accessories", "Watches", "Eyewear", "Bags", "Beauty", "Footwear"];
const PRICE_RANGES = [
  { label: "All Prices", min: 0, max: 999 },
  { label: "Under $100", min: 0, max: 100 },
  { label: "$100 - $200", min: 100, max: 200 },
  { label: "$200+", min: 200, max: 999 },
];

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPrice, setSelectedPrice] = useState(PRICE_RANGES[0]);
  const [sortBy, setSortBy] = useState("featured");

  const filteredProducts = ALL_PRODUCTS.filter((product) => {
    const matchCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const price = parseInt(product.price.replace("$", ""));
    const matchPrice = price >= selectedPrice.min && price <= selectedPrice.max;
    return matchCategory && matchPrice;
  }).sort((a, b) => {
    if (sortBy === "price-low") {
      return parseInt(a.price) - parseInt(b.price);
    }
    if (sortBy === "price-high") {
      return parseInt(b.price) - parseInt(a.price);
    }
    if (sortBy === "rating") {
      return b.rating - a.rating;
    }
    return 0;
  });

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      {/* Page Header */}
      <section className="bg-gray-50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold text-primary mb-2">Shop</h1>
          <p className="text-muted-foreground">
            Browse our complete collection of premium products
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters */}
          <aside className="lg:col-span-1">
            <div className="bg-gray-50 rounded-lg p-6 sticky top-20">
              {/* Category Filter */}
              <div className="mb-8">
                <h3 className="font-semibold text-primary mb-4">Category</h3>
                <div className="space-y-2">
                  {CATEGORIES.map((category) => (
                    <label key={category} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        checked={selectedCategory === category}
                        onChange={() => setSelectedCategory(category)}
                        className="w-4 h-4 accent-accent"
                      />
                      <span className="text-sm text-foreground hover:text-primary transition-colors">
                        {category}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-8">
                <h3 className="font-semibold text-primary mb-4">Price Range</h3>
                <div className="space-y-2">
                  {PRICE_RANGES.map((range) => (
                    <label key={range.label} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="price"
                        checked={selectedPrice === range}
                        onChange={() => setSelectedPrice(range)}
                        className="w-4 h-4 accent-accent"
                      />
                      <span className="text-sm text-foreground hover:text-primary transition-colors">
                        {range.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Reset Filters */}
              <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedPrice(PRICE_RANGES[0]);
                  setSortBy("featured");
                }}
              >
                Reset Filters
              </Button>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {/* Sort Bar */}
            <div className="flex justify-between items-center mb-6">
              <p className="text-sm text-muted-foreground">
                Showing {filteredProducts.length} products
              </p>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none px-4 py-2 pr-10 bg-white border border-border rounded-lg text-sm focus:outline-none focus:border-accent cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <Link key={product.id} to={`/products/${product.id}`}>
                    <div className="group cursor-pointer">
                      <div className="relative overflow-hidden bg-gray-100 rounded-lg mb-4 h-80">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute top-3 right-3 bg-accent text-primary px-3 py-1 rounded-full text-sm font-semibold">
                          Sale
                        </div>
                      </div>
                      <div className="space-y-2">
                        <p className="text-xs text-muted-foreground font-medium">
                          {product.category}
                        </p>
                        <h3 className="font-semibold text-primary group-hover:text-accent transition-colors line-clamp-2">
                          {product.name}
                        </h3>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < Math.floor(product.rating)
                                    ? "fill-accent text-accent"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-muted-foreground">
                            ({product.reviews})
                          </span>
                        </div>
                        <p className="text-2xl font-bold text-accent">
                          {product.price}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">
                  No products found matching your filters.
                </p>
                <Button
                  onClick={() => {
                    setSelectedCategory("All");
                    setSelectedPrice(PRICE_RANGES[0]);
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
