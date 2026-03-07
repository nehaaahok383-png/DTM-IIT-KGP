import { Plus, Minus, Flame } from "lucide-react";
import { Product } from "@shared/schema";
import { useCart } from "@/store/use-cart";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
}

const BEST_SELLERS = [1, 2, 7]; // IDs of best-selling items

export function ProductCard({ product }: ProductCardProps) {
  const { items, addItem, updateQuantity } = useCart();
  
  const cartItem = items.find((i) => i.product.id === product.id);
  const quantity = cartItem?.quantity || 0;
  const isBestSeller = BEST_SELLERS.includes(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group relative"
    >
      <div className="rounded-2xl overflow-hidden flex flex-col h-full transition-all duration-300 hover:shadow-[0_10_40px_rgba(255,94,0,0.2)] bg-white/5 backdrop-blur-lg border border-white/10 hover:border-primary/30">
        {/* Badge */}
        {isBestSeller && (
          <div className="absolute top-3 left-3 z-10 flex items-center gap-1 bg-primary/90 backdrop-blur px-3 py-1.5 rounded-full">
            <Flame size={14} className="text-white" />
            <span className="text-xs font-bold text-white">Best Seller</span>
          </div>
        )}

        {/* Image */}
        <div className="relative aspect-[4/3] bg-gradient-to-br from-secondary/50 to-secondary/20 overflow-hidden">
          {product.imageUrl ? (
            <img 
              src={product.imageUrl} 
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-5xl">
              {product.category === "Maggi Special" && "🍜"}
              {product.category === "Late Night Snacks" && "🍿"}
              {product.category === "Beverages" && "☕"}
            </div>
          )}
          
          {/* Price Badge */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="absolute top-3 right-3 glass-panel px-3 py-1.5 rounded-full text-sm font-bold text-primary"
          >
            ₹{product.price}
          </motion.div>
        </div>
        
        {/* Content */}
        <div className="p-4 flex-1 flex flex-col">
          <h3 className="font-display font-bold text-lg leading-tight mb-1 text-foreground">
            {product.name}
          </h3>
          {product.description && (
            <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
              {product.description}
            </p>
          )}
          
          {/* Action Button */}
          <div className="mt-auto pt-4">
            {quantity === 0 ? (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => addItem(product)}
                className="w-full py-2.5 px-4 rounded-xl font-bold bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all duration-200"
              >
                Add to Cart
              </motion.button>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full flex items-center justify-between glass-panel rounded-xl p-1"
              >
                <motion.button
                  whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => updateQuantity(product.id, quantity - 1)}
                  className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 active:bg-white/5 transition-colors text-foreground"
                >
                  <Minus size={18} />
                </motion.button>
                <motion.span 
                  key={quantity}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  className="font-display font-bold text-lg w-8 text-center text-primary"
                >
                  {quantity}
                </motion.span>
                <motion.button
                  whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => updateQuantity(product.id, quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 active:bg-white/5 transition-colors text-primary"
                >
                  <Plus size={18} />
                </motion.button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
