import { ShoppingBag } from "lucide-react";
import { Link } from "wouter";
import { useCart } from "@/store/use-cart";
import { motion, AnimatePresence } from "framer-motion";

export function FloatingCart() {
  const { getTotalItems, getTotalPrice } = useCart();
  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  return (
    <AnimatePresence>
      {totalItems > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-0 right-0 z-50 px-4 md:max-w-md mx-auto pointer-events-none"
        >
          <div className="pointer-events-auto box-glow bg-primary text-primary-foreground rounded-2xl p-4 flex items-center justify-between shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center relative">
                <ShoppingBag size={24} />
                <span className="absolute -top-1 -right-1 bg-white text-primary text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-sm">
                  {totalItems}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-primary-foreground/80">Total</p>
                <p className="font-display font-bold text-xl">₹{totalPrice}</p>
              </div>
            </div>
            
            <Link 
              href="/checkout" 
              className="bg-white text-primary px-6 py-3 rounded-xl font-bold hover:bg-gray-50 active:scale-95 transition-all shadow-md"
            >
              Checkout
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
