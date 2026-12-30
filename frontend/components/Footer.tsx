"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/data/homeData";

export function Footer() {
  const pathname = usePathname();

  return (
    <footer className="bg-forest-hero text-light-on-primary mt-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 md:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
          {/* Column 1: Identity */}
          <div className="md:col-span-4">
            <h2 className="font-display font-bold text-[15px] tracking-[0.4px] uppercase text-light-on-primary">
              Dinas Kehutanan Kabupaten
            </h2>
            <p className="mt-3 text-[13px] leading-6 text-light-secondary-container/85 max-w-xs">
              Portal informasi kehutanan daerah, konservasi sumber daya alam, dan
              pemasaran produk unggulan masyarakat desa hutan.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-4">
            <h3 className="font-display font-semibold text-[13px] tracking-[0.2px] text-light-on-primary">
              Tautan Cepat
            </h3>
            <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`text-[13px] transition-colors duration-150 ${
                        isActive
                          ? "font-bold text-light-on-primary"
                          : "text-light-secondary-container/85 hover:text-honey-gold"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 3: Social & Address */}
          <div className="md:col-span-4">
            <h3 className="font-display font-semibold text-[13px] tracking-[0.2px] text-light-on-primary">
              Media Sosial &amp; Alamat
            </h3>
            <p className="mt-3 text-[13px] leading-6 text-light-secondary-container/85">
              Jl. Rimba Lestari No. 14, Kabupaten
            </p>
            <p className="mt-1 text-[13px] leading-6 text-light-secondary-container/85">
              Instagram: @dinaskehutanan.kab • YouTube: Kehutanan TV
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-4">
          <p className="text-[12px] text-light-secondary-container/75">
            © 2026 Dinas Kehutanan Kabupaten. Seluruh hak cipta dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
