"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  PRODUCT_CATEGORIES,
  PRODUCT_ITEMS,
  type ProductCategory,
  type ProductItem,
} from "@/data/homeData";
import {
  ChatIcon,
  CloseIcon,
  CoffeeCupIcon,
  HoneyJarIcon,
  SearchIcon,
  SpiceLeafIcon,
} from "./Icons";

function ProductSmallIcon({ icon }: { icon: ProductItem["icon"] }) {
  if (icon === "honey") {
    return <HoneyJarIcon className="w-4 h-4 text-[#B7791F] shrink-0" />;
  }
  if (icon === "coffee") {
    return <CoffeeCupIcon className="w-4 h-4 text-coffee-brown shrink-0" />;
  }
  return <SpiceLeafIcon className="w-4 h-4 text-olive-green shrink-0" />;
}

export function ProductCatalogSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);

  useEffect(() => {
    if (!activeProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProduct(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProduct]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCT_ITEMS.filter((item) => {
      const matchCategory =
        selectedCategory === "Semua" || item.category === selectedCategory;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section
      id="produk"
      className="bg-product-bg border-y border-product-border"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 md:py-16">
        {/* Header + Search */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
          <div>
            <h2 className="font-serif font-bold text-[28px] md:text-[36px] leading-[36px] md:leading-[44px] tracking-[-0.25px] uppercase text-product-navy">
              Produk Unggulan Daerah
            </h2>
            <p className="mt-2 text-[14px] leading-[22px] text-[#4A473E] max-w-xl">
              Hasil hutan bukan kayu dari kelompok tani binaan kabupaten. Klik
              kartu untuk melihat detail &amp; kontak pengelola.
            </p>
          </div>

          <div className="relative w-full md:w-[300px] shrink-0 md:mt-2">
            <SearchIcon className="w-4 h-4 text-[#7D7869] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari produk unggulan..."
              aria-label="Cari produk unggulan"
              className="w-full h-11 pl-10 pr-4 rounded-full bg-white border border-product-border text-[13px] text-light-on-surface placeholder:text-[#8E897B] focus:outline-none focus:border-product-navy focus:ring-2 focus:ring-product-navy/15 transition-colors"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter kategori produk"
          className="mt-6 flex flex-wrap items-center gap-2.5"
        >
          {PRODUCT_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? "bg-product-navy text-white shadow-xs"
                    : "bg-[#F3EDE0] text-[#4A473E] border border-product-border hover:bg-[#EAE2CE]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Postcard Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-7 grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-6">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                onClick={() => setActiveProduct(product)}
                className="group cursor-pointer rounded-2xl bg-white border border-product-border p-3.5 shadow-[0_1px_2px_rgba(22,36,71,0.04)] hover:shadow-md hover:border-[#D4C9AE] transition-all duration-200 flex gap-4 items-stretch"
              >
                {/* Left Watercolor Thumbnail */}
                <div className="relative w-[42%] min-h-[150px] rounded-xl overflow-hidden border border-[#ECE5D5] bg-[#F6F1E5] shrink-0">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 40vw, 180px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Right Editorial Content */}
                <div className="flex-1 min-w-0 flex flex-col justify-between py-1 pr-1">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif font-bold text-[19px] leading-6 text-product-navy inline-flex items-center gap-1.5 flex-wrap">
                        <span>{product.name}</span>
                        <ProductSmallIcon icon={product.icon} />
                      </h3>
                      <span className="text-[12px] font-medium text-[#A19A88] tabular-nums shrink-0 pt-0.5">
                        {product.index}
                      </span>
                    </div>
                    <p className="mt-2 text-[13px] leading-[20px] text-[#575247]">
                      {product.shortDescription}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveProduct(product);
                    }}
                    className="mt-3 self-start text-[13px] font-serif italic font-semibold text-product-navy group-hover:text-forest-leaf transition-colors inline-flex items-center gap-1"
                  >
                    Lihat Detail
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-product-border bg-white/70 px-6 py-10 text-center">
            <p className="font-display font-semibold text-[15px] text-product-navy">
              Produk tidak ditemukan
            </p>
            <p className="mt-1 text-[13px] text-[#575247]">
              Coba ubah kata kunci pencarian atau pilih kategori &ldquo;Semua&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("Semua");
              }}
              className="mt-4 px-4 py-2 rounded-full bg-product-navy text-white text-[13px] font-medium hover:bg-forest-hero transition-colors"
            >
              Reset Filter
            </button>
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      {activeProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4"
          onClick={() => setActiveProduct(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-product-bg border border-product-border shadow-2xl grid grid-cols-1 md:grid-cols-12 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative md:col-span-5 min-h-[240px] md:min-h-full bg-[#F6F1E5]">
              <Image
                src={activeProduct.image}
                alt={activeProduct.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 300px"
                className="object-cover"
              />
            </div>

            <div className="md:col-span-7 p-6 md:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EAE2CE] text-product-navy text-[12px] font-semibold">
                    {activeProduct.category} • #{activeProduct.index}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveProduct(null)}
                    aria-label="Tutup detail produk"
                    className="w-8 h-8 rounded-full hover:bg-[#EAE2CE] text-product-navy inline-flex items-center justify-center transition-colors"
                  >
                    <CloseIcon className="w-5 h-5" />
                  </button>
                </div>

                <h3
                  id="product-modal-title"
                  className="mt-3 font-serif font-bold text-[26px] leading-tight text-product-navy inline-flex items-center gap-2"
                >
                  {activeProduct.name}
                  <ProductSmallIcon icon={activeProduct.icon} />
                </h3>

                <p className="mt-3 text-[14px] leading-relaxed text-[#4A473E]">
                  {activeProduct.fullDescription}
                </p>

                <dl className="mt-5 space-y-2.5 text-[13px] border-t border-product-border pt-4">
                  <div>
                    <dt className="font-semibold text-product-navy">
                      Kelompok Tani Pengelola
                    </dt>
                    <dd className="text-[#575247]">
                      {activeProduct.managerGroup}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-product-navy">
                      Asal Kawasan
                    </dt>
                    <dd className="text-[#575247]">{activeProduct.origin}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`https://wa.me/${activeProduct.whatsappNumber}?text=${encodeURIComponent(
                    `Halo Pengelola ${activeProduct.name}, saya tertarik dengan produk ${activeProduct.name} dari katalog Dinas Kehutanan Kabupaten.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-whatsapp-green hover:bg-whatsapp-hover text-white font-display font-semibold text-[13px] transition-colors"
                >
                  <ChatIcon className="w-4 h-4" />
                  Hubungi Pengelola
                </a>
                <button
                  type="button"
                  onClick={() => setActiveProduct(null)}
                  className="px-4 py-2.5 rounded-full border border-product-border text-[#4A473E] font-medium text-[13px] hover:bg-[#EAE2CE] transition-colors"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
