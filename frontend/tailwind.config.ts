import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Palette after the Landing Health-inspired restyle: deep navy ink, white and pale blue-grey surfaces,
      // one warm orange accent for calls to action, and a quiet blue for data marks. Contrast notes are on white.
      colors: {
        ink: { DEFAULT: "#0c0e32", muted: "#494a65", faint: "#5d5f7a" }, // 18.7:1, 8.6:1, 6.2:1
        // Orange accent. 500 is the CTA fill and carries ink text (5.7:1), never white. 600+ are safe as text on white.
        brand: {
          50: "#fdf3ee",
          100: "#fbe4d7",
          200: "#f7c6ab",
          300: "#f3a57e",
          400: "#f07a45",
          500: "#ea652b",
          600: "#c4501d", // 4.65:1
          700: "#a4471e", // 6.0:1
          800: "#7f3716",
        },
        // Pale blue-grey used for tinted sections, secondary buttons and selected rows.
        tint: { DEFAULT: "#eef5f9", strong: "#dcebf4" },
        signal: { DEFAULT: "#3f6fd1", soft: "#dce6f8" }, // quiet blue for charts and progress marks (4.8:1)
        surface: { DEFAULT: "#ffffff", page: "#ffffff", sunken: "#eef5f9" },
        line: { DEFAULT: "#e2e2e8", field: "#85869b" }, // field = 3.6:1 on white (WCAG 1.4.11)
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
      // Crisper corners than the first redesign: small radii on controls, larger only on sections and dialogs.
      borderRadius: { md: "0.25rem", lg: "0.375rem", xl: "0.75rem", "2xl": "1rem", "3xl": "2rem" },
      boxShadow: {
        card: "0 1px 2px rgb(12 14 50 / 0.04)",
        pop: "0 2px 6px rgb(12 14 50 / 0.06), 0 16px 40px -12px rgb(12 14 50 / 0.18)",
      },
      letterSpacing: { tightest: "-0.025em" },
      keyframes: {
        aurora: { from: { backgroundPosition: "50% 50%, 50% 50%" }, to: { backgroundPosition: "350% 50%, 350% 50%" } },
        shine: { "0%": { backgroundPosition: "100% 0" }, "100%": { backgroundPosition: "-100% 0" } },
        "pop-in": { from: { opacity: "0", transform: "translateY(4px) scale(0.98)" }, to: { opacity: "1", transform: "none" } },
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        shimmer: { from: { backgroundPosition: "200% 0" }, to: { backgroundPosition: "-200% 0" } },
      },
      animation: {
        aurora: "aurora 60s linear infinite",
        shine: "shine 3s linear infinite",
        "pop-in": "pop-in 140ms ease-out", // no fill-mode: must not leave a transform behind
        "fade-in": "fade-in 200ms ease-out",
        shimmer: "shimmer 1.6s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
