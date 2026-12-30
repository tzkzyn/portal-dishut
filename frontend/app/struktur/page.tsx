import type { Metadata } from "next";
import Link from "next/link";
import { FloatingChatButton } from "@/components/FloatingChatButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import {
  ArrowLeftIcon,
  ParkIcon,
  ShieldIcon,
  StorefrontIcon,
} from "@/components/Icons";
import {
  ORG_DIVISIONS,
  ORG_LEADERSHIP,
  type OrgDivision,
} from "@/data/homeData";

export const metadata: Metadata = {
  title: "Struktur Organisasi — Dinas Kehutanan Kabupaten",
  description:
    "Susunan kepemimpinan, kesekretariatan, dan bidang teknis pelaksana urusan kehutanan daerah.",
};

function DivisionIcon({ icon }: { icon: OrgDivision["icon"] }) {
  if (icon === "park") return <ParkIcon className="w-5 h-5" />;
  if (icon === "storefront") return <StorefrontIcon className="w-5 h-5" />;
  return <ShieldIcon className="w-5 h-5" />;
}

export default function StrukturPage() {
  return (
    <div className="min-h-screen flex flex-col bg-light-surface">
      <Header />

      <main className="flex-1">
        {/* Sub-page Hero */}
        <section className="relative overflow-hidden bg-forest-hero text-light-on-primary">
          {/* Subtle decorative organic circles matching screen 2.png */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 overflow-hidden"
          >
            <svg
              className="absolute right-[2%] top-1/2 -translate-y-1/2 w-[380px] h-[380px] md:w-[460px] md:h-[460px] opacity-80"
              viewBox="0 0 460 460"
              fill="none"
            >
              <circle
                cx="305"
                cy="245"
                r="138"
                fill="#1E5038"
                fillOpacity="0.45"
                stroke="#6AA082"
                strokeOpacity="0.18"
              />
              <circle
                cx="165"
                cy="125"
                r="64"
                fill="#1B4A34"
                fillOpacity="0.38"
                stroke="#6AA082"
                strokeOpacity="0.14"
              />
              <circle
                cx="305"
                cy="245"
                r="92"
                stroke="#6AA082"
                strokeOpacity="0.12"
              />
            </svg>
          </div>

          <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-10 md:py-14">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-light-secondary-container/90 hover:text-light-on-primary transition-colors"
            >
              <ArrowLeftIcon className="w-4 h-4" />
              Kembali ke Halaman Utama
            </Link>

            <h1 className="mt-4 font-display font-bold text-[30px] leading-[38px] md:text-[42px] md:leading-[50px] tracking-[-0.4px] uppercase text-light-on-primary">
              Struktur Organisasi Dinas
            </h1>
            <p className="mt-3 text-[15px] md:text-[17px] leading-relaxed text-light-secondary-container/90 max-w-2xl">
              Susunan kepemimpinan, kesekretariatan, dan bidang teknis pelaksana
              urusan kehutanan daerah.
            </p>
          </div>
        </section>

        {/* Organizational Chart Section */}
        <section className="bg-light-surface">
          <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 md:py-14">
            <div className="max-w-2xl">
              <h2 className="font-display font-bold text-[20px] md:text-[22px] leading-7 tracking-[0.25px] uppercase text-light-primary">
                Bagan Kepemimpinan &amp; Bidang Teknis
              </h2>
              <p className="mt-2 text-[14px] leading-[22px] text-light-on-surface-variant">
                Koordinasi terpadu antara pimpinan dinas, sekretariat, dan tiga
                bidang teknis dalam pengelolaan hutan lestari serta pemberdayaan
                masyarakat sekitar hutan.
              </p>
            </div>

            {/* Chart Canvas */}
            <div className="mt-8 rounded-2xl bg-light-surface-container-low border border-light-outline-variant/80 px-5 py-9 md:px-10 md:py-12">
              <div className="flex flex-col items-center">
                {/* Level 1: Kepala Dinas */}
                <div className="w-full max-w-[360px] rounded-2xl bg-forest-hero text-light-on-primary px-6 py-5 text-center shadow-sm">
                  <p className="text-[12px] font-medium tracking-[0.2px] text-light-secondary-container/90">
                    {ORG_LEADERSHIP.level1.role}
                  </p>
                  <h3 className="mt-1 font-display font-bold text-[19px] md:text-[20px] leading-7">
                    {ORG_LEADERSHIP.level1.title}
                  </h3>
                </div>

                {/* Connector Level 1 -> Level 2 */}
                <div
                  aria-hidden="true"
                  className="w-[1.5px] h-9 bg-light-outline-variant"
                />

                {/* Level 2: Sekretariat Dinas */}
                <div className="w-full max-w-[320px] rounded-2xl bg-light-surface border border-light-outline-variant px-6 py-5 text-center shadow-[0_1px_2px_rgba(1,45,29,0.03)]">
                  <p className="text-[12px] font-medium tracking-[0.2px] text-light-on-surface-variant">
                    {ORG_LEADERSHIP.level2.role}
                  </p>
                  <h3 className="mt-1 font-display font-bold text-[17px] md:text-[18px] leading-6 text-light-on-surface">
                    {ORG_LEADERSHIP.level2.title}
                  </h3>
                </div>

                {/* Connector Level 2 -> Level 3 */}
                <div
                  aria-hidden="true"
                  className="w-[1.5px] h-8 bg-light-outline-variant"
                />

                {/* Level 3: 3 Technical Divisions */}
                <div className="relative w-full">
                  {/* Horizontal branch line (desktop) */}
                  <div
                    aria-hidden="true"
                    className="hidden md:block absolute top-0 left-[16.666%] right-[16.666%] h-[1.5px] bg-light-outline-variant"
                  />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
                    {ORG_DIVISIONS.map((division) => (
                      <div key={division.id} className="flex flex-col items-center">
                        {/* Vertical stub (desktop) */}
                        <div
                          aria-hidden="true"
                          className="hidden md:block w-[1.5px] h-7 bg-light-outline-variant"
                        />

                        <article className="w-full h-full rounded-2xl bg-light-surface border border-light-outline-variant/90 p-6 shadow-[0_1px_2px_rgba(1,45,29,0.03)] hover:shadow-sm transition-shadow duration-150">
                          <div className="flex items-center gap-3.5">
                            <div className="w-10 h-10 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
                              <DivisionIcon icon={division.icon} />
                            </div>
                            <h3 className="font-display font-bold text-[16px] leading-snug text-light-primary">
                              {division.title}
                            </h3>
                          </div>
                          <p className="mt-4 text-[13.5px] leading-[22px] text-light-on-surface-variant">
                            {division.description}
                          </p>
                        </article>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingChatButton />
    </div>
  );
}
