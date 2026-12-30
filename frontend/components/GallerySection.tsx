"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { GALLERY_ITEMS } from "@/data/homeData";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "./Icons";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, showPrev, showNext]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section id="galeri" className="bg-light-background">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 md:py-16">
        {/* Header */}
        <div className="max-w-2xl">
          <h2 className="font-display font-bold text-[20px] md:text-[22px] leading-7 tracking-[0.25px] uppercase text-light-primary">
            Galeri Dokumentasi Kegiatan
          </h2>
          <p className="mt-1.5 text-[14px] leading-[22px] text-light-on-surface-variant">
            Dokumentasi kegiatan lapangan bersama masyarakat dan petugas
            kehutanan. Klik foto untuk memperbesar.
          </p>
        </div>

        {/* 3-Column Photo Grid */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.id}
              onClick={() => setActiveIndex(idx)}
              className="group cursor-pointer rounded-xl overflow-hidden bg-light-surface border border-light-outline-variant/80 shadow-[0_1px_2px_rgba(1,45,29,0.03)] hover:shadow-md transition-all duration-200"
            >
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-light-inverse-surface">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                />
              </div>
              <figcaption className="px-4 py-3.5 text-[13px] font-semibold text-light-on-surface">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau foto: ${activeItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xs p-4"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Tutup galeri"
            className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center transition-colors"
          >
            <CloseIcon className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Foto sebelumnya"
            className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center transition-colors"
          >
            <ChevronLeftIcon className="w-6 h-6" />
          </button>

          <div
            className="w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[3/2] w-full rounded-xl overflow-hidden bg-black">
              <Image
                src={activeItem.image}
                alt={activeItem.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />
            </div>
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-white">
              <div>
                <h3 className="font-display font-bold text-[17px]">
                  {activeItem.title}
                </h3>
                <p className="text-[13px] text-white/75">
                  {activeItem.location} • {activeItem.date}
                </p>
              </div>
              <p className="text-[13px] text-white/70 tabular-nums">
                {activeIndex + 1} / {GALLERY_ITEMS.length}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Foto berikutnya"
            className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center transition-colors"
          >
            <ChevronRightIcon className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
