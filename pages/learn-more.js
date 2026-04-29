import Head from "next/head";
import Image from "next/image";
import { useMemo } from "react";
import { useRouter } from "next/router";
import { ArrowLeft, Leaf, MessageCircle, ShieldCheck, Truck } from "lucide-react";
import data from "../data/data.json";

export default function LearnMore() {
  const router = useRouter();
  const { products, brand } = data;
  const selectedProduct = useMemo(() => {
    return products.find((product) => product.id === router.query.product) || products[1];
  }, [products, router.query.product]);

  const whatsappUrl = useMemo(() => {
    const text = encodeURIComponent(
      `${brand.whatsapp_message}\n\n我想了解更多：${selectedProduct.name} ${selectedProduct.currency}${selectedProduct.price}`
    );
    return `https://wa.me/${brand.whatsapp_number}?text=${text}`;
  }, [brand, selectedProduct]);

  return (
    <>
      <Head>
        <title>{selectedProduct.name} | Learn More</title>
        <meta
          name="description"
          content={`${selectedProduct.name}：草本药香手串材质、香气和配送说明。`}
        />
      </Head>

      <main className="min-h-screen bg-[#fbf3df] text-[#071d16]">
        <section className="mx-auto grid max-w-6xl gap-10 px-5 py-8 md:grid-cols-[0.95fr_1.05fr] md:px-8 md:py-14">
          <div className="overflow-hidden rounded-[30px] bg-black shadow-[0_24px_60px_rgba(3,22,15,0.24)]">
            <div className="relative aspect-[4/5]">
              <Image
                src={selectedProduct.image_url}
                alt={selectedProduct.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 520px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <a
              href="/"
              className="mb-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black shadow-[0_10px_26px_rgba(13,51,37,0.08)]"
            >
              <ArrowLeft size={17} /> 回到首页
            </a>

            <p className="mb-3 text-sm font-black uppercase tracking-wider text-[#1b5a43]">
              Learn more
            </p>
            <h1 className="text-balance text-[clamp(38px,9vw,76px)] font-black leading-none">
              {selectedProduct.name}
            </h1>
            <p className="mt-4 text-xl font-black text-[#1b5a43]">
              {selectedProduct.material_name}
            </p>
            <p className="mt-5 max-w-xl text-lg font-bold leading-8 text-[#37483e]">
              {selectedProduct.description}
            </p>

            <div className="mt-8 grid gap-3">
              {[
                { icon: Leaf, text: "淡淡草本香，日常佩戴不刺鼻" },
                { icon: ShieldCheck, text: "咨询后再决定，不硬 sell" },
                { icon: Truck, text: "全马包邮，附 Premium 收纳盒" }
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.text}
                    className="grid grid-cols-[38px_1fr] items-center gap-3 rounded-lg bg-[#fffdf5] p-4 shadow-[0_10px_26px_rgba(13,51,37,0.08)]"
                  >
                    <span className="grid h-[38px] w-[38px] place-items-center rounded-full bg-[#ffd326]">
                      <Icon size={19} />
                    </span>
                    <span className="font-black">{item.text}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div>
                <span className="block text-sm font-black text-[#6d786f] line-through">
                  {selectedProduct.currency} {selectedProduct.price + 100}
                </span>
                <strong className="text-4xl font-black text-[#1b5a43]">
                  {selectedProduct.currency} {selectedProduct.price}
                </strong>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 text-base font-black text-[#062d15] shadow-[0_16px_42px_rgba(37,211,102,0.28)]"
              >
                <MessageCircle size={20} /> WhatsApp 询问
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
