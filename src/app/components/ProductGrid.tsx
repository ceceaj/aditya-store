"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";

/* ── Product type ──────────────────────────────────────────── */
interface Product {
  id: number;
  name: string;
  category: "Fashion" | "Gadgets" | "Essentials";
  price: number; // IDR
  image: string;
}

/* ── 16 embedded products (6 Fashion · 5 Gadgets · 5 Essentials) ── */
const PRODUCTS: Product[] = [
  // ── Fashion ──────────────────────────────────────────────
  {
    id: 1,
    name: "Crimson Bomber Jacket",
    category: "Fashion",
    price: 750_000,
    image: "/images/jacket.png",
  },
  {
    id: 2,
    name: "Stealth Hoodie",
    category: "Fashion",
    price: 450_000,
    image: "/images/hoodie.png",
  },
  {
    id: 3,
    name: "Minimalist Tee",
    category: "Fashion",
    price: 185_000,
    image: "/images/tshirt.png",
  },
  {
    id: 4,
    name: "Tactical Cargo Pants",
    category: "Fashion",
    price: 520_000,
    image: "/images/pants.png",
  },
  {
    id: 5,
    name: "Urban Runner Sneakers",
    category: "Fashion",
    price: 890_000,
    image: "/images/shoes.png",
  },
  {
    id: 6,
    name: "Stealth Ankle Socks",
    category: "Fashion",
    price: 65_000,
    image: "/images/shock.png",
  },

  // ── Gadgets ──────────────────────────────────────────────
  {
    id: 7,
    name: "Visionary Smartwatch",
    category: "Gadgets",
    price: 1_250_000,
    image: "/images/smartwatch.png",
  },
  {
    id: 8,
    name: "ANC Earbuds Pro",
    category: "Gadgets",
    price: 680_000,
    image: "/images/earbud.png",
  },
  {
    id: 9,
    name: "Lumina Powerbank",
    category: "Gadgets",
    price: 350_000,
    image: "/images/powerbank.png",
  },
  {
    id: 10,
    name: "Tech-Shield Laptop Sleeve",
    category: "Gadgets",
    price: 285_000,
    image: "/images/bagtop.png",
  },
  {
    id: 11,
    name: "Nova Smart Glasses",
    category: "Gadgets",
    price: 2_100_000,
    image: "/images/glasses.png",
  },

  // ── Essentials ───────────────────────────────────────────
  {
    id: 12,
    name: "Anti-Theft Backpack",
    category: "Essentials",
    price: 560_000,
    image: "/images/bag.png",
  },
  {
    id: 13,
    name: "Thermal Tumbler",
    category: "Essentials",
    price: 195_000,
    image: "/images/tumbler.png",
  },
  {
    id: 14,
    name: "Pocket Umbrella",
    category: "Essentials",
    price: 120_000,
    image: "/images/umberella.png",
  },
  {
    id: 15,
    name: "Identity Lanyard",
    category: "Essentials",
    price: 85_000,
    image: "/images/lanyard.png",
  },
  {
    id: 16,
    name: "RFID Shield Wallet",
    category: "Essentials",
    price: 275_000,
    image: "/images/notebook.png",
  },
];

/* ── Category filter list ──────────────────────────────────── */
const CATEGORIES = ["All", "Fashion", "Gadgets", "Essentials"] as const;

