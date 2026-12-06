import React from "react";
import { Monitor, Printer, Sparkles, ArrowRight, Palette, Contrast } from "lucide-react";

interface CrossLinkItem {
  id: string;
  href: string;
  title: string;
  cta: string;
  icon: "palette" | "contrast";
  isLive: boolean;
}

const CROSS_LINKS: CrossLinkItem[] = [
  {
    id: "palette-extractor",
    href: "https://tools.abidmahmud.cv/palette-extractor",
    title: "Got colours from a photo? Convert them here",
    cta: "Open Color Palette Extractor",
    icon: "palette",
    isLive: true,
  },
  {
    id: "contrast-checker",
    href: "https://tools.abidmahmud.cv/contrast-checker",
    title: "Check if your colour reads well? Try Contrast Checker",
    cta: "Open Contrast Checker",
    icon: "contrast",
    isLive: true,
  },
  {
    id: "color-shades",
    href: "https://tools.abidmahmud.cv/color-shades",
    title: "Need lighter and darker shades? Try Color Shades Generator",
    cta: "Open Color Shades Generator",
    icon: "palette",
    isLive: false,
  },
];

export default function SeoSection() {
  const visibleLinks = CROSS_LINKS.filter((item) => item.isLive);

  return (
    <section className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-16">
      {/* SECTION 1: H2 One colour, every format your printer and your website need */}
      <div className="rounded-2xl bg-[#F4F2EC] border border-[#E5E1D6] p-6 sm:p-10 space-y-6">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#1F8C7F] border border-[#E5E1D6]">
            <span>Web, Design &amp; Print Ready</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B0B0D]">
            One colour, every format your printer and your website need
          </h2>
          <p className="text-sm sm:text-base text-[#4F4E55] leading-relaxed">
            Design tools, CSS stylesheets, brand guidelines, and print vendors rarely speak the same
            color language. Paste a single HEX, RGB, or HSL code once and immediately copy the exact
            equivalent in HEX, RGB, HSL, HSV, CMYK, and OKLCH—or export a ready <code className="font-mono text-[#0B0B0D]">:root</code> CSS variables block.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-white border border-[#E5E1D6] p-5 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1F8C7F]">
              Flexible Input
            </p>
            <p className="text-sm font-bold text-[#0B0B0D]">HEX, RGB or HSL</p>
            <p className="text-xs text-[#4F4E55] leading-relaxed">
              Type or paste HEX with or without #, an rgb(...) string, or an hsl(...) code—or pick visually.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[#E5E1D6] p-5 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1F8C7F]">
              All 6 Formats
            </p>
            <p className="text-sm font-bold text-[#0B0B0D]">1-Click Row Copy</p>
            <p className="text-xs text-[#4F4E55] leading-relaxed">
              Sensibly rounded values across HEX, RGB, HSL, HSV, CMYK percents, and CSS Color 4 OKLCH.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[#E5E1D6] p-5 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1F8C7F]">
              Developer Ready
            </p>
            <p className="text-sm font-bold text-[#0B0B0D]">CSS Variables Export</p>
            <p className="text-xs text-[#4F4E55] leading-relaxed">
              Copy a complete :root declaration block or copy every format together in plain text.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 2: H2 Which colour format do I need? */}
      <div className="space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B0B0D]">
            Which colour format do I need?
          </h2>
          <p className="text-sm sm:text-base text-[#4F4E55] leading-relaxed">
            Use the format that matches where your brand color will appear.
          </p>
        </div>

        {/* 3 Short Points Required by Prompt */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-[#E5E1D6] bg-white p-6 space-y-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EBF7F5] text-[#1F8C7F]">
              <Monitor className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-[#0B0B0D]">
              HEX and RGB for screens
            </h3>
            <p className="text-xs font-mono font-semibold text-[#1F8C7F]">
              #5846F6 • rgb(88, 70, 246)
            </p>
            <p className="text-xs sm:text-sm text-[#4F4E55] leading-relaxed">
              The standard universal formats for websites, Figma files, UI components, social graphics, and digital presentations.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5E1D6] bg-white p-6 space-y-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EBF7F5] text-[#1F8C7F]">
              <Printer className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-[#0B0B0D]">
              CMYK for print
            </h3>
            <p className="text-xs font-mono font-semibold text-[#1F8C7F]">
              cmyk(64%, 72%, 0%, 4%)
            </p>
            <p className="text-xs sm:text-sm text-[#4F4E55] leading-relaxed">
              Used for packaging, business cards, flyers, and merchandise inks—always confirm exact ink percentages with your print shop.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5E1D6] bg-white p-6 space-y-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EBF7F5] text-[#1F8C7F]">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-[#0B0B0D]">
              OKLCH for modern CSS
            </h3>
            <p className="text-xs font-mono font-semibold text-[#1F8C7F]">
              oklch(0.53 0.25 278.4)
            </p>
            <p className="text-xs sm:text-sm text-[#4F4E55] leading-relaxed">
              Perceptually uniform CSS Color 4 notation for Tailwind v4 and modern design systems with predictable lightness steps.
            </p>
          </div>
        </div>
      </div>

      {/* CROSS-LINKS */}
      {visibleLinks.length > 0 && (
        <div className="space-y-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#4F4E55] text-center">
            More Free Color Tools
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-[#E5E1D6] bg-[#F4F2EC] hover:bg-[#EBF7F5] hover:border-[#1F8C7F]/40 p-5 flex flex-col justify-between gap-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F8C7F]"
              >
                <div className="space-y-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#1F8C7F] border border-[#E5E1D6]">
                    {link.icon === "contrast" ? (
                      <Contrast className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Palette className="h-4 w-4" aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-[#0B0B0D] group-hover:text-[#1F8C7F] transition-colors">
                    {link.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1F8C7F]">
                  <span>{link.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
