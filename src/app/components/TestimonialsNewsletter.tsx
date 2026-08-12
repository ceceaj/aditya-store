"use client";

import { Star, Mail, ArrowRight } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Alex M.",
    role: "Engineering Student",
    review: "The Stealth Hoodie completely changed my daily commute. Exceptional quality and it looks incredibly sleek in person.",
  },
  {
    name: "Sarah T.",
    role: "Design Major",
    review: "I've been searching for a backpack that fits my aesthetic but actually holds all my gear. The Vanguard bag is exactly that.",
  },
  {
    name: "Jordan K.",
    role: "Content Creator",
    review: "The ANC Earbuds Pro are shockingly good for the price. I wear them 8 hours a day with zero fatigue. Aditya killed it.",
  },
];

export default function TestimonialsNewsletter() {
  return (
    <section className="bg-white dark:bg-[#0a0a0a] transition-colors duration-300">
      
      {/* ── Testimonials ─────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#111827] dark:text-white sm:text-4xl">
            Vanguard Voices
          </h2>
          <p className="mt-3 text-sm text-[#6B7280] dark:text-gray-400 sm:text-base">
            Don't just take our word for it. Hear from those already pushing boundaries.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, idx) => (
            <div key={idx} className="flex flex-col justify-between rounded-3xl bg-[#F9FAFB] dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800 p-8 shadow-sm">
              <div>
                <div className="flex items-center gap-1 mb-4 text-[#E60000]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-[#111827] dark:text-gray-200 font-medium italic leading-relaxed">"{t.review}"</p>
              </div>
              <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800">
                <p className="font-bold text-[#111827] dark:text-white">{t.name}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#6B7280] dark:text-gray-400">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Newsletter ───────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[#111827] dark:bg-gray-900 px-6 py-16 sm:px-12 sm:py-20 lg:p-24 shadow-2xl border dark:border-gray-800">
          {/* Abstract background elements */}
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#E60000]/20 blur-3xl" />
          <div className="absolute -left-20 -bottom-20 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative z-10 flex flex-col items-center text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
              Join The Vanguard
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-gray-400 sm:text-lg">
              Sign up for exclusive drops, early access to new collections, and member-only techwear insights. We only send the good stuff.
            </p>
            
            <form className="mt-10 flex w-full max-w-md flex-col gap-3 sm:flex-row" onSubmit={(e) => { e.preventDefault(); alert("Thanks for subscribing!"); }}>
              <div className="relative w-full">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                  <Mail size={20} className="text-gray-500" />
                </div>
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="h-14 w-full rounded-full bg-white/10 border border-white/10 px-4 pl-12 text-white placeholder-gray-400 backdrop-blur-md focus:border-[#E60000] focus:outline-none focus:ring-2 focus:ring-[#E60000] transition-all"
                />
              </div>
              <button
                type="submit"
                className="group flex h-14 items-center justify-center gap-2 rounded-full bg-[#E60000] px-8 font-bold text-white transition-all hover:bg-[#CC0000] hover:shadow-lg hover:shadow-red-500/25 active:scale-95 flex-shrink-0"
              >
                Subscribe
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
