export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "What is the difference between HEX and RGB?",
    answer:
      "HEX and RGB represent the exact same sRGB screen color using different notation. RGB uses three decimal numbers from 0 to 255 for red, green, and blue (like rgb(88, 70, 246)), whereas HEX encodes those same three numbers as base-16 hexadecimal pairs (#5846F6).",
  },
  {
    question: "Why does my CMYK colour look different on screen?",
    answer:
      "Screens emit additive RGB light, while physical printers mix subtractive CMYK inks (cyan, magenta, yellow, black) onto paper. Bright neon or saturated screen colors often fall outside the ink gamut of standard four-color printing, so converted CMYK percentages are always an approximation—ask your printer for a physical proof or Pantone match.",
  },
  {
    question: "What is OKLCH?",
    answer:
      "OKLCH is a modern, perceptually uniform CSS Color Level 4 format defined by Lightness (0–1), Chroma (color intensity), and Hue angle (0–360°). Unlike HSL, two OKLCH colors with the same lightness value look truly equal in perceived brightness to the human eye.",
  },
  {
    question: "Can I convert from RGB instead of HEX?",
    answer:
      "Yes. Paste or type an rgb(...) value (for example rgb(255, 0, 0)), a comma-separated triplet (255, 0, 0), an hsl(...) value, or a 3- or 6-character HEX code with or without the leading # symbol.",
  },
  {
    question: "Is my colour uploaded anywhere?",
    answer:
      "No. Every conversion runs 100% client-side in your browser using pure JavaScript math. Nothing is sent to a server, stored in a database, or tracked behind any sign-up.",
  },
];
