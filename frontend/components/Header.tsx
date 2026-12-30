"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/data/homeData";
import { CloseIcon, ForestLogoIcon, MenuIcon } from "./Icons";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeHref, setActiveHref] = useState(
    isHome ? "/#beranda" : pathname
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isHome) {
      setActiveHref(pathname);
      return;
    }

    const sectionIds = ["beranda", "profil", "berita", "produk", "galeri"];
    const handleScroll = () => {
      const scrollY = window.scrollY + 120;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveHref(`/#${sectionIds[i]}`);
          return;
        }
      }
      setActiveHref("/#beranda");
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome, pathname]);

  return (
    <header className="sticky top-0 z-40 w-full bg-light-surface/95 backdrop-blur border-b border-light-outline-variant/60">
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 md:h-[70px] flex items-center justify-between">
        {/* Brand */}
        <Link
          href="/#beranda"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-hero rounded-md"
          onClick={() => setActiveHref("/#beranda")}
        >
          <span className="w-9 h-9 rounded-lg bg-forest-hero text-light-on-primary flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105">
            <ForestLogoIcon className="w-5 h-5" />
          </span>
          <span className="font-display font-bold text-[17px] tracking-tight text-light-on-surface uppercase">
            Dinas Kehutanan
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setActiveHref(link.href)}
                className={`text-[14px] leading-5 tracking-[0.1px] transition-colors duration-150 ${
                  isActive
                    ? "font-bold text-light-primary"
                    : "font-medium text-light-on-surface-variant hover:text-light-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          id="mobile-menu-btn"
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-drawer"
          aria-label={
            mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
          }
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-light-on-surface hover:bg-light-surface-container transition-colors"
        >
          {mobileMenuOpen ? (
            <CloseIcon className="w-5 h-5" />
          ) : (
            <MenuIcon className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-drawer"
          aria-label="Navigasi seluler"
          className="md:hidden border-t border-light-outline-variant/60 bg-light-surface px-6 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => {
                  setActiveHref(link.href);
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-2.5 rounded-lg text-[14px] transition-colors ${
                  isActive
                    ? "bg-light-secondary-container/70 text-light-primary font-bold"
                    : "text-light-on-surface-variant hover:bg-light-surface-container-low font-medium"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
