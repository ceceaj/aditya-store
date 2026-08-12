"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ShoppingBag,
  Shield,
  Truck,
  RotateCcw,
  Check,
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import toast from "react-hot-toast";

/* ══════════════════════════════════════════════════════════════
   Product Type & Dummy Data
   (Mirrors the same 16 products used on the landing page)
   ══════════════════════════════════════════════════════════════ */
interface Product {
  id: number;
  name: string;
  category: "Fashion" | "Gadgets" | "Essentials";
  price: number;
  image: string;
  description: string;
}

const PRODUCTS: Product[] = [
  // ── Fashion ──────────────────────────────────────────────
  {
    id: 1,
    name: "Crimson Bomber Jacket",
    category: "Fashion",
    price: 750_000,
    image: "/images/jacket.png",
    description:
      "Engineered with a water-resistant nano-coated shell, the Crimson Bomber delivers military-grade durability wrapped in streetwear aesthetics. The internal thermal-regulating liner adapts to your body heat, keeping you comfortable from lecture halls to late-night rides. Bold enough to stand out, technical enough to perform.",
  },
  {
    id: 2,
    name: "Stealth Hoodie",
    category: "Fashion",
    price: 450_000,
    image: "/images/hoodie.png",
    description:
      "Cut from heavyweight 380gsm organic cotton fleece, the Stealth Hoodie features a hidden zippered pocket and reinforced kangaroo pouch for your essentials. The oversized hood with adjustable drawcords shields you from wind and rain without compromising visibility. Minimal branding, maximum presence.",
  },
  {
    id: 3,
    name: "Minimalist Tee",
    category: "Fashion",
    price: 185_000,
    image: "/images/tshirt.png",
    description:
      "Crafted from Supima cotton with a silky hand-feel, this tee is the foundation of every techwear wardrobe. Its relaxed-fit silhouette drapes effortlessly while the reinforced collar resists stretching wash after wash. Simple by design, exceptional by construction.",
  },
  {
    id: 4,
    name: "Tactical Cargo Pants",
    category: "Fashion",
    price: 520_000,
    image: "/images/pants.png",
    description:
      "Built with 4-way stretch ripstop fabric and articulated knee darts, these cargos move with you through every terrain. Six strategically placed pockets — including two hidden security compartments — keep your gear organized and accessible. The tapered ankle with snap closures completes the silhouette.",
  },
  {
    id: 5,
    name: "Urban Runner Sneakers",
    category: "Fashion",
    price: 890_000,
    image: "/images/shoes.png",
    description:
      "Featuring a responsive EVA midsole and breathable knit upper with heat-welded structural overlays, these runners handle both sprint sessions and all-day campus wear. The anti-slip rubber outsole grips wet surfaces with confidence. Designed for those who refuse to slow down.",
  },
  {
    id: 6,
    name: "Stealth Ankle Socks",
    category: "Fashion",
    price: 65_000,
    image: "/images/shock.png",
    description:
      "Woven with anti-microbial silver-ion fibers and targeted arch compression, these ankle socks eliminate odor and reduce fatigue during long days. The seamless toe construction prevents irritation, while the silicone heel grip ensures they never slip. An invisible upgrade to your daily carry.",
  },

  // ── Gadgets ──────────────────────────────────────────────
  {
    id: 7,
    name: "Visionary Smartwatch",
    category: "Gadgets",
    price: 1_250_000,
    image: "/images/smartwatch.png",
    description:
      "Equipped with a sunlight-readable AMOLED display and 14-day battery life, the Visionary tracks heart rate, SpO2, and sleep stages with medical-grade precision. Its titanium alloy case withstands 5ATM water pressure while weighing just 32 grams. The companion app syncs seamlessly across all your devices.",
  },
  {
    id: 8,
    name: "ANC Earbuds Pro",
    category: "Gadgets",
    price: 680_000,
    image: "/images/earbud.png",
    description:
      "Powered by hybrid active noise cancellation with six built-in microphones, these earbuds erase up to 40dB of ambient noise for total immersion. Custom-tuned 10mm dynamic drivers deliver studio-quality sound across the full frequency spectrum. IPX5 sweat-resistance means they handle workouts as well as workdays.",
  },
  {
    id: 9,
    name: "Lumina Powerbank",
    category: "Gadgets",
    price: 350_000,
    image: "/images/powerbank.png",
    description:
      "Packing 20,000mAh into a CNC-machined aluminum body thinner than most smartphones, the Lumina charges three devices simultaneously via USB-C PD and dual USB-A ports. The integrated LED indicator shows remaining capacity at a glance. Fast enough to fully charge your laptop in under two hours.",
  },
  {
    id: 10,
    name: "Tech-Shield Laptop Sleeve",
    category: "Gadgets",
    price: 285_000,
    image: "/images/bagtop.png",
    description:
      "Lined with 360° shock-absorbing memory foam and wrapped in water-repellent ballistic nylon, this sleeve guards laptops up to 15.6 inches from drops, spills, and scratches. The magnetic closure opens silently in lectures, while the exterior pocket stores your charger and cables. Protection that travels as light as you do.",
  },
  {
    id: 11,
    name: "Nova Smart Glasses",
    category: "Gadgets",
    price: 2_100_000,
    image: "/images/glasses.png",
    description:
      "Featuring open-ear directional speakers and a 12MP ultra-wide camera, the Nova lets you capture POV content and take calls without earbuds. UV400-certified lenses protect your eyes while the lightweight titanium frame disappears on your face. Voice-activated AI assistant integration keeps your hands free and your mind ahead.",
  },

  // ── Essentials ───────────────────────────────────────────
  {
    id: 12,
    name: "Anti-Theft Backpack",
    category: "Essentials",
    price: 560_000,
    image: "/images/bag.png",
    description:
      "Constructed with slash-proof fabric and lockable YKK zippers, this backpack features a hidden rear-access laptop compartment that sits flush against your back. The integrated USB charging port connects to your powerbank inside, while RFID-blocking pockets shield your cards from digital pickpockets. Urban armor for everything you carry.",
  },
  {
    id: 13,
    name: "Thermal Tumbler",
    category: "Essentials",
    price: 195_000,
    image: "/images/tumbler.png",
    description:
      "Double-wall vacuum insulation keeps drinks hot for 12 hours or cold for 24 hours, sealed by a leak-proof flip-top lid with one-handed operation. The 18/8 stainless steel interior resists flavor transfer and staining, maintaining purity sip after sip. Its slim-profile base fits standard car and bike cup holders.",
  },
  {
    id: 14,
    name: "Pocket Umbrella",
    category: "Essentials",
    price: 120_000,
    image: "/images/umberella.png",
    description:
      "Folding down to just 17cm, this windproof compact umbrella deploys in one press with its automatic open-close mechanism. The Teflon-coated canopy sheds water instantly and dries three times faster than conventional umbrellas. Reinforced fiberglass ribs flex without inverting in gusts up to 60km/h.",
  },
  {
    id: 15,
    name: "Identity Lanyard",
    category: "Essentials",
    price: 85_000,
    image: "/images/lanyard.png",
    description:
      "Woven from premium seatbelt-grade nylon with a breakaway safety clasp, this lanyard holds your ID, access cards, and keys with confidence. The detachable swivel hook lets you switch between cards and USB drives effortlessly. Subtle embossed branding marks it as distinctly ADITYA.",
  },
  {
    id: 16,
    name: "RFID Shield Wallet",
    category: "Essentials",
    price: 275_000,
    image: "/images/notebook.png",
    description:
      "Slim-profile bifold constructed from full-grain leather with an embedded RFID-blocking layer that shields contactless cards from unauthorized scanning. Six card slots, a micro-pocket for SIM or MicroSD, and a quick-access ID window — all in a package thinner than 10mm. Security you can feel every time you reach for it.",
  },
];

