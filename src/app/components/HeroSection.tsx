import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white dark:bg-[#0a0a0a] transition-colors duration-300 pt-36">
      {/* Subtle background gradient accent */}
      <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-red-50 dark:from-red-900/20 to-transparent opacity-60 blur-3xl" />
      <div className="absolute -left-20 bottom-0 h-[300px] w-[300px] rounded-full bg-gradient-to-tr from-gray-100 dark:from-gray-900 to-transparent opacity-40 blur-3xl" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-10 px-6 pb-16 md:flex-row md:items-center md:gap-12 md:px-12 lg:gap-16 lg:pb-28">
        {/* ── Left: Text Column ──────────────────────── */}
        <div className="flex-1 text-center md:text-left animate-fade-in-up">
          {/* Eyebrow tag */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] dark:border-gray-800 bg-[#F9FAFB] dark:bg-gray-900 px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#E60000] animate-pulse" />
            <span className="text-xs font-semibold tracking-wider text-[#6B7280] dark:text-gray-400 uppercase">
              New Collection 2026
            </span>
          </div>

          <h1 className="mt-2 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#111827] dark:text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            Rise Boldly.
            <br />
            <span className="bg-gradient-to-r from-[#E60000] to-[#FF3333] bg-clip-text text-transparent">
              Shine Brighter.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-[#6B7280] dark:text-gray-400 md:mx-0 md:mt-6 md:text-lg">
            More than just gear. Aditya is the catalyst for the modern
            student—equipping you with the courage to break boundaries and the
            light to lead the way.
          </p>

          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row md:items-start">
            <a
              href="#products"
              className="group inline-flex items-center gap-2 rounded-full bg-[#E60000] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-500/25 transition-all duration-300 hover:bg-[#CC0000] hover:shadow-xl hover:shadow-red-500/30 hover:gap-3 active:scale-[0.97]"
            >
              Explore Collection
              <ArrowRight size={16} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#footer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#6B7280] dark:text-gray-400 transition-colors duration-200 hover:text-[#111827] dark:hover:text-gray-100"
            >
              Our Story
              <ArrowRight size={14} strokeWidth={1.5} />
            </a>
          </div>

          {/* Social proof */}
          <div className="mt-10 flex items-center justify-center gap-6 md:justify-start">
            <div className="text-center md:text-left">
              <p className="text-2xl font-bold text-[#111827] dark:text-white">2.9K+</p>
              <p className="text-xs text-[#6B7280] dark:text-gray-400">Happy Students</p>
            </div>
            <div className="h-8 w-px bg-[#E5E7EB] dark:bg-gray-800" />
            <div className="text-center md:text-left">
              <p className="text-2xl font-bold text-[#111827] dark:text-white">29+</p>
              <p className="text-xs text-[#6B7280] dark:text-gray-400">Products</p>
            </div>
            <div className="h-8 w-px bg-[#E5E7EB] dark:bg-gray-800" />
            <div className="text-center md:text-left">
              <p className="text-2xl font-bold text-[#111827] dark:text-white">4.9★</p>
              <p className="text-xs text-[#6B7280] dark:text-gray-400">Rating</p>
            </div>
          </div>
        </div>

        {/* ── Right: Image Column (visible on ALL breakpoints) ── */}
        <div className="relative w-full flex-1 animate-slide-in-right">
          <div className="relative mx-auto w-full max-h-[500px] overflow-hidden rounded-2xl bg-[#F3F4F6] dark:bg-gray-800/50">
            <Image
              src="/images/keche.png"
              alt="ADITYA modern techwear collection - stylish urban fashion"
              width={800}
              height={500}
              className="h-auto max-h-[500px] w-full rounded-2xl object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {/* Gradient overlay at bottom */}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/20 to-transparent rounded-b-2xl" />
          </div>
          {/* Floating accent badge */}
          <div className="absolute -bottom-4 left-2 rounded-2xl bg-white dark:bg-gray-900 border dark:border-gray-800 px-5 py-3 shadow-xl shadow-black/5 dark:shadow-black/50 sm:left-4 transition-colors">
            <p className="text-xs font-semibold text-[#6B7280] dark:text-gray-400 uppercase tracking-wider">Trending</p>
            <p className="text-sm font-bold text-[#111827] dark:text-white">Crimson Bomber</p>
            <p className="text-sm font-bold text-[#E60000]">Rp 750.000</p>
          </div>
        </div>
      </div>
    </section>
  );
}
