"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BentoGrid() {
  return (
    <section className="bg-white dark:bg-[#0a0a0a] py-16 sm:py-24 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center md:text-left">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#111827] dark:text-white sm:text-4xl">
            Curated Styles
          </h2>
          <p className="mt-3 text-sm text-[#6B7280] dark:text-gray-400 sm:text-base">
            Shop by vibe. Find exactly what fits your rhythm.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:grid-rows-2 h-auto md:h-[600px]">
          {/* Item 1: Large (spans 2 cols, 2 rows) */}
          <Link href="/?q=hoodie" className="group relative overflow-hidden rounded-3xl md:col-span-2 md:row-span-2 shadow-sm border border-gray-100 dark:border-gray-800">
            <Image 
              src="/images/hoodie.png"
              alt="Stealth Mode"
              fill
              className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <span className="mb-3 inline-flex items-center rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white w-fit border border-white/10">
                Trending
              </span>
              <h3 className="text-3xl font-bold text-white mb-2">Stealth Mode</h3>
              <p className="text-gray-300 text-sm mb-5 max-w-sm">Command the shadows with our all-black techwear essentials. Built for those who move unseen.</p>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-[#E60000] transition-colors">
                Shop Collection <ArrowRight size={16} />
              </span>
            </div>
          </Link>

          {/* Item 2: Medium (spans 2 cols, 1 row) */}
          <Link href="/?q=backpack" className="group relative overflow-hidden rounded-3xl md:col-span-2 md:row-span-1 shadow-sm border border-gray-100 dark:border-gray-800">
            <Image 
              src="/images/bag.png"
              alt="Campus Essentials"
              fill
              className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />
            <div className="absolute inset-0 p-6 flex flex-col justify-end">
              <h3 className="text-2xl font-bold text-white mb-2">Campus Essentials</h3>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-[#E60000] transition-colors">
                Shop Bags & Gear <ArrowRight size={16} />
              </span>
            </div>
          </Link>

          {/* Item 3: Small (spans 1 col, 1 row) */}
          <Link href="/?q=smartwatch" className="group relative overflow-hidden rounded-3xl md:col-span-1 md:row-span-1 shadow-sm border border-gray-100 dark:border-gray-800 bg-gray-100">
            <Image 
              src="/images/smartwatch.png"
              alt="Tech Accessories"
              fill
              className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />
            <div className="absolute inset-0 p-6 flex flex-col justify-end">
              <h3 className="text-xl font-bold text-white mb-2">Smart Tech</h3>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-[#E60000] transition-colors">
                Explore <ArrowRight size={16} />
              </span>
            </div>
          </Link>

          {/* Item 4: Small (spans 1 col, 1 row) CTA block */}
          <Link href="#products" className="group relative overflow-hidden rounded-3xl md:col-span-1 md:row-span-1 shadow-sm border border-gray-100 dark:border-gray-800 bg-[#E60000] flex flex-col justify-center items-center text-center p-6">
            <div className="absolute inset-0 bg-gradient-to-br from-[#E60000] to-[#CC0000] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-white mb-4">View All<br/>Collections</h3>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#E60000] group-hover:scale-110 shadow-xl transition-transform">
                <ArrowRight size={20} strokeWidth={2.5} />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
