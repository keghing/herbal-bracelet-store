import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import {
  getAllProducts,
  getBrand,
  getFilterOptions,
  buildWhatsAppUrl,
  productInPriceBucket
} from "../lib/products";

export async function getStaticProps() {
  return {
    props: {
      products: getAllProducts(),
      brand: getBrand(),
      filters: getFilterOptions(),
      whatsappUrl: buildWhatsAppUrl()
    }
  };
}

export default function Home({ products, brand, filters, whatsappUrl }) {
  const reduceMotion = useReducedMotion();
  const [mood, setMood] = useState(null);
  const [herb, setHerb] = useState("");
  const [bucketId, setBucketId] = useState("");

  const activeBucket = filters.priceBuckets.find((b) => b.id === bucketId);

  const visible = useMemo(() => {
    return products.filter((p) => {
      const moodOk = !mood || (p.moods || [p.mood]).includes(mood);
      const herbOk = !herb || p.herbType === herb;
      const priceOk = productInPriceBucket(p, activeBucket);
      return moodOk && herbOk && priceOk;
    });
  }, [products, mood, herb, activeBucket]);

  const hasFilters = mood || herb || bucketId;
  const clearAll = () => {
    setMood(null);
    setHerb("");
    setBucketId("");
  };

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.08, delayChildren: 0.05 }
    }
  };
  const item = {
    hidden: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.165, 0.84, 0.44, 1] }
    }
  };

  return (
    <>
      <Head>
        <title>{`${brand.name} · 草本药香手串`}</title>
        <meta
          name="description"
          content="卿宝阁草本药香手串精选：天然药香，淡雅安神，随身静心。"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <TopBar brand={brand} whatsappUrl={whatsappUrl} />

      <main className="mx-auto w-full max-w-catalog px-5 md:px-8">
        {/* Masthead — quiet, no eyebrow, no numbered marker */}
        <header className="pt-10 pb-8 md:pt-16 md:pb-12">
          <h1 className="text-balance font-serif text-[clamp(2rem,5vw,3.25rem)] font-medium leading-[1.12] tracking-tightish text-ink">
            药香手串 · 精选
          </h1>
          <p className="mt-3 max-w-prose text-[15px] leading-7 text-muted md:text-base">
            以中草药入香，气息淡雅而不张扬。每一串都可先咨询、再决定，
            <span className="whitespace-nowrap">经 WhatsApp 直接联系。</span>
          </p>
        </header>

        <FilterBar
          filters={filters}
          mood={mood}
          setMood={setMood}
          herb={herb}
          setHerb={setHerb}
          bucketId={bucketId}
          setBucketId={setBucketId}
          hasFilters={hasFilters}
          clearAll={clearAll}
          count={visible.length}
        />

        {visible.length === 0 ? (
          <EmptyState onClear={clearAll} />
        ) : (
          <motion.ul
            key={`${mood}-${herb}-${bucketId}`}
            variants={container}
            initial="hidden"
            animate="show"
            className="mt-8 grid list-none grid-cols-2 gap-x-4 gap-y-9 p-0 md:grid-cols-3 md:gap-x-6 md:gap-y-12 lg:grid-cols-4"
          >
            {visible.map((product) => (
              <motion.li key={product.id} variants={item}>
                <ProductCard product={product} />
              </motion.li>
            ))}
          </motion.ul>
        )}
      </main>

      <SiteFooter brand={brand} whatsappUrl={whatsappUrl} />
    </>
  );
}

function TopBar({ brand, whatsappUrl }) {
  return (
    <div className="sticky top-0 z-30 border-b border-line/70 bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-catalog items-center justify-between px-5 py-3.5 md:px-8">
        <Link
          href="/"
          className="font-serif text-xl font-medium tracking-tightish text-ink transition-opacity hover:opacity-70 md:text-2xl"
        >
          {brand.name}
        </Link>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-clay"
        >
          <MessageCircle size={16} strokeWidth={1.75} />
          <span className="hidden sm:inline">WhatsApp 咨询</span>
          <span className="sm:hidden">咨询</span>
        </a>
      </div>
    </div>
  );
}

