import { db, pool } from "./server/db";
import { products } from "./shared/schema";

async function seed() {
  const existing = await db.select().from(products);
  if (existing.length === 0) {
    await db.insert(products).values([
      { name: "Classic Maggi", description: "The original 2-minute noodles", price: 40, category: "Maggi Special" },
      { name: "Cheese Maggi", description: "Maggi with a cheesy twist", price: 60, category: "Maggi Special" },
      { name: "Spicy Garlic Maggi", description: "Extra hot for late night cravings", price: 50, category: "Maggi Special" },
      { name: "Lays Chips", description: "Classic salted potato chips", price: 20, category: "Late Night Snacks" },
      { name: "Kurkure", description: "Masala munch flavor", price: 20, category: "Late Night Snacks" },
      { name: "Oreo", description: "Chocolate cookies with vanilla cream", price: 30, category: "Late Night Snacks" },
      { name: "Cold Coffee", description: "Chilled blended coffee", price: 50, category: "Beverages" },
      { name: "Lemon Iced Tea", description: "Refreshing iced tea", price: 40, category: "Beverages" },
      { name: "Red Bull", description: "Energy drink", price: 110, category: "Beverages" },
    ]);
    console.log("Seeded database");
  } else {
    console.log("Database already seeded");
  }
  pool.end();
}

seed().catch(console.error);
