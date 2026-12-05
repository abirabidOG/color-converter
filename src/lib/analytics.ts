// Google Analytics 4 Integration & Event Tracker for Color Converter

export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_ID || "G-ZF1FSM8N07";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(action: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    if (process.env.NODE_ENV === "development") {
      console.log(`[GA4 Event]: ${action}`, params);
    }
    return;
  }

  try {
    window.gtag("event", action, params);
  } catch (error) {
    console.error("Failed to send GA4 event", error);
  }
}

/**
 * Fired on each color conversion
 */
export function trackColorConverted(params: {
  hex: string;
  inputFormat: "hex" | "rgb" | "hsl" | "picker" | "sample";
}) {
  trackEvent("color_converted", {
    color_hex: params.hex,
    input_format: params.inputFormat,
  });
}

/**
 * Fired on each copy (single format row, CSS variables block, or all values).
 * Easy to mark as a Key Event (Conversion) in GA4.
 */
export function trackCopyColor(params: {
  format: string;
  hex: string;
}) {
  trackEvent("copy_color", {
    event_category: "Conversion",
    event_label: `Copy ${params.format}`,
    value: 1,
    copied_format: params.format,
    color_hex: params.hex,
  });
}