/* ── IDR price formatter ───────────────────────────────────── */
function formatIDR(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

/* ══════════════════════════════════════════════════════════════
   Dynamic Product Detail Page
   Route: /product/[id]
   ══════════════════════════════════════════════════════════════ */
export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  /* Unwrap the async params using React.use() (client component) */
  const { id } = use(params);
  const product = PRODUCTS.find((p) => p.id === Number(id));

  /* ── Cart integration ────────────────────────────────────── */
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    // Trigger premium toast
    toast.success("Added to your Vanguard Cart!");
    
    // Visual feedback: swap button text for 1.5 seconds
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  /* ── 404: Product not found ──────────────────────────────── */
  if (!product) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6">
        <div className="text-center animate-fade-in-up">
          {/* Large 404 indicator */}
          <p className="text-8xl font-black text-[#F3F4F6]">404</p>
          <h1 className="mt-4 text-2xl font-bold text-[#111827]">
            Product Not Found
          </h1>
          <p className="mt-2 text-sm text-[#6B7280]">
            The item you&apos;re looking for doesn&apos;t exist or has been
            removed from our collection.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#E60000] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-red-500/25 transition-all duration-300 hover:bg-[#CC0000] hover:shadow-xl active:scale-[0.97]"
          >
            <ArrowLeft size={16} strokeWidth={1.5} />
            Back to Store
          </Link>
        </div>
      </main>
    );
  }

  /* ── Product detail UI ───────────────────────────────────── */
  return (
    <main className="min-h-screen bg-white pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* ── Back link ──────────────────────────────────── */}
        <Link
          href="/"
          className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#6B7280] transition-colors duration-200 hover:text-[#111827]"
        >
          <ArrowLeft
            size={16}
            strokeWidth={1.5}
            className="transition-transform duration-200 group-hover:-translate-x-1"
          />
          Back to Store
        </Link>

        {/* ── 2-column layout ────────────────────────────── */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
          {/* ── Left: Product Image ──────────────────────── */}
          <div className="animate-fade-in-up">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-gray-50">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* ── Right: Product Details ────────────────────── */}
          <div className="flex flex-col justify-center animate-fade-in-up [animation-delay:0.15s]">
            {/* Category */}
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6B7280]">
              {product.category}
            </span>

            {/* Name */}
            <h1 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-4xl lg:text-5xl">
              {product.name}
            </h1>

            {/* Price */}
            <p className="mt-4 text-2xl font-bold text-[#E60000] sm:text-3xl">
              {formatIDR(product.price)}
            </p>

            {/* Divider */}
            <div className="my-6 h-px w-full bg-[#F3F4F6]" />

            {/* Description */}
            <p className="text-base leading-relaxed text-[#6B7280]">
              {product.description}
            </p>

            {/* CTA Button — swaps to "Added!" on click */}
            <button
              onClick={handleAddToCart}
              disabled={added}
              className={`mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-full px-8 py-4 text-sm font-semibold shadow-lg transition-all duration-300 active:scale-[0.97] sm:w-auto sm:px-12 ${
                added
                  ? "bg-emerald-500 text-white shadow-emerald-500/25 cursor-default"
                  : "bg-[#E60000] text-white shadow-red-500/25 hover:bg-[#CC0000] hover:shadow-xl hover:shadow-red-500/30"
              }`}
            >
              {added ? (
                <>
                  <Check size={18} strokeWidth={1.5} />
                  Added!
                </>
              ) : (
                <>
                  <ShoppingBag size={18} strokeWidth={1.5} />
                  Add to Cart
                </>
              )}
            </button>

            {/* Trust badges */}
            <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-[#6B7280]">
              <span className="inline-flex items-center gap-1.5">
                <Truck size={14} strokeWidth={1.5} />
                Free Shipping
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Shield size={14} strokeWidth={1.5} />
                1-Year Warranty
              </span>
              <span className="inline-flex items-center gap-1.5">
                <RotateCcw size={14} strokeWidth={1.5} />
                30-Day Returns
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
