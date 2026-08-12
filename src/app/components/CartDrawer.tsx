"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

/* ── IDR price formatter ───────────────────────────────────── */
function formatIDR(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

/* ══════════════════════════════════════════════════════════════
   Cart Drawer — Slide-over panel from the right
   ══════════════════════════════════════════════════════════════ */
interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { cartItems, removeFromCart, updateQuantity, cartCount, cartSubtotal } =
    useCart();

  /* Lock body scroll when drawer is open */
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  /* Close on Escape key */
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  return (
    <>
      {/* ── Backdrop overlay ──────────────────────────────── */}
      <div
        className={`fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* ── Drawer panel ──────────────────────────────────── */}
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-full w-full flex-col bg-white dark:bg-[#0a0a0a] shadow-2xl transition-transform duration-300 ease-out md:w-[420px] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-label="Shopping cart"
      >
        {/* ── Header ──────────────────────────────────────── */}
        <div className="flex items-center justify-between border-b border-[#F3F4F6] dark:border-gray-800 px-6 py-5">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-bold text-[#111827] dark:text-white">Your Cart</h2>
            {cartCount > 0 && (
              <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-[#F3F4F6] dark:bg-gray-800 px-2 text-xs font-semibold text-[#6B7280] dark:text-gray-300">
                {cartCount}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            aria-label="Close cart"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#6B7280] dark:text-gray-400 transition-colors duration-200 hover:bg-[#F3F4F6] hover:text-[#111827] dark:hover:bg-gray-800 dark:hover:text-gray-100"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* ── Body ────────────────────────────────────────── */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cartItems.length === 0 ? (
            /* ── Empty state ────────────────────────────── */
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F3F4F6] dark:bg-gray-800">
                <ShoppingBag
                  size={24}
                  strokeWidth={1.5}
                  className="text-[#9CA3AF] dark:text-gray-500"
                />
              </div>
              <p className="mt-4 text-sm font-medium text-[#111827] dark:text-white">
                Your cart is currently empty.
              </p>
              <p className="mt-1 text-xs text-[#9CA3AF] dark:text-gray-500">
                Explore our collection and add items you love.
              </p>
              <button
                onClick={onClose}
                className="mt-6 rounded-full border border-[#E5E7EB] dark:border-gray-700 px-6 py-2 text-sm font-medium text-[#6B7280] dark:text-gray-400 transition-all duration-200 hover:border-[#111827] hover:text-[#111827] dark:hover:border-gray-500 dark:hover:text-gray-200"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            /* ── Cart item list ─────────────────────────── */
            <ul className="divide-y divide-[#F3F4F6] dark:divide-gray-800">
              {cartItems.map((item) => (
                <li key={item.id} className="flex gap-4 py-4 first:pt-0">
                  {/* Item image */}
                  <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-[#F3F4F6] dark:bg-gray-800">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>

                  {/* Item details */}
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold leading-tight text-[#111827] dark:text-white line-clamp-2">
                        {item.name}
                      </h3>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-[#9CA3AF] dark:text-gray-500 transition-colors duration-200 hover:bg-red-50 hover:text-[#E60000] dark:hover:bg-red-500/10"
                      >
                        <Trash2 size={14} strokeWidth={1.5} />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      {/* Quantity controls */}
                      <div className="flex items-center gap-0.5 rounded-full border border-[#E5E7EB] dark:border-gray-700">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="flex h-7 w-7 items-center justify-center rounded-full text-[#6B7280] dark:text-gray-400 transition-colors hover:bg-[#F3F4F6] hover:text-[#111827] dark:hover:bg-gray-800 dark:hover:text-gray-100"
                        >
                          <Minus size={12} strokeWidth={1.5} />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold text-[#111827] dark:text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, +1)}
                          aria-label="Increase quantity"
                          className="flex h-7 w-7 items-center justify-center rounded-full text-[#6B7280] dark:text-gray-400 transition-colors hover:bg-[#F3F4F6] hover:text-[#111827] dark:hover:bg-gray-800 dark:hover:text-gray-100"
                        >
                          <Plus size={12} strokeWidth={1.5} />
                        </button>
                      </div>

                      {/* Line total */}
                      <p className="text-sm font-bold text-[#111827] dark:text-white">
                        {formatIDR(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* ── Footer (only when cart has items) ───────────── */}
        {cartItems.length > 0 && (
          <div className="border-t border-[#F3F4F6] dark:border-gray-800 px-6 py-5">
            {/* Subtotal */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#6B7280] dark:text-gray-400">Subtotal</span>
              <span className="text-lg font-bold text-[#111827] dark:text-white">
                {formatIDR(cartSubtotal)}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#9CA3AF] dark:text-gray-500">
              Shipping and taxes calculated at checkout.
            </p>

            {/* Checkout button */}
            <button
              onClick={() => alert("MAKASIH DAH MENCOBA MY WEB YAW :)")}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#E60000] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-500/25 transition-all duration-300 hover:bg-[#CC0000] hover:shadow-xl hover:shadow-red-500/30 active:scale-[0.97]"
            >
              Proceed to Checkout
            </button>

            {/* Continue shopping link */}
            <button
              onClick={onClose}
              className="mt-3 flex w-full items-center justify-center text-xs font-medium text-[#6B7280] dark:text-gray-400 transition-colors hover:text-[#111827] dark:hover:text-gray-100"
            >
              or Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
