import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, MessageCircle, Sparkles, Truck } from "lucide-react";
import {
  getAllProducts,
  getProductBySlug,
  getBrand,
  buildWhatsAppUrl
} from "../../lib/products";

export async function getStaticPaths() {
  return {
    paths: getAllProducts().map((p) => ({ params: { slug: p.id } })),
    fallback: false
  };
}

export async function getStaticProps({ params }) {
  const product = getProductBySlug(params.slug);
  if (!product) return { notFound: true };
  return {
    props: {
      product,
      brand: getBrand(),
      whatsappUrl: buildWhatsAppUrl(product)
    }
  };
}

export default function ProductPage({ product, brand, whatsappUrl }) {
  return (
    <>
      <Head>
        <title>{`${product.name} · ${brand.name}`}</title>
        <meta
          name="description"
          content={`${product.name}（${product.materialName}）— ${product.description}`}
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Slim top bar, matching the catalog */}
      <div className="sticky top-0 z-30 border-b border-line/70 bg-canvas/85 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-catalog items-center justify-between px-5 py-3.5 md:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-clay"
          >
            <ArrowLeft size={16} strokeWidth={1.75} /> 返回目录
          </Link>
          <Link
            href="/"
            className="font-serif text-xl font-medium tracking-tightish text-ink transition-opacity hover:opacity-70"
          >
            {brand.name}
          </Link>
        </div>
      </div>

      <main className="mx-auto w-full max-w-catalog px-5 py-8 md:px-8 md:py-14">
        <div className="grid gap-8 md:grid-cols-[1.05fr_0.95fr] md:gap-14">
          <Gallery images={product.images} name={product.name} />

          <div className="flex flex-col md:pt-2">
            <div className="flex flex-wrap gap-2">
              {(product.moods || [product.mood]).map((m) => (
                <Tag key={m}>{m}</Tag>
              ))}
              <Tag>{product.herbType}</Tag>
            </div>

            <h1 className="mt-5 text-balance font-serif text-[clamp(2.1rem,6vw,3.25rem)] font-medium leading-[1.1] tracking-tightish text-ink">
              {product.name}
            </h1>
            <p className="mt-2 text-base text-muted">{product.materialName}</p>

            <p className="mt-5 max-w-prose text-[15px] leading-8 text-ink/85 md:text-base">
              {product.description}
            </p>

            {product.formula && (
              <dl className="mt-6 border-t border-line pt-5">
                <dt className="text-sm font-medium text-muted">配方</dt>
                <dd className="mt-1 text-[15px] leading-7 text-ink">
                  {product.formula}
                </dd>
              </dl>
            )}

            <div className="mt-7 flex items-end gap-4">
              <span className="font-serif text-3xl font-medium text-ink">
                {product.currency} {product.price}
              </span>
              {!product.available && (
                <span className="mb-1 text-sm text-muted">暂时缺货</span>
              )}
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-md bg-clay px-8 text-base font-semibold text-canvas transition-colors duration-200 hover:bg-clay-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay sm:w-auto"
            >
              <MessageCircle size={19} strokeWidth={2} /> WhatsApp 咨询这一串
            </a>

            <ul className="mt-7 grid list-none gap-3 p-0 text-sm text-muted">
              <li className="flex items-center gap-2.5">
                <Sparkles size={16} strokeWidth={1.75} className="text-clay" />
                天然草本入香，淡雅不刺鼻，可先咨询再决定。
              </li>
              <li className="flex items-center gap-2.5">
                <Truck size={16} strokeWidth={1.75} className="text-clay" />
                全马配送，附收纳盒与保存说明。
              </li>
            </ul>
          </div>
        </div>
      </main>
    </>
  );
}

function Gallery({ images, name }) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  return (
    <div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={index}
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={images[index]}
              alt={`${name} — 第 ${index + 1} 张`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 620px"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex gap-3">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setIndex(i)}
              aria-label={`查看第 ${i + 1} 张`}
              aria-current={i === index}
              className={`relative aspect-square w-16 shrink-0 overflow-hidden rounded-lg border transition-colors md:w-20 ${
                i === index ? "border-ink" : "border-line hover:border-ink/40"
              }`}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Tag({ children }) {
  return (
    <span className="rounded-md bg-clay-tint px-2.5 py-1 text-[13px] font-medium text-clay-deep">
      {children}
    </span>
  );
}
