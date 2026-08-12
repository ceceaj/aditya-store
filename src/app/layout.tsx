import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "./components/ThemeProvider";
import { CartProvider } from "./context/CartContext";
import FloatingAIStylist from "./components/FloatingAIStylist";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "ADITYA | Rise Boldly. Shine Brighter.",
  description:
    "ADITYA is the catalyst for the modern student—equipping you with premium techwear, gadgets, and essentials to break boundaries and lead the way.",
  keywords: ["techwear", "modern lifestyle", "student gear", "premium fashion", "ADITYA"],
  openGraph: {
    title: "ADITYA | Rise Boldly. Shine Brighter.",
    description:
      "More than just gear. ADITYA equips you with the courage to break boundaries and the light to lead the way.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Suppress hydration warning on html tag as next-themes modifies attributes
    <html lang="en" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-inter)] bg-white text-gray-900 transition-colors duration-300 dark:bg-[#0a0a0a] dark:text-gray-100">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange={false}>
          <CartProvider>
            {children}
            <FloatingAIStylist />
            <Toaster 
              position="top-center" 
              toastOptions={{ 
                className: "bg-white text-gray-900 dark:bg-gray-900 dark:text-white border border-gray-100 dark:border-gray-800 shadow-xl rounded-2xl",
                success: {
                  iconTheme: { primary: "#E60000", secondary: "white" }
                }
              }} 
            />
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

