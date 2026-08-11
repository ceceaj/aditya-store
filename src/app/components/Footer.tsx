"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import { X, Gift } from "lucide-react";

export default function Footer() {
  const [clickCount, setClickCount] = useState(0);
  const [showModal, setShowModal] = useState(false);

  const handleCopyrightClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);

    if (newCount === 3) {
      // Trigger Confetti
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ["#E60000", "#111827"],
      });
      
      // Show Modal
      setShowModal(true);
      
      // Reset counter so they can do it again if they want
      setClickCount(0);
    }
  };

  return (
    <>
      <footer id="footer" className="border-t border-[#F3F4F6] dark:border-gray-800 bg-white dark:bg-[#0a0a0a] transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          {/* ── Brand Philosophy ───────────────────────── */}
          <div className="mx-auto max-w-2xl text-center">
            {/* Brand Logo */}
            <div className="mb-6 flex justify-center">
              <img
                src="/images/Aditya Brand.png"
                alt="Aditya Logo"
                className="h-40 w-auto mx-auto"
              />
            </div>
            <p className="text-sm leading-relaxed text-[#6B7280] dark:text-gray-400 md:text-base">
              The triangle points upward, defying gravity and embracing the risk of
              innovation. Named after the sun, &ldquo;Aditya&rdquo; exists to illuminate
              your campus journey. We forge armor for the bold.
            </p>
          </div>

          {/* ── Links Row ─────────────────────────────── */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-[#6B7280] dark:text-gray-400">
            <a href="#" className="transition-colors hover:text-[#111827] dark:hover:text-gray-100">Home</a>
            <span className="h-3 w-px bg-[#E5E7EB] dark:bg-gray-800" />
            <a href="#products" className="transition-colors hover:text-[#111827] dark:hover:text-gray-100">Shop</a>
            <span className="h-3 w-px bg-[#E5E7EB] dark:bg-gray-800" />
            <a href="#" className="transition-colors hover:text-[#111827] dark:hover:text-gray-100">Instagram</a>
            <span className="h-3 w-px bg-[#E5E7EB] dark:bg-gray-800" />
            <a href="#" className="transition-colors hover:text-[#111827] dark:hover:text-gray-100">Contact</a>
          </div>

          {/* ── Copyright ─────────────────────────────── */}
          <div className="mt-10 border-t border-[#F3F4F6] dark:border-gray-800 pt-6 text-center">
            <p 
              onClick={handleCopyrightClick}
              className="text-xs text-[#9CA3AF] dark:text-gray-500 cursor-pointer select-none transition-colors hover:text-[#6B7280] dark:hover:text-gray-400"
              title="Click me..."
            >
              &copy; 2026 ADITYA. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* ── Easter Egg Modal ─────────────────────────────── */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm transition-opacity p-4">
          <div className="relative w-full max-w-sm rounded-3xl bg-white dark:bg-gray-900 p-8 shadow-2xl animate-fade-in-up border border-gray-100 dark:border-gray-800 text-center">
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute right-4 top-4 rounded-full p-2 text-gray-400 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white"
            >
              <X size={20} strokeWidth={1.5} />
            </button>
            
            {/* Modal Content */}
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 dark:bg-red-500/10 mb-6">
              <Gift size={32} className="text-[#E60000]" />
            </div>
            
            <h3 className="text-xl font-extrabold text-gray-900 dark:text-white">
              You found the Easter Egg!
            </h3>
            
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              Use code <strong className="font-bold text-[#E60000] dark:text-[#E60000] px-1">BOLD100</strong> to unlock exclusive gear at checkout.
            </p>
            
            <button
              onClick={() => setShowModal(false)}
              className="mt-8 w-full rounded-full bg-[#111827] dark:bg-white px-6 py-3 text-sm font-semibold text-white dark:text-gray-900 transition-transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-black/10 dark:shadow-white/10"
            >
              Claim Reward
            </button>
          </div>
        </div>
      )}
    </>
  );
}
