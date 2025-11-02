import { ShoppingCart, Search } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { Chip } from "@/components/ui/chip";
import { useState } from "react";

const categories = ["All", "Food", "Toys", "Health", "Accessories"];

const products = [
  {
    id: "1",
    name: "Premium Dog Food",
    price: "₹1,299",
    image: "🥩",
    rating: 4.5,
    category: "Food",
  },
  {
    id: "2",
    name: "Interactive Cat Toy",
    price: "₹499",
    image: "🎾",
    rating: 4.8,
    category: "Toys",
  },
  {
    id: "3",
    name: "Flea & Tick Treatment",
    price: "₹899",
    image: "💊",
    rating: 4.7,
    category: "Health",
  },
  {
    id: "4",
    name: "Comfort Pet Bed",
    price: "₹2,499",
    image: "🛏️",
    rating: 4.6,
    category: "Accessories",
  },
];

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <AppLayout>
      <div className="px-gutter py-6 space-y-section">
        {/* Header with Search */}
        <div className="space-y-4">
          <h1 className="text-2xl font-bold">Shop</h1>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full h-12 pl-12 pr-4 rounded-input border border-input bg-surface text-base placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-gutter px-gutter scrollbar-hide">
          {categories.map((category) => (
            <Chip
              key={category}
              selected={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Chip>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 gap-4">
          {filteredProducts.map((product) => (
            <button
              key={product.id}
              className="flex flex-col p-4 rounded-card bg-surface border border-border hover:border-accent transition-all text-left"
            >
              <div className="w-full aspect-square rounded-input bg-primary/10 flex items-center justify-center text-5xl mb-3">
                {product.image}
              </div>
              <h3 className="font-semibold text-sm mb-1 line-clamp-2">
                {product.name}
              </h3>
              <div className="flex items-center gap-1 mb-2">
                <span className="text-xs text-primary">★</span>
                <span className="text-xs text-muted">{product.rating}</span>
              </div>
              <p className="font-bold text-base text-foreground">{product.price}</p>
            </button>
          ))}
        </div>

        {/* Spacer for bottom nav */}
        <div className="h-8" />
      </div>

      {/* Cart FAB */}
      <button className="fixed bottom-24 right-6 w-14 h-14 rounded-full bg-primary text-primary-foreground float-elevated flex items-center justify-center z-40 btn-press">
        <ShoppingCart className="w-6 h-6" />
        <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-danger text-white text-xs font-bold flex items-center justify-center">
          2
        </div>
      </button>
    </AppLayout>
  );
}
