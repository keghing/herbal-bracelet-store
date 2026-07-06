import "../styles/styles.css";

// No web fonts: the catalog is Chinese-first, and high-quality CJK serifs
// (Songti SC / Source Han Serif) and sans (PingFang SC / Noto Sans CJK) already
// ship on every Apple, Windows, and Android device. Loading Google's CJK fonts
// would inject 600+ @font-face rules (~575 KB of CSS) and megabytes of woff2 —
// the opposite of the calm, fast experience we want. Font stacks live in
// tailwind.config.js and styles.css.
export default function App({ Component, pageProps }) {
  return <Component {...pageProps} />;
}
