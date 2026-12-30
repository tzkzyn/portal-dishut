import { ArrowRightIcon } from "./Icons";

export function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-forest-hero text-light-on-primary"
    >
      {/* Decorative organic circles and leaf shapes on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      >
        <svg
          className="absolute right-[-60px] top-1/2 -translate-y-1/2 w-[520px] h-[520px] md:w-[680px] md:h-[680px] opacity-85"
          viewBox="0 0 600 600"
          fill="none"
        >
          {/* Layered soft translucent circles */}
          <circle cx="430" cy="300" r="220" fill="#1F5139" fillOpacity="0.45" />
          <circle cx="420" cy="310" r="150" fill="#2D6A4F" fillOpacity="0.32" />
          <circle
            cx="285"
            cy="245"
            r="62"
            stroke="#5C8D73"
            strokeOpacity="0.28"
            strokeWidth="1.2"
          />
          <circle
            cx="430"
            cy="300"
            r="220"
            stroke="#5C8D73"
            strokeOpacity="0.2"
            strokeWidth="1.2"
          />
          <circle
            cx="370"
            cy="355"
            r="90"
            fill="#1B4D35"
            fillOpacity="0.4"
            stroke="#6AA082"
            strokeOpacity="0.18"
          />

          {/* Right large botanical leaf */}
          <g opacity="0.24" stroke="#8BC1A1" strokeWidth="1.5" fill="#2D6A4F">
            <path d="M470 430C525 365 550 265 520 170C465 205 425 275 430 365C432 390 448 415 470 430Z" />
            <path
              d="M470 430C485 350 500 260 520 170"
              fill="none"
              strokeWidth="1.2"
            />
          </g>

          {/* Center-left delicate leaf */}
          <g opacity="0.22" stroke="#8BC1A1" strokeWidth="1.4" fill="#2D6A4F">
            <path d="M355 395C335 330 355 250 405 190C430 245 425 315 385 375C375 388 365 395 355 395Z" />
            <path
              d="M355 395C372 325 388 260 405 190"
              fill="none"
              strokeWidth="1.1"
            />
          </g>

          {/* Subtle smaller leaf */}
          <g opacity="0.18" stroke="#9DD0B2" strokeWidth="1.2" fill="#3D7B5E">
            <path d="M295 370C275 335 280 285 315 245C332 282 328 330 295 370Z" />
          </g>
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20 lg:py-24">
        <div className="max-w-2xl">
          <h1 className="font-display font-bold text-[32px] leading-[40px] tracking-[-0.25px] md:text-[48px] md:leading-[56px] md:tracking-[-0.5px] uppercase text-light-on-primary">
            Menjaga Hutan,
            <br />
            Memajukan Daerah
          </h1>
          <p className="mt-4 md:mt-5 text-[16px] md:text-[18px] leading-relaxed text-light-secondary-container/95 font-normal">
            Informasi kehutanan dan produk unggulan kabupaten.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#produk"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-honey-gold text-light-on-surface font-display font-semibold text-[14px] tracking-[0.1px] shadow-sm transition-colors duration-150 hover:bg-light-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-light-surface"
            >
              Jelajahi Produk
              <ArrowRightIcon className="w-4 h-4" />
            </a>
            <a
              href="#profil"
              className="inline-flex items-center px-5 py-3 rounded-lg border border-light-secondary-container/75 text-light-on-primary font-display font-semibold text-[14px] tracking-[0.1px] transition-colors duration-150 hover:bg-forest-leaf focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container"
            >
              Tentang Dinas
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