/* ── IDR price formatter ───────────────────────────────────── */
function formatIDR(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

/* ══════════════════════════════════════════════════════════════
   ProductGrid Component
   ══════════════════════════════════════════════════════════════ */
interface ProductGridProps {
  searchQuery?: string;
}

export default function ProductGrid({ searchQuery = "" }: ProductGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  // 1. Filter by category
  let filtered =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  // 2. Filter by search query
  if (searchQuery) {
    const lowerQuery = searchQuery.toLowerCase();
    filtered = filtered.filter((p) =>
      p.name.toLowerCase().includes(lowerQuery)
    );
  }

  return (
    <section id="products" className="bg-white dark:bg-[#0a0a0a] transition-colors duration-300 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Section header ─────────────────────────────── */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#111827] dark:text-white sm:text-4xl">
            Curated for the Bold
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-[#6B7280] dark:text-gray-400 sm:text-base">
            Every piece is designed to empower your journey — from campus halls
            to city streets.
          </p>
        </div>

        {/* ── Category Filter Pills ──────────────────────── */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-250 ${
                  isActive
                    ? "bg-[#111827] dark:bg-white text-white dark:text-[#0a0a0a] shadow-md shadow-black/10"
                    : "border border-[#E5E7EB] dark:border-gray-800 bg-white dark:bg-[#0a0a0a] text-[#6B7280] dark:text-gray-400 hover:border-[#111827] dark:hover:border-gray-500 hover:text-[#111827] dark:hover:text-gray-200"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* ── Search Header ──────────────────────────────── */}
        {searchQuery && (
          <div className="mt-8 flex flex-col items-center justify-center gap-3 border-t border-[#F3F4F6] dark:border-gray-800 pt-8 text-center">
            <p className="text-lg text-[#111827] dark:text-gray-100">
              Showing results for: <span className="font-bold">"{searchQuery}"</span>
            </p>
            <Link 
              href="/"
              className="text-sm font-semibold text-[#E60000] hover:text-[#CC0000] transition-colors"
            >
              Clear Search
            </Link>
          </div>
        )}

        {/* ── Product Grid or Empty State ────────────────── */}
        {filtered.length === 0 ? (
          <div className="mt-16 flex flex-col items-center justify-center text-center">
             <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#F3F4F6] dark:bg-gray-800">
               <ShoppingBag size={32} className="text-[#9CA3AF] dark:text-gray-500" strokeWidth={1.5} />
             </div>
             <p className="mt-6 text-xl font-bold text-[#111827] dark:text-white">
               No products found matching your bold style.
             </p>
             <p className="mt-2 text-[#6B7280] dark:text-gray-400">
               Try adjusting your search or browse our full collection.
             </p>
             <Link 
               href="/"
               onClick={() => setActiveCategory("All")}
               className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] dark:border-gray-800 bg-white dark:bg-[#0a0a0a] px-6 py-2.5 text-sm font-medium text-[#6B7280] dark:text-gray-400 transition-all duration-200 hover:border-[#111827] dark:hover:border-gray-500 hover:text-[#111827] dark:hover:text-gray-200"
             >
               Clear Search
             </Link>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
            {filtered.map((product, index) => (
              <Link
                href={`/product/${product.id}`}
                key={product.id}
                className={`group animate-fade-in-up stagger-${index + 1} cursor-pointer`}
              >
                <div className="relative overflow-hidden rounded-2xl bg-[#F3F4F6] dark:bg-gray-800/80 dark:border dark:border-gray-800 transition-colors">
                  {/* Product image */}
                  <div className="relative aspect-square">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>

                  {/* Hover overlay with Add to Cart */}
                  <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <button className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] shadow-lg transition-all duration-300 hover:bg-[#E60000] hover:text-white active:scale-95">
                      <ShoppingBag size={16} strokeWidth={1.5} />
                      Add to Cart
                    </button>
                  </div>

                  {/* Category badge */}
                  <div className="absolute left-3 top-3 rounded-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-3 py-1 border dark:border-gray-700">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#6B7280] dark:text-gray-300">
                      {product.category}
                    </span>
                  </div>
                </div>

                {/* Product info */}
                <div className="mt-3.5 px-1">
                  <h3 className="truncate text-sm font-bold text-[#111827] dark:text-white sm:text-base">
                    {product.name}
                  </h3>
                  <div className="mt-1 flex items-center justify-between">
                    <p className="text-xs font-medium uppercase tracking-wider text-[#6B7280] dark:text-gray-400">
                      {product.category}
                    </p>
                    <p className="text-sm font-bold text-[#111827] dark:text-white">
                      {formatIDR(product.price)}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* ── View All CTA ───────────────────────────────── */}
        {activeCategory !== "All" && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setActiveCategory("All")}
              className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] dark:border-gray-800 bg-white dark:bg-[#0a0a0a] px-6 py-2.5 text-sm font-medium text-[#6B7280] dark:text-gray-400 transition-all duration-200 hover:border-[#111827] dark:hover:border-gray-500 hover:text-[#111827] dark:hover:text-gray-200"
            >
              View All Products
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
