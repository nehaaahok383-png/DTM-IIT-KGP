import { Plus, Minus } from "lucide-react";
import { Product } from "@shared/schema";
import { useCart } from "@/store/use-cart";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { items, addItem, updateQuantity } = useCart();
  
  const cartItem = items.find((i) => i.product.id === product.id);
  const quantity = cartItem?.quantity || 0;

  return (
    <div className="glass-panel rounded-2xl overflow-hidden flex flex-col group transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(255,94,0,0.15)]">
      <div className="relative aspect-[4/3] bg-secondary/50 overflow-hidden">
        {product.imageUrl ? (
          <img 
            src={product.imageUrl} 
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-tr from-secondary to-secondary/30 flex items-center justify-center">
            <span className="text-4xl">🍜</span>
          </div>
        )}
        <div className="absolute top-2 right-2 glass-panel px-3 py-1 rounded-full text-sm font-semibold text-primary">
          ₹{product.price}
        </div>
      </div>
      
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-display font-semibold text-lg leading-tight mb-1 text-foreground">
          {product.name}
        </h3>
        {product.description && (
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
            {product.description}
          </p>
        )}
        
        <div className="mt-auto pt-4 flex items-center justify-between">
          {quantity === 0 ? (
            <button
              onClick={() => addItem(product)}
              className="w-full py-2.5 px-4 rounded-xl font-semibold bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
            >
              Add to Cart
            </button>
          ) : (
            <div className="w-full flex items-center justify-between glass-panel rounded-xl p-1">
              <button
                onClick={() => updateQuantity(product.id, quantity - 1)}
                className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 active:bg-white/5 transition-colors text-foreground"
              >
                <Minus size={18} />
              </button>
              <span className="font-display font-bold text-lg w-8 text-center">
                {quantity}
              </span>
              <button
                onClick={() => updateQuantity(product.id, quantity + 1)}
                className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 active:bg-white/5 transition-colors text-primary"
              >
                <Plus size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
