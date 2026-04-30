import Head from "next/head";
import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Hand,
  HeartPulse,
  Leaf,
  MessageCircle,
  ShieldCheck,
  Truck
} from "lucide-react";
import data from "../data/data.json";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } }
};

const pains = [
  {
    title: "香水太刺鼻？",
    copy: "大马天气一热，工业香精混着汗味，进电梯真的会尴尬。"
  },
  {
    title: "压力大到爆？",
    copy: "Boss、家里、塞车一起压过来，你需要一个能让自己慢下来小出口。"
  },
  {
    title: "不想太普通？",
    copy: "满街饰品都差不多，这一串比较新中式，也比较有故事感。"
  }
];

const benefits = [
  {
    icon: Leaf,
    title: "闻得到的草本安定感",
    copy: "淡淡药草香，不冲鼻，不像香水那么 loud。靠近手腕时刚刚好。"
  },
  {
    icon: HeartPulse,
    title: "忙完一整天也能 Relax",
    copy: "回到车上、坐在办公桌前，闻一下那股清清的药香，整个人 steady 一点。"
  },
  {
    icon: Hand,
    title: "传统工艺，不是普通饰品",
    copy: "TCM 材料需要熟化时间，珠体温润，越戴越有属于你的气息。"
  }
];

const stack = [
  ["药香手串一条", "RM200+"],
  ["Premium 收纳盒", "Free"],
  ["西马 / 东马包邮", "RM0"],
  ["护理与保存提醒", "Included"]
];

const faqs = [
  {
    question: "会不会味道很重？",
    answer:
      "不会。这个方向是淡淡草本香，不是香水型强烈扩香。比较适合日常 office、开车、喝茶时佩戴。"
  },
  {
    question: "味道变淡怎么办？",
    answer:
      "天然材料都会慢慢变化。建议不戴时放回收纳盒，让香气稳定保存，也避免受潮。"
  },
  {
    question: "适合送礼吗？",
    answer:
      "适合。每条都有 Premium 收纳盒，送妈妈、姐妹或给自己都比较有仪式感。"
  }
];

