import { useState, useMemo } from "react";
import { useProducts } from "@/hooks/use-products";
import { ProductCard } from "@/components/ProductCard";
import { ProductSkeleton } from "@/components/ProductSkeleton";
import { FloatingCart } from "@/components/FloatingCart";
import { Flame, Search, Moon, Coffee, Utensils, UtensilsCrossed } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";

const CATEGORIES = [
  { id: "All", icon: Utensils, label: "All Items" },
  { id: "Maggi Special", icon: Flame, label: "Maggi" },
  { id: "Late Night Snacks", icon: Moon, label: "Snacks" },
  { id: "Beverages", icon: Coffee, label: "Drinks" },
];

export default function Home() {
  const { data: products, isLoading } = useProducts();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [, navigate] = useLocation();

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    
    let result = products;
    
    // Filter by category
    if (activeCategory !== "All") {
      result = result.filter(p => p.category === activeCategory);
    }
    
    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) || 
        (p.description && p.description.toLowerCase().includes(query))
      );
    }
    
    return result;
  }, [products, activeCategory, searchQuery]);

  return (
    <div className="min-h-screen pb-40">
      {/* Header */}
      <motion.header 
        className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-white/10 pt-6 pb-4 px-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Logo and Icon */}
        <div className="flex items-center justify-between mb-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <h1 className="text-3xl font-display font-bold text-glow text-white">
              DTM
            </h1>
            <p className="text-primary font-medium tracking-widest text-xs uppercase">
              Dorm-To-Meal
            </p>
          </motion.div>
          <motion.div 
            whileHover={{ rotate: 10, scale: 1.1 }}
            className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-primary box-glow"
          >
            <UtensilsCrossed size={20} />
          </motion.div>
        </div>

        {/* Search Bar */}
        <motion.div 
          className="mb-4"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search Maggi, Drinks, Snacks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl glass-panel focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-foreground placeholder:text-muted-foreground"
            />
          </div>
        </motion.div>

        {/* Categories */}
        <motion.div 
          className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide snap-x"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {CATEGORIES.map((cat, idx) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <motion.button
                key={cat.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(cat.id)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * idx }}
                className={`snap-start whitespace-nowrap flex items-center gap-2 px-5 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-lg shadow-primary/40"
                    : "glass-panel text-muted-foreground hover:text-foreground hover:bg-white/10"
                }`}
              >
                <Icon size={18} className={isActive ? "animate-pulse" : ""} />
                {cat.label}
              </motion.button>
            );
          })}
        </motion.div>
      </motion.header>

      {/* Main Content */}
      <main className="p-4">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {filteredProducts.length > 0 ? (
              <motion.div
                key="products"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {filteredProducts.map((product, idx) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * idx }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="col-span-full py-20 text-center"
              >
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 text-muted-foreground"
                >
                  <Moon size={32} />
                </motion.div>
                <h3 className="text-xl font-display font-semibold mb-2">
                  {searchQuery ? "No items found" : "Nothing here right now"}
                </h3>
                <p className="text-muted-foreground">
                  {searchQuery 
                    ? "Try searching with different keywords" 
                    : "Check out our other late-night menus."}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </main>

      <FloatingCart />
    </div>
  );
}
