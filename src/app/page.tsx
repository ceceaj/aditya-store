import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      {/* ── Sticky navigation bar ──────────────────────── */}
      <Navbar />

      {/* ── Main content ───────────────────────────────── */}
      <main className="flex-1">
        {/* Hero: 2-column split layout */}
        <HeroSection />

        {/* Product catalogue with category filter */}
        <ProductGrid />
      </main>

      {/* ── Footer with brand philosophy ───────────────── */}
      <Footer />
    </>
  );
}
