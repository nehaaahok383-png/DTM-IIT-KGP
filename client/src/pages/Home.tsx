import { useState, useMemo } from "react";
import { ProductCard } from "@/components/ProductCard";
import { ProductSkeleton } from "@/components/ProductSkeleton";
import { FloatingCart } from "@/components/FloatingCart";
import { Search, Moon, Coffee, Utensils, UtensilsCrossed, Store } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Hardcoded Shop Data
const HALLS = [
  { id: "LBS", name: "LBS Hall" },
  { id: "SNVH", name: "SNVH Hall" },
];

const SHOPS_BY_HALL = {
  LBS: [
    { id: "kirana", name: "Kirana", icon: "🏪" },
    { id: "juice", name: "Juice Shop", icon: "🧃" },
    { id: "stationary", name: "Stationary", icon: "📚" },
    { id: "ddblock", name: "DD Block Night Canteen", icon: "🍜" },
    { id: "nescafe", name: "Nescafe", icon: "☕" },
    { id: "lbscanteen", name: "LBS Night Canteen", icon: "🍽️" },
    { id: "vending", name: "Vending Machine", icon: "🤖" },
  ],
  SNVH: [
    { id: "canteen", name: "Night Canteen", icon: "🍽️" },
    { id: "stationary", name: "Stationary", icon: "📚" },
  ],
};

// Hardcoded Products with Shop Association
const HARDCODED_PRODUCTS = [
  // Juice Shop
  { id: 1, name: "Mango Juice", description: "Fresh mango juice", price: 80, shopName: "Juice Shop", shopId: "juice" },
  { id: 2, name: "Apple Juice", description: "Crisp apple juice", price: 90, shopName: "Juice Shop", shopId: "juice" },
  { id: 3, name: "Banana Shake", description: "Creamy banana shake", price: 100, shopName: "Juice Shop", shopId: "juice" },

  // Nescafe
  { id: 4, name: "Hot Coffee", description: "Steaming hot coffee", price: 40, shopName: "Nescafe", shopId: "nescafe" },
  { id: 5, name: "Cold Coffee", description: "Chilled cold coffee", price: 60, shopName: "Nescafe", shopId: "nescafe" },
  { id: 6, name: "Ice Tea", description: "Refreshing iced tea", price: 50, shopName: "Nescafe", shopId: "nescafe" },

  // Night Canteen
  { id: 7, name: "Masala Maggi", description: "Spicy maggi noodles", price: 50, shopName: "Night Canteen", shopId: "canteen" },
  { id: 8, name: "Bread Omelette", description: "Fluffy bread omelette", price: 80, shopName: "Night Canteen", shopId: "canteen" },
  { id: 9, name: "Chai", description: "Hot masala chai", price: 30, shopName: "Night Canteen", shopId: "canteen" },

  // Stationary
  { id: 10, name: "Notebook", description: "A5 ruled notebook", price: 50, shopName: "Stationary", shopId: "stationary" },
  { id: 11, name: "Blue Pen", description: "Ballpoint pen", price: 10, shopName: "Stationary", shopId: "stationary" },
  { id: 12, name: "A4 Sheets", description: "Pack of 100 sheets", price: 30, shopName: "Stationary", shopId: "stationary" },

  // Kirana
  { id: 13, name: "Biscuits", description: "Cream filled biscuits", price: 40, shopName: "Kirana", shopId: "kirana" },
  { id: 14, name: "Chips", description: "Salted potato chips", price: 30, shopName: "Kirana", shopId: "kirana" },
  { id: 15, name: "Milk", description: "1L dairy milk", price: 50, shopName: "Kirana", shopId: "kirana" },

  // DD Block Night Canteen
  { id: 16, name: "Fried Rice", description: "Vegetable fried rice", price: 100, shopName: "DD Block Night Canteen", shopId: "ddblock" },
  { id: 17, name: "Paneer Tikka", description: "Grilled paneer pieces", price: 120, shopName: "DD Block Night Canteen", shopId: "ddblock" },

  // LBS Night Canteen
  { id: 18, name: "Samosa", description: "Crispy samosa", price: 20, shopName: "LBS Night Canteen", shopId: "lbscanteen" },
  { id: 19, name: "Pakora", description: "Onion pakora", price: 30, shopName: "LBS Night Canteen", shopId: "lbscanteen" },

  // Vending Machine
  { id: 20, name: "Energy Drink", description: "Red Bull", price: 110, shopName: "Vending Machine", shopId: "vending" },
  { id: 21, name: "Chocolate", description: "Dairy Milk", price: 40, shopName: "Vending Machine", shopId: "vending" },
];