function FilterBar({
  filters,
  mood,
  setMood,
  herb,
  setHerb,
  bucketId,
  setBucketId,
  hasFilters,
  clearAll,
  count
}) {
  return (
    <section aria-label="筛选" className="border-y border-line py-4">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-3">
        {/* Mood chips — the primary, brand-relevant filter */}
        <div className="-mx-1 flex items-center gap-2 overflow-x-auto px-1">
          <Chip active={!mood} onClick={() => setMood(null)}>
            全部
          </Chip>
          {filters.moods.map((m) => (
            <Chip key={m} active={mood === m} onClick={() => setMood(m)}>
              {m}
            </Chip>
          ))}
        </div>

        <span className="hidden h-5 w-px bg-line md:inline-block" />

        {/* Herb type + price — quieter secondary controls */}
        <div className="flex items-center gap-2">
          <Select
            label="材质"
            value={herb}
            onChange={setHerb}
            options={filters.herbTypes.map((h) => ({ value: h, label: h }))}
            allLabel="所有材质"
          />
          <Select
            label="价格"
            value={bucketId}
            onChange={setBucketId}
            options={filters.priceBuckets.map((b) => ({
              value: b.id,
              label: b.label
            }))}
            allLabel="所有价格"
          />
        </div>

        <div className="ml-auto flex items-center gap-3 text-sm text-muted">
          <span>{count} 款</span>
          {hasFilters && (
            <button
              onClick={clearAll}
              className="font-medium text-clay underline-offset-4 transition-colors hover:text-clay-deep hover:underline"
            >
              清除
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function Chip({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
        active
          ? "border-ink bg-ink text-canvas"
          : "border-line bg-surface text-ink hover:border-ink/40"
      }`}
    >
      {children}
    </button>
  );
}

function Select({ label, value, onChange, options, allLabel }) {
  return (
    <label className="relative inline-flex items-center">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`cursor-pointer appearance-none rounded-full border border-line bg-surface py-1.5 pl-4 pr-8 text-sm font-medium transition-colors hover:border-ink/40 focus:border-ink focus:outline-none ${
          value ? "text-ink" : "text-muted"
        }`}
      >
        <option value="">{allLabel}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        className="pointer-events-none absolute right-3 h-3 w-3 text-muted"
      >
        <path
          d="M2.5 4.5 6 8l3.5-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </label>
  );
}

function ProductCard({ product }) {
  return (
    <Link href={`/product/${product.id}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-line bg-surface transition-shadow duration-300 group-hover:shadow-lift">
        <Image
          src={product.images[0]}
          alt={`${product.name} 药香手串`}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 300px"
          className="object-cover transition-transform duration-[900ms] ease-out-quart group-hover:scale-[1.04]"
        />
        {!product.available && (
          <span className="absolute left-3 top-3 rounded-full bg-canvas/90 px-2.5 py-1 text-xs font-medium text-muted backdrop-blur">
            暂时缺货
          </span>
        )}
      </div>
      <div className="mt-3.5">
        <h2 className="font-serif text-lg font-medium leading-snug text-ink">
          {product.name}
        </h2>
        <p className="mt-0.5 text-sm text-muted">{product.materialName}</p>
        <p className="mt-1.5 text-[15px] font-medium text-ink">
          {product.currency} {product.price}
        </p>
      </div>
    </Link>
  );
}

function EmptyState({ onClear }) {
  return (
    <div className="mt-8 flex flex-col items-center gap-4 rounded-xl border border-dashed border-line py-20 text-center">
      <p className="text-[15px] text-muted">没有符合筛选条件的手串。</p>
      <button
        onClick={onClear}
        className="rounded-full border border-ink px-5 py-2 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-canvas"
      >
        查看全部
      </button>
    </div>
  );
}

function SiteFooter({ brand, whatsappUrl }) {
  return (
    <footer className="mt-20 border-t border-line md:mt-28">
      <div className="mx-auto flex w-full max-w-catalog flex-col gap-4 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="font-serif text-lg font-medium text-ink">{brand.name}</p>
          <p className="mt-1 text-sm text-muted">草本药香手串 · 全马配送</p>
        </div>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-fit items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-clay"
        >
          <MessageCircle size={16} strokeWidth={1.75} /> WhatsApp 咨询
        </a>
      </div>
    </footer>
  );
}
