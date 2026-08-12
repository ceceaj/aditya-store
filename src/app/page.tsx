import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import BentoGrid from "./components/BentoGrid";
import ProductGrid from "./components/ProductGrid";
import TestimonialsNewsletter from "./components/TestimonialsNewsletter";
import Footer from "./components/Footer";

export default async function Home(props: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const q = typeof searchParams?.q === "string" ? searchParams.q : "";

  return (
    <>
      {/* ── Sticky navigation bar ──────────────────────── */}
      <Navbar />

      {/* ── Main content ───────────────────────────────── */}
      <main className="flex-1">
        {/* Hero: 2-column split layout */}
        <HeroSection />

        {/* ── Infinite Marquee ───────────────────────────── */}
        <div className="relative flex overflow-hidden bg-[#111827] dark:bg-white text-white dark:text-[#111827] py-4 border-y border-gray-800 dark:border-gray-200">
          <div className="animate-[marquee_20s_linear_infinite] flex items-center whitespace-nowrap min-w-max">
            {[...Array(6)].map((_, i) => (
              <span key={i} className="px-6 text-sm md:text-base font-bold tracking-[0.2em] uppercase flex items-center">
                RISE BOLDLY. SHINE BRIGHTER. 
                <span className="px-6 text-[#E60000]">⚡</span> 
                THE ADITYA VANGUARD 
                <span className="px-6 text-[#E60000]">⚡</span>
              </span>
            ))}
          </div>
        </div>

        {/* ── Bento Grid (Shop by Vibe) ────────────────── */}
        <BentoGrid />

        {/* Product catalogue with category filter */}
        <ProductGrid searchQuery={q} />

        {/* ── Testimonials & Newsletter ────────────────── */}
        <TestimonialsNewsletter />
      </main>

      {/* ── Footer with brand philosophy ───────────────── */}
      <Footer />
    </>
  );
}
