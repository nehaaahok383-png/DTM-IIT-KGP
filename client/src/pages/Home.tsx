import { useState } from "react";
import { useProducts } from "@/hooks/use-products";
import { ProductCard } from "@/components/ProductCard";
import { FloatingCart } from "@/components/FloatingCart";
import { Flame, Loader2, UtensilsCrossed, Coffee, Moon } from "lucide-react";

const CATEGORIES = [
  { id: "Maggi Special", icon: Flame, label: "Maggi Special" },
  { id: "Late Night Snacks", icon: Moon, label: "Late Night" },
  { id: "Beverages", icon: Coffee, label: "Beverages" },
];

export default function Home() {
  const { data: products, isLoading } = useProducts();
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = products || [];

  return (
    <div className="min-h-screen pb-32">
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-white/10 pt-6 pb-4 px-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-display font-bold text-glow text-white">
              DTM
            </h1>
            <p className="text-primary font-medium tracking-wide text-sm uppercase">
              Dorm-To-Meal
            </p>
          </div>
          <div className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-primary box-glow">
            <UtensilsCrossed size={20} />
          </div>
        </div>

        {/* Categories Tab */}
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide snap-x">
          <button
            onClick={() => setActiveCategory("All")}
            className={`
              snap-start whitespace-nowrap flex items-center gap-2 px-5 py-3 rounded-2xl font-semibold transition-all duration-300
              ${
                activeCategory === "All"
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 scale-100"
                  : "glass-panel text-muted-foreground hover:text-foreground hover:bg-white/10 scale-95"
              }
            `}
          >
            All
          </button>
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`
                  snap-start whitespace-nowrap flex items-center gap-2 px-5 py-3 rounded-2xl font-semibold transition-all duration-300
                  ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 scale-100"
                      : "glass-panel text-muted-foreground hover:text-foreground hover:bg-white/10 scale-95"
                  }
                `}
              >
                <Icon size={18} className={isActive ? "animate-pulse" : ""} />
                {cat.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4">
        {isLoading ? (
          <div className="h-64 flex flex-col items-center justify-center text-primary gap-4">
            <Loader2 className="w-10 h-10 animate-spin" />
            <p className="font-display font-medium text-muted-foreground animate-pulse">
              Waking up the chefs...
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="col-span-full py-16 text-center">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 text-muted-foreground">
                  <Moon size={32} />
                </div>
                <h3 className="text-xl font-display font-semibold mb-2">
                  Nothing here right now
                </h3>
                <p className="text-muted-foreground">
                  Check out our other late-night menus.
                </p>
              </div>
            )}
          </div>
        )}
      </main>

      <FloatingCart />
    </div>
  );
}
