/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./pages/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // "The Quiet Gallery" palette — see DESIGN.md. Pure-white ground,
        // near-black warm ink, one herbal-clay accent (used on ≤10% of any
        // screen: the CTA, active links, category tags).
        canvas: "oklch(1 0 0)",
        surface: "oklch(0.975 0.004 60)",
        ink: "oklch(0.22 0.008 50)",
        muted: "oklch(0.52 0.01 50)",
        line: "oklch(0.90 0.005 60)",
        clay: "oklch(0.51 0.12 38)",
        "clay-deep": "oklch(0.45 0.115 38)",
        "clay-tint": "oklch(0.95 0.025 45)"
      },
      fontFamily: {
        // System font stacks — no web fonts. High-quality CJK serifs and sans
        // ship on every modern device; this keeps the CSS small and the load
        // instant for a mobile-first audience.
        serif: [
          "Songti SC",
          "STSong",
          "Source Han Serif SC",
          "Noto Serif CJK SC",
          "SimSun",
          "Georgia",
          "serif"
        ],
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "PingFang SC",
          "Hiragino Sans GB",
          "Noto Sans CJK SC",
          "Microsoft YaHei",
          "sans-serif"
        ]
      },
      letterSpacing: {
        tightish: "-0.01em"
      },
      boxShadow: {
        // The only shadow in the system — a soft hover lift, never at rest.
        lift: "0 12px 32px oklch(0.22 0.008 50 / 0.10)"
      },
      transitionTimingFunction: {
        "out-quart": "cubic-bezier(0.165, 0.84, 0.44, 1)"
      },
      maxWidth: {
        catalog: "1240px",
        prose: "68ch"
      }
    }
  },
  plugins: []
};
