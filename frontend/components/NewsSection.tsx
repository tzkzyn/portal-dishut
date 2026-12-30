"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { NEWS_ITEMS, type NewsItem } from "@/data/homeData";
import { ArrowRightIcon, CloseIcon } from "./Icons";

export function NewsSection() {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  useEffect(() => {
    if (!selectedNews) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedNews(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedNews]);

  return (
    <section id="berita" className="bg-light-surface-container-low">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 md:py-16">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-7 md:mb-8">
          <h2 className="font-display font-bold text-[20px] md:text-[22px] leading-7 tracking-[0.25px] uppercase text-light-primary">
            Berita &amp; Pengumuman Terkini
          </h2>
          <p className="text-[13px] font-medium text-light-on-surface-variant">
            Pembaruan Desember 2026
          </p>
        </div>

        {/* 2-Column Editorial Photo Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {NEWS_ITEMS.map((item) => (
            <article
              key={item.id}
              onClick={() => setSelectedNews(item)}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-light-inverse-surface cursor-pointer shadow-sm focus-within:ring-2 focus-within:ring-light-primary"
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
              />
              {/* Bottom-to-top dark navy scrim */}
              <div
                aria-hidden="true"
                className="news-card-scrim absolute inset-0"
              />

              {/* Overlay Content */}
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex flex-col justify-end text-white">
                <p className="text-[12px] font-semibold tracking-[0.6px] uppercase text-white/85 tabular-nums">
                  {item.date} • {item.category}
                </p>
                <h3 className="mt-2 font-display font-bold text-[24px] md:text-[28px] leading-[32px] md:leading-[36px] tracking-[-0.25px] text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[22px] text-white/85 max-w-lg">
                  {item.summary}
                </p>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedNews(item);
                  }}
                  aria-label={`Baca berita: ${item.title}`}
                  className="mt-5 w-11 h-11 rounded-full bg-light-error text-light-on-error inline-flex items-center justify-center transition-transform duration-150 group-hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ArrowRightIcon className="w-5 h-5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Detail Modal */}
      {selectedNews && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4"
          onClick={() => setSelectedNews(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-light-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 md:h-72 w-full bg-light-inverse-surface">
              <Image
                src={selectedNews.image}
                alt={selectedNews.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                aria-label="Tutup detail berita"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 text-white hover:bg-black/80 inline-flex items-center justify-center transition-colors"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 md:p-8">
              <p className="text-[12px] font-semibold tracking-[0.5px] uppercase text-forest-leaf tabular-nums">
                {selectedNews.date} • {selectedNews.category}
              </p>
              <h3
                id="news-modal-title"
                className="mt-2 font-display font-bold text-[22px] md:text-[26px] leading-snug text-light-primary"
              >
                {selectedNews.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed font-medium text-light-on-surface">
                {selectedNews.summary}
              </p>
              <p className="mt-4 text-[14px] leading-7 text-light-on-surface-variant">
                {selectedNews.content}
              </p>
              <div className="mt-6 pt-5 border-t border-light-outline-variant/60 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedNews(null)}
                  className="px-4 py-2 rounded-lg bg-forest-hero text-white font-display font-semibold text-[13px] hover:bg-forest-leaf transition-colors"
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
