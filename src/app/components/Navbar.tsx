"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import CartDrawer from "./CartDrawer";
import { ThemeToggle } from "./ThemeToggle";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { cartCount } = useCart();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#" },
    { label: "Shop", href: "#products" },
    { label: "Story", href: "#footer" },
  ];

  return (
    <>
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-[#0a0a0a]/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 transition-all duration-300 ${
        scrolled ? "shadow-sm dark:shadow-gray-900/50" : ""
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* ── Brand Logo ───────────────────────────────── */}
        <a href="#" className="flex-shrink-0 transition-opacity duration-200 hover:opacity-80">
          <Image
            src="/images/Aditya Brand.png"
            alt="ADITYA"
            width={400}
            height={80}
            className="h-20 w-auto object-contain"
            priority
          />
        </a>
        {/* ── Desktop Nav ─────────────────────────────── */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="relative text-sm font-medium text-[#6B7280] dark:text-gray-400 transition-colors duration-200 hover:text-[#111827] dark:hover:text-gray-100 after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-[#E60000] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* ── Right Icons & Search ─────────────────────── */}
        <div className="flex items-center gap-1 md:gap-3">
          {/* Search Bar */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              if (searchQuery.trim()) {
                router.push(`/?q=${encodeURIComponent(searchQuery)}`);
              }
            }}
            className="hidden sm:flex relative items-center"
          >
            <input 
              type="text" 
              placeholder="Search bold gear..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-10 w-48 lg:w-64 rounded-full bg-[#F3F4F6] dark:bg-gray-800/80 px-4 pl-10 text-sm text-[#111827] dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#E60000]/50 transition-all"
            />
            <Search size={16} strokeWidth={1.5} className="absolute left-3.5 text-[#6B7280] dark:text-gray-400" />
          </form>

          {/* Mobile Search Icon (optional, could expand in the future) */}
          <button
            aria-label="Search"
            className="sm:hidden flex h-10 w-10 items-center justify-center rounded-full text-[#6B7280] dark:text-gray-400 transition-colors duration-200 hover:bg-[#F3F4F6] hover:text-[#111827] dark:hover:bg-gray-800 dark:hover:text-gray-100"
          >
            <Search size={20} strokeWidth={1.5} />
          </button>
          <ThemeToggle />
          <button
            aria-label="Cart"
            onClick={() => setIsCartOpen(true)}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#6B7280] dark:text-gray-400 transition-colors duration-200 hover:bg-[#F3F4F6] hover:text-[#111827] dark:hover:bg-gray-800 dark:hover:text-gray-100"
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            {/* Dynamic cart badge — hidden when empty */}
            {cartCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#E60000] text-[10px] font-bold text-white transition-transform duration-200 animate-[scale-in_0.2s_ease-out]">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </button>

          {/* Mobile hamburger */}
          <button
            aria-label="Toggle menu"
            className="ml-1 flex h-10 w-10 items-center justify-center rounded-full text-[#6B7280] dark:text-gray-400 transition-colors duration-200 hover:bg-[#F3F4F6] hover:text-[#111827] dark:hover:bg-gray-800 dark:hover:text-gray-100 md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* ── Mobile Menu ───────────────────────────────── */}
      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          mobileOpen ? "max-h-60 border-t border-gray-100 dark:border-gray-800" : "max-h-0"
        }`}
      >
        <ul className="space-y-1 px-4 py-3">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-4 py-2.5 text-sm font-medium text-[#6B7280] dark:text-gray-400 transition-colors hover:bg-[#F3F4F6] hover:text-[#111827] dark:hover:bg-gray-800 dark:hover:text-gray-100"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>

      {/* ── Cart Drawer ───────────────────────────────── */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