export default function Home() {
  const { products, brand } = data;
  const [activeIndex, setActiveIndex] = useState(1);
  const activeProduct = products[activeIndex];
  const originalPrice = activeProduct.price + 100;

  const whatsappUrl = useMemo(() => {
    const text = encodeURIComponent(
      `${brand.whatsapp_message}\n\n我想看：${activeProduct.name} ${activeProduct.currency}${activeProduct.price}`
    );
    return `https://wa.me/${brand.whatsapp_number}?text=${text}`;
  }, [activeProduct, brand]);

  const moveSlide = (direction) => {
    setActiveIndex((current) => {
      const next = current + direction;
      if (next < 0) return products.length - 1;
      if (next >= products.length) return 0;
      return next;
    });
  };

  return (
    <>
      <Head>
        <title>草本药香手串 | 全马限量预售</title>
        <meta
          name="description"
          content="大马女生都在看的天然草本药香手串，淡淡药香，随身静心，附收纳盒与全马包邮。"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="overflow-hidden bg-[#fbf3df] pb-24 text-[#173126] md:pb-0">
        <Hero whatsappUrl={whatsappUrl} />
        <PainSection />
        <AppleProductSection
          products={products}
          activeIndex={activeIndex}
          activeProduct={activeProduct}
          originalPrice={originalPrice}
          setActiveIndex={setActiveIndex}
          moveSlide={moveSlide}
          whatsappUrl={whatsappUrl}
        />
        <OfferSection
          activeProduct={activeProduct}
          originalPrice={originalPrice}
          whatsappUrl={whatsappUrl}
        />
        <FaqSection whatsappUrl={whatsappUrl} />
      </main>

      <aside className="fixed inset-x-0 bottom-0 z-50 border-t border-[#fff6dc]/20 bg-[#071d16]/95 px-3 py-2 backdrop-blur md:hidden">
        <div className="mx-auto grid max-w-[720px] grid-cols-[1fr_1.35fr] items-center gap-3">
          <div className="text-xs font-black leading-tight text-white">
            限量预售
            <span className="block text-[11px] text-white/65 line-through">
              {activeProduct.currency} {originalPrice}
            </span>
            <strong className="block text-xl text-[#ffd326]">
              {activeProduct.currency} {activeProduct.price}
            </strong>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-[48px] items-center justify-center rounded-lg bg-gradient-to-b from-[#ffe56b] via-[#ffd326] to-[#ffb31a] px-3 text-center text-sm font-black text-[#181204] shadow-[0_14px_30px_rgba(255,166,0,0.34)]"
          >
            WhatsApp 抢先下单
          </a>
        </div>
      </aside>
    </>
  );
}

function Hero({ whatsappUrl }) {
  return (
    <section className="relative isolate min-h-[100svh] bg-[#071d16] text-[#fffdf5]">
      <motion.div
        className="absolute inset-0 -z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <Image
          src="/images/ig_0bf2c72abb9f60620169f31f960ae881918d2f57677642cbec.png"
          alt="阳光下的草本药香手串"
          fill
          priority
          sizes="100vw"
          className="object-cover animate-slow-zoom product-photo"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(2,17,12,0.88)_0%,rgba(4,26,18,0.36)_36%,rgba(5,26,20,0.88)_76%,#071d16_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_20%,rgba(255,211,38,0.28),transparent_35%)]" />

      <div className="mx-auto flex min-h-[100svh] w-full max-w-[760px] flex-col gap-8 px-5 py-5 md:px-7 md:py-7">
        <div className="flex items-center justify-between gap-3 text-xs font-black">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#fff6dc]/25 bg-[#071d16]/65 px-3 py-2 backdrop-blur">
            <i className="h-2 w-2 rounded-full bg-[#ffd326] animate-live-dot" />
            大马限量预售中
          </span>
          <span className="rounded-full border border-[#fff6dc]/25 bg-[#071d16]/65 px-3 py-2 backdrop-blur">
            全马包邮
          </span>
        </div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          className="mt-auto pb-10"
        >
          <motion.p
            variants={fadeUp}
            className="animate-blink-glow mb-4 inline-block rounded-lg bg-[#ffd326] px-3 py-2 text-[clamp(25px,8vw,46px)] font-black leading-none text-[#071d16] shadow-[0_10px_30px_rgba(255,211,38,0.28)]"
          >
            大马女生都在问！
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="text-balance text-[clamp(34px,10vw,68px)] font-black leading-[1.04] text-white drop-shadow-[0_10px_28px_rgba(0,0,0,0.42)]"
          >
            疗愈安神，从腕间开始
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-2xl text-base font-bold leading-7 text-[#fffdf5]/92 md:text-lg"
          >
            独特中草药香气，为您挡掉生活的烦躁。专属 30-45 岁女性的静心小神器，清清淡淡，很 Ngam。
          </motion.p>
          <motion.div variants={fadeUp} className="mt-6 grid gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-[56px] items-center justify-center rounded-lg bg-gradient-to-b from-[#ffe56b] via-[#ffd326] to-[#ffb31a] px-5 text-center text-lg font-black text-[#181204] shadow-[0_14px_30px_rgba(255,166,0,0.34)] active:translate-y-px"
            >
              不管了，先问现货！
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function PainSection() {
  return (
    <section className="-mt-px bg-gradient-to-b from-[#071d16] to-[#0b2a20] px-5 py-12 text-[#fffdf5] md:px-7 md:py-20">
      <div className="mx-auto max-w-[920px]">
        <p className="mb-2 text-sm font-black uppercase tracking-wider text-[#fff6dc]">
          扎心痛点
        </p>
        <h2 className="text-balance text-[clamp(28px,8vw,48px)] font-black leading-[1.08] text-[#fff6dc]">
          大马天气一热，香味一错就很 paiseh。
        </h2>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {pains.map((pain) => (
            <article
              key={pain.title}
              className="rounded-lg border border-[#fff6dc]/20 bg-[#fffdf5]/[0.07] p-4"
            >
              <b className="mb-1 block text-lg font-black text-[#ffd326]">
                {pain.title}
              </b>
              <p className="m-0 text-sm font-bold leading-6 text-[#fffdf5]/82">
                {pain.copy}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AppleProductSection({
  products,
  activeIndex,
  activeProduct,
  originalPrice,
  setActiveIndex,
  moveSlide,
  whatsappUrl
}) {
  return (
    <section id="products" className="bg-[#fbf3df] px-5 py-12 md:px-7 md:py-20">
      <div className="mx-auto max-w-[920px]">
        <p className="mb-2 text-sm font-black uppercase tracking-wider text-[#1b5a43]">
          唯一出路
        </p>
        <h2 className="text-balance text-[clamp(28px,8vw,46px)] font-black leading-[1.08] text-[#071d16]">
          为什么全马小姐姐都在等这一串？
        </h2>
        <p className="mt-4 max-w-2xl text-[17px] font-bold leading-7 text-[#37483e]">
          因为它不只是手串，是一个戴在手腕上的解压小动作。
        </p>

        <div className="mt-7 overflow-hidden rounded-[28px] bg-black text-white shadow-[0_24px_60px_rgba(3,22,15,0.24)] md:rounded-[34px]">
          <div className="relative min-h-[620px] px-6 pt-10 text-center sm:min-h-[760px] md:px-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProduct.id}
                initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -18, filter: "blur(8px)" }}
                transition={{ duration: 0.38, ease: "easeOut" }}
                className="relative z-10 mx-auto max-w-xl"
              >
                <p className="mb-2 text-sm font-black uppercase tracking-wider text-[#8fe0a8]">
                  {activeProduct.material_name}
                </p>
                <h3 className="text-[clamp(38px,10vw,72px)] font-black leading-none">
                  {activeProduct.name}
                </h3>
                <p className="mt-3 text-xl font-semibold text-white/82">
                  草本香气，随身静心。
                </p>
                <div className="mt-6 flex items-center justify-center gap-4">
                  <a
                    href={`/learn-more?product=${activeProduct.id}`}
                    className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-[#0071e3] px-7 text-base font-semibold text-white transition hover:bg-[#147ce5]"
                  >
                    Learn more
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-[#0071e3] px-7 text-base font-semibold text-[#2997ff] transition hover:bg-[#0071e3] hover:text-white"
                  >
                    Buy
                  </a>
                </div>
                <div className="mt-4 flex items-center justify-center gap-3 text-sm font-black">
                  <span className="text-white/45 line-through">
                    {activeProduct.currency} {originalPrice}
                  </span>
                  <span className="text-[#ffd326]">
                    {activeProduct.currency} {activeProduct.price}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="absolute inset-x-0 bottom-0 mx-auto h-[58%] max-w-[760px] sm:h-[62%]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeProduct.id}-image`}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -70) moveSlide(1);
                    if (info.offset.x > 70) moveSlide(-1);
                  }}
                  initial={{ opacity: 0, x: 90, scale: 0.98 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -90, scale: 0.98 }}
                  transition={{ duration: 0.42, ease: "easeOut" }}
                  className="relative h-full cursor-grab active:cursor-grabbing"
                >
                  <Image
                    src={activeProduct.image_url}
                    alt={activeProduct.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 760px"
                    className="object-cover object-center"
                    priority={activeIndex === 0}
                  />
                  <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black to-transparent" />
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              aria-label="上一款"
              onClick={() => moveSlide(-1)}
              className="absolute left-3 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/12 text-white backdrop-blur transition hover:bg-white/20"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              aria-label="下一款"
              onClick={() => moveSlide(1)}
              className="absolute right-3 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/12 text-white backdrop-blur transition hover:bg-white/20"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-5">
          <div className="flex items-center gap-4 rounded-full bg-[#ececf1] px-8 py-4">
            {products.map((product, index) => (
              <button
                key={product.id}
                aria-label={`查看 ${product.name}`}
                onClick={() => setActiveIndex(index)}
                className={`h-3 rounded-full transition-all ${
                  activeIndex === index ? "w-12 bg-[#6e6e73]" : "w-3 bg-[#6e6e73]/70"
                }`}
              />
            ))}
          </div>
          <button
            aria-label="自动播放展示"
            onClick={() => moveSlide(1)}
            className="grid h-[54px] w-[54px] place-items-center rounded-full bg-[#ececf1] text-black transition hover:bg-[#dedee4]"
          >
            <span className="ml-1 h-0 w-0 border-y-[9px] border-l-[14px] border-y-transparent border-l-black" />
          </button>
        </div>
      </div>
    </section>
  );
}

function ProductSection({
  products,
  activeIndex,
  activeProduct,
  originalPrice,
  setActiveIndex,
  moveSlide,
  whatsappUrl
}) {
  return (
    <section id="products" className="bg-[#fbf3df] px-5 py-12 md:px-7 md:py-20">
      <div className="mx-auto grid max-w-[920px] gap-7 md:grid-cols-[0.92fr_1.08fr] md:items-center">
        <figure className="relative overflow-hidden rounded-lg bg-[#0b2a20] shadow-[0_18px_48px_rgba(3,22,15,0.24)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct.id}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70) moveSlide(1);
                if (info.offset.x > 70) moveSlide(-1);
              }}
              initial={{ opacity: 0, x: 45 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -45 }}
              transition={{ duration: 0.35 }}
              className="relative aspect-[4/3]"
            >
              <Image
                src={activeProduct.image_url}
                alt={activeProduct.name}
                fill
                sizes="(max-width: 768px) 100vw, 430px"
                className="object-cover product-photo"
              />
            </motion.div>
          </AnimatePresence>
          <button
            aria-label="上一款"
            onClick={() => moveSlide(-1)}
            className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-[#071d16]/80 text-white backdrop-blur"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            aria-label="下一款"
            onClick={() => moveSlide(1)}
            className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-[#071d16]/80 text-white backdrop-blur"
          >
            <ChevronRight size={22} />
          </button>
        </figure>

        <div>
          <p className="mb-2 text-sm font-black uppercase tracking-wider text-[#1b5a43]">
            唯一出路
          </p>
          <h2 className="text-balance text-[clamp(28px,8vw,46px)] font-black leading-[1.08] text-[#071d16]">
            为什么全马小姐姐都在等这一串？
          </h2>
          <p className="mt-4 text-[17px] font-bold leading-7 text-[#37483e]">
            因为它不只是手串，是一个戴在手腕上的解压小动作。
          </p>

          <div className="mt-5 grid gap-3">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <article
                  key={benefit.title}
                  className="grid grid-cols-[38px_1fr] gap-3 rounded-lg bg-[#fffdf5] p-4 shadow-[0_10px_26px_rgba(13,51,37,0.08)]"
                >
                  <span className="grid h-[38px] w-[38px] place-items-center rounded-full bg-[#ffd326] text-[#071d16]">
                    <Icon size={19} />
                  </span>
                  <div>
                    <h3 className="m-0 text-[17px] font-black text-[#071d16]">
                      {index + 1}. {benefit.title}
                    </h3>
                    <p className="m-0 mt-1 text-sm font-bold leading-6 text-[#6d786f]">
                      {benefit.copy}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-5 rounded-lg border border-[#173126]/10 bg-[#fffdf5] p-4 shadow-[0_10px_26px_rgba(13,51,37,0.08)]">
            <div className="mb-3 flex gap-2">
              {products.map((product, index) => (
                <button
                  key={product.id}
                  aria-label={`查看 ${product.name}`}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    activeIndex === index ? "w-10 bg-[#1b5a43]" : "w-3 bg-[#d9cda6]"
                  }`}
                />
              ))}
            </div>
            <p className="text-xs font-black uppercase tracking-wider text-[#1b5a43]">
              {activeProduct.material_name}
            </p>
            <h3 className="mt-1 text-2xl font-black text-[#071d16]">
              {activeProduct.name}
            </h3>
            <p className="mt-2 text-sm font-bold leading-6 text-[#6d786f]">
              {activeProduct.description}
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <span className="block text-xs font-black text-[#6d786f] line-through">
                  {activeProduct.currency} {originalPrice}
                </span>
                <strong className="text-4xl font-black leading-none text-[#1b5a43]">
                  {activeProduct.currency} {activeProduct.price}
                </strong>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[52px] items-center justify-center rounded-lg bg-[#ffd326] px-5 text-center text-base font-black text-[#071d16] shadow-[0_12px_24px_rgba(255,166,0,0.24)]"
              >
                Buy Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function OfferSection({ activeProduct, originalPrice, whatsappUrl }) {
  return (
    <section
      id="offer"
      className="bg-[#071d16] bg-[linear-gradient(180deg,rgba(7,29,22,0.96),rgba(12,54,40,0.96))] px-5 py-12 text-[#fffdf5] md:px-7 md:py-20"
    >
      <div className="mx-auto grid max-w-[920px] gap-6 md:grid-cols-2 md:items-start">
        <div>
          <p className="mb-2 text-sm font-black uppercase tracking-wider text-[#fff6dc]">
            疯狂堆栈
          </p>
          <h2 className="text-balance text-[clamp(28px,8vw,46px)] font-black leading-[1.08] text-[#fff6dc]">
            今天抢到，整套福利一起带走。
          </h2>
          <div className="mt-5 overflow-hidden rounded-lg bg-[#fffdf5]/95 text-[#173126] shadow-[0_18px_48px_rgba(3,22,15,0.24)]">
            {stack.map(([label, value]) => (
              <div
                key={label}
                className="grid grid-cols-[1fr_auto] items-center gap-3 border-b border-[#173126]/10 px-4 py-4 text-sm font-black last:border-b-0"
              >
                <span>{label}</span>
                <span className="whitespace-nowrap text-[#1b5a43]">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-[#ffd326]/35 bg-[#fffdf5]/[0.08] p-5 backdrop-blur">
          <p className="m-0 font-black text-[#fffdf5]/75">当前选择：</p>
          <p className="mt-3 text-sm font-black text-[#fffdf5]/60">
            原价{" "}
            <span className="line-through">
              {activeProduct.currency} {originalPrice}
            </span>
          </p>
          <div className="my-2 text-[clamp(34px,11vw,54px)] font-black leading-none text-[#ffd326]">
            {activeProduct.currency} {activeProduct.price}
          </div>
          <p className="mb-4 font-bold leading-7 text-[#fffdf5]/80">
            {activeProduct.name} · {activeProduct.material_name}
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-[56px] items-center justify-center rounded-lg bg-gradient-to-b from-[#ffe56b] via-[#ffd326] to-[#ffb31a] px-5 text-center text-lg font-black text-[#181204] shadow-[0_14px_30px_rgba(255,166,0,0.34)]"
          >
            趁还有货，立即询问！
          </a>

          <div className="mt-4 rounded-lg bg-[#f46b6b]/15 p-3 text-sm font-black leading-6 text-[#fff7df]">
            TCM 材料需要长时间熟化，这一批数量有限。卖完就要等下一批材料。
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/20">
              <i className="block h-full w-[18%] rounded-full bg-gradient-to-r from-[#f46b6b] to-[#ffd326] animate-stock-flash" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqSection({ whatsappUrl }) {
  const services = [
    { icon: MessageCircle, label: "24小时在线客服" },
    { icon: Truck, label: "全马快速配送" },
    { icon: ShieldCheck, label: "咨询后再决定" }
  ];

  return (
    <section className="bg-[#fbf3df] px-5 py-12 md:px-7 md:py-20">
      <div className="mx-auto max-w-[920px]">
        <p className="mb-2 text-sm font-black uppercase tracking-wider text-[#1b5a43]">
          解除疑惑
        </p>
        <h2 className="text-balance text-[clamp(28px,8vw,46px)] font-black leading-[1.08] text-[#071d16]">
          下单前，你可能想知道这些。
        </h2>

        <div className="mt-5">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              open={index === 0}
              className="border-b border-[#173126]/15 py-1"
            >
              <summary className="cursor-pointer list-none py-4 text-lg font-black text-[#071d16] marker:hidden">
                {faq.question}
              </summary>
              <p className="m-0 pb-4 text-sm font-bold leading-6 text-[#6d786f]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-7 grid gap-2 text-center text-sm font-black text-[#071d16] md:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <a
                key={service.label}
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 transition hover:bg-[#fffdf5]"
              >
                <Icon size={17} /> {service.label}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
