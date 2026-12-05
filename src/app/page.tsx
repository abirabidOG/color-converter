import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import ColorConverterTool from "@/components/ColorConverterTool";
import SeoSection from "@/components/SeoSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import { FAQS } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Color Converter — HEX, RGB, HSL, CMYK and OKLCH Converter Free",
  description:
    "Convert colours between HEX, RGB, HSL, CMYK and OKLCH free online. Copy any format in one click, no sign-up.",
  keywords: [
    "color converter",
    "hex to rgb converter",
    "rgb to hsl",
    "hex to cmyk",
    "hex to oklch",
    "oklch converter",
    "css color converter",
    "free color converter",
    "Abid Mahmud",
  ],
  authors: [{ name: "Abid Mahmud", url: "https://www.abidmahmud.cv" }],
  creator: "Abid Mahmud",
  publisher: "Color Converter",
  metadataBase: new URL("https://tools.abidmahmud.cv"),
  alternates: {
    canonical: "/color-converter",
  },
  openGraph: {
    title: "Color Converter — HEX, RGB, HSL, CMYK and OKLCH Converter Free",
    description:
      "Convert colours between HEX, RGB, HSL, CMYK and OKLCH free online. Copy any format in one click, no sign-up.",
    url: "https://tools.abidmahmud.cv/color-converter",
    siteName: "Color Converter",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Color Converter — HEX, RGB, HSL, CMYK and OKLCH Converter Free",
    description:
      "Convert any colour between HEX, RGB, HSL, CMYK and OKLCH in one click. Free, no sign-up.",
    creator: "@abidmahmud",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function HomePage() {
  const jsonLdFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const jsonLdApp = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Color Converter — HEX, RGB, HSL, CMYK and OKLCH Converter Free",
    url: "https://tools.abidmahmud.cv/color-converter",
    applicationCategory: "DesignApplication",
    operatingSystem: "All (Browser-based)",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description:
      "Convert any colour between HEX, RGB, HSL, CMYK and OKLCH in one click. Free, no sign-up.",
    browserRequirements: "Requires modern web browser with JavaScript enabled.",
    author: {
      "@type": "Person",
      name: "Abid Mahmud",
      url: "https://www.abidmahmud.cv",
      jobTitle: "Brand Identity Designer",
    },
  };

  return (
    <div className="min-h-screen bg-white text-[#0B0B0D] flex flex-col justify-between selection:bg-[#EBF7F5] selection:text-[#1F8C7F] overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdApp) }}
      />

      <Header />

      <main className="flex-1 pt-24 sm:pt-28 md:pt-32">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 mb-4 sm:mb-6 flex items-center justify-between gap-2">
          <a
            href="https://tools.abidmahmud.cv/"
            className="inline-flex items-center gap-2 rounded-full border border-[#E5E1D6] bg-[#F4F2EC] px-4 py-2 font-mono text-xs font-semibold text-[#0B0B0D] transition-colors hover:border-[#1F8C7F] hover:bg-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Free Tools</span>
          </a>

          <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#4F4E55]">
            <span className="h-2 w-2 rounded-full bg-[#1F8C7F]" aria-hidden="true" />
            <span>100% Client-Side Ready</span>
          </span>
        </div>

        <div className="pt-2 sm:pt-4 pb-8 sm:pb-10 text-center max-w-4xl mx-auto px-4 sm:px-6 space-y-4">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#0B0B0D]">
            Free Color Converter
          </h1>

          <p className="text-sm sm:text-lg md:text-xl text-[#4F4E55] max-w-2xl mx-auto font-medium leading-relaxed">
            Convert any colour between HEX, RGB, HSL, CMYK and OKLCH in one click. Free, no sign-up.
          </p>
        </div>

        <ColorConverterTool />

        <SeoSection />

        <FaqSection />
      </main>

      <Footer />
    </div>
  );
}
