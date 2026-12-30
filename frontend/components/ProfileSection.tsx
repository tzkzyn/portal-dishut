import { KPI_STATS, PROFILE_TIMELINE, type ProfileItem } from "@/data/homeData";
import {
  ArrowRightIcon,
  BookIcon,
  DocumentIcon,
  EcoIcon,
  EyeIcon,
  GroupsIcon,
  ParkIcon,
} from "./Icons";

function KpiIcon({ icon }: { icon: "park" | "groups" | "eco" }) {
  if (icon === "park") return <ParkIcon className="w-5 h-5" />;
  if (icon === "groups") return <GroupsIcon className="w-5 h-5" />;
  return <EcoIcon className="w-5 h-5" />;
}

function TimelineCardIcon({ icon }: { icon: ProfileItem["icon"] }) {
  if (icon === "book") return <BookIcon className="w-5 h-5" />;
  if (icon === "eye") return <EyeIcon className="w-5 h-5" />;
  return <DocumentIcon className="w-5 h-5" />;
}

const CARD_THEME: Record<
  ProfileItem["theme"],
  {
    bg: string;
    border: string;
    iconBg: string;
    iconText: string;
    arrowBg: string;
    arrowText: string;
    arrowHover: string;
  }
> = {
  blue: {
    bg: "bg-[#EFF6FF]",
    border: "border-[#DBEAFE]",
    iconBg: "bg-[#DBEAFE]",
    iconText: "text-[#2563EB]",
    arrowBg: "bg-[#EDE9FE]",
    arrowText: "text-[#6D28D9]",
    arrowHover: "hover:bg-[#DDD6FE]",
  },
  purple: {
    bg: "bg-[#F5F3FF]",
    border: "border-[#EDE9FE]",
    iconBg: "bg-[#EDE9FE]",
    iconText: "text-[#7C3AED]",
    arrowBg: "bg-[#7C3AED]",
    arrowText: "text-white",
    arrowHover: "hover:bg-[#6D28D9]",
  },
  pink: {
    bg: "bg-[#FDF2F8]",
    border: "border-[#FCE7F3]",
    iconBg: "bg-[#FCE7F3]",
    iconText: "text-[#DB2777]",
    arrowBg: "bg-[#A855F7]",
    arrowText: "text-white",
    arrowHover: "hover:bg-[#9333EA]",
  },
};

export function ProfileSection() {
  return (
    <section id="profil" className="bg-light-surface border-b border-light-outline-variant/40">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 md:py-12">
        {/* KPI Row (3 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {KPI_STATS.map((stat) => (
            <div
              key={stat.id}
              className="flex items-center gap-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant/70 px-5 py-4"
            >
              <div className="w-12 h-12 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center shrink-0">
                <KpiIcon icon={stat.icon} />
              </div>
              <div className="min-w-0">
                <p className="font-display font-bold text-[20px] leading-7 tracking-[0.25px] text-light-primary tabular-nums">
                  {stat.value}
                </p>
                <p className="text-[13px] leading-[18px] text-light-on-surface-variant truncate">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Profile Section Header */}
        <div className="mt-10 md:mt-12 max-w-2xl">
          <h2 className="font-display font-bold text-[20px] md:text-[22px] leading-7 tracking-[0.25px] uppercase text-[#0F172A]">
            Profil Dinas Kehutanan
          </h2>
          <p className="mt-2 text-[14px] leading-[22px] text-[#334155]">
            Mengelola kelestarian ekosistem hutan sekaligus memberdayakan ekonomi
            masyarakat sekitar hutan secara berkelanjutan.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-7 md:mt-8 pl-10 md:pl-12 space-y-5">
          {/* Vertical Line */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] md:left-[13px] top-8 bottom-8 w-[2px] bg-[#C4B5FD]"
          />

          {PROFILE_TIMELINE.map((item) => {
            const theme = CARD_THEME[item.theme];
            const badgeClass =
              item.badgeVariant === "success"
                ? "bg-[#DCFCE7] text-[#166534]"
                : "bg-[#E0E7FF] text-[#3730A3]";

            return (
              <div key={item.id} className="relative">
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-10 md:-left-12 top-1/2 -translate-y-1/2 w-6 h-6 md:w-7 md:h-7 rounded-full bg-white border-2 border-[#8B5CF6] flex items-center justify-center shadow-xs"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#7C3AED]" />
                </span>

                {/* Card */}
                <article
                  className={`rounded-2xl border ${theme.bg} ${theme.border} px-5 py-5 md:px-6 md:py-5 flex flex-col sm:flex-row sm:items-center gap-4 md:gap-5 transition-shadow duration-150 hover:shadow-sm`}
                >
                  <div
                    className={`w-11 h-11 rounded-full ${theme.iconBg} ${theme.iconText} flex items-center justify-center shrink-0`}
                  >
                    <TimelineCardIcon icon={item.icon} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-bold text-[17px] md:text-[18px] leading-6 text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[22px] text-[#334155]">
                      {item.description}
                    </p>
                    {item.meta && (
                      <p className="mt-2 text-[12px] font-medium text-[#475569]">
                        {item.meta}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4 shrink-0 pt-1 sm:pt-0">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-[12px] font-semibold tracking-[0.2px] ${badgeClass}`}
                    >
                      {item.badge}
                    </span>
                    <a
                      href={item.href}
                      aria-label={`Lihat bagian ${item.title}`}
                      className={`w-10 h-10 rounded-full ${theme.arrowBg} ${theme.arrowText} ${theme.arrowHover} inline-flex items-center justify-center transition-all duration-150 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]`}
                    >
                      <ArrowRightIcon className="w-4 h-4" />
                    </a>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