export default function Home() {
  const [selectedHall, setSelectedHall] = useState<string | null>(null);
  const [selectedShop, setSelectedShop] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const currentShops = selectedHall ? SHOPS_BY_HALL[selectedHall as keyof typeof SHOPS_BY_HALL] : [];

  const filteredProducts = useMemo(() => {
    let result = HARDCODED_PRODUCTS;

    if (selectedShop) {
      result = result.filter((p) => p.shopId === selectedShop);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          (p.description && p.description.toLowerCase().includes(query))
      );
    }

    return result;
  }, [selectedShop, searchQuery]);

  return (
    <div className="min-h-screen pb-40">
      {/* Header */}
      <motion.header
        className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-white/10 pt-6 pb-4 px-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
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
              Multi-Shop
            </p>
          </motion.div>
          <motion.div
            whileHover={{ rotate: 10, scale: 1.1 }}
            className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-primary box-glow"
          >
            <UtensilsCrossed size={20} />
          </motion.div>
        </div>

        {/* Hall Selection */}
        {!selectedHall ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <p className="text-sm font-semibold text-muted-foreground uppercase">Select Your Hall</p>
            <div className="flex gap-3">
              {HALLS.map((hall) => (
                <motion.button
                  key={hall.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setSelectedHall(hall.id);
                    setSelectedShop(null);
                  }}
                  className="flex-1 py-3 px-4 rounded-xl font-bold bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-lg shadow-primary/30 transition-all"
                >
                  {hall.name}
                </motion.button>
              ))}
            </div>
          </motion.div>
        ) : (
          <>
            {/* Hall Display and Change */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-between mb-4"
            >
              <div className="flex items-center gap-2">
                <Store size={18} className="text-primary" />
                <span className="font-semibold text-foreground">
                  {HALLS.find((h) => h.id === selectedHall)?.name}
                </span>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => {
                  setSelectedHall(null);
                  setSelectedShop(null);
                  setSearchQuery("");
                }}
                className="text-xs px-3 py-1 rounded-lg glass-panel text-muted-foreground hover:text-foreground transition-colors"
              >
                Change Hall
              </motion.button>
            </motion.div>

            {/* Shop Selection */}
            {!selectedShop ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-3"
              >
                <p className="text-sm font-semibold text-muted-foreground uppercase">Select a Shop</p>
                <div className="grid grid-cols-2 gap-3">
                  {currentShops.map((shop, idx) => (
                    <motion.button
                      key={shop.id}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedShop(shop.id)}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 * idx }}
                      className="p-4 rounded-xl glass-panel border border-white/10 hover:border-primary/30 transition-all flex flex-col items-center justify-center gap-2"
                    >
                      <span className="text-3xl">{shop.icon}</span>
                      <span className="text-sm font-semibold text-center leading-tight">
                        {shop.name}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <>
                {/* Shop Display and Change */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center justify-between mb-4"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">
                      {currentShops.find((s) => s.id === selectedShop)?.icon}
                    </span>
                    <span className="font-semibold text-foreground">
                      {currentShops.find((s) => s.id === selectedShop)?.name}
                    </span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setSelectedShop(null)}
                    className="text-xs px-3 py-1 rounded-lg glass-panel text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Change Shop
                  </motion.button>
                </motion.div>

                {/* Search Bar */}
                <motion.div
                  className="mb-3"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="relative">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search items..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-panel focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-foreground placeholder:text-muted-foreground text-sm"
                    />
                  </div>
                </motion.div>
              </>
            )}
          </>
        )}
      </motion.header>

      {/* Main Content */}
      <main className="p-4">
        {selectedShop ? (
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
                    <ProductCard product={product as any} />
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
                <h3 className="text-xl font-display font-semibold mb-2">No items found</h3>
                <p className="text-muted-foreground">Try searching with different keywords</p>
              </motion.div>
            )}
          </AnimatePresence>
        ) : null}
      </main>

      <FloatingCart />
    </div>
  );
}
