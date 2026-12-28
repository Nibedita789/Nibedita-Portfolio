import React from "react";
import {
  LuPuzzle,
  LuScissors,
  LuPalette,
  LuPencil,
  LuShirt,
  LuMusic,
  LuSparkles,
} from "react-icons/lu";

export interface CreativeItem {
  emoji?: string;
  title: string;
  description: string;
}

export interface CreativeSectionProps {
  items: CreativeItem[];
}

interface CreativeStyle {
  tag: string;
  icon: React.ReactNode;
  watermark: React.ReactNode;
  iconWrap: string;
  glow: string;
  surface: string;
  tagClass: string;
  wide?: boolean;
  metaNote: string;
}

function getCreativeStyle(title: string, idx: number): CreativeStyle {
  const lower = title.toLowerCase();

  if (lower.includes("puzzle")) {
    return {
      tag: "Spatial Logic",
      icon: <LuPuzzle className="h-5 w-5" />,
      watermark: <LuPuzzle className="h-28 w-28" />,
      iconWrap:
        "bg-[#5b46f6] text-white shadow-[0_10px_24px_rgba(91,70,246,0.28)]",
      glow: "bg-[#5b46f6]/15",
      surface: "from-[#f6f4ff] via-white to-[#eef2ff]",
      tagClass: "text-[#5b46f6]",
      wide: true,
      metaNote: "Pattern recognition · Focus",
    };
  }
  if (lower.includes("paper") || lower.includes("craft")) {
    return {
      tag: "Handmade",
      icon: <LuScissors className="h-5 w-5" />,
      watermark: <LuScissors className="h-24 w-24" />,
      iconWrap:
        "bg-[#f97316] text-white shadow-[0_10px_24px_rgba(249,115,22,0.26)]",
      glow: "bg-[#fb923c]/18",
      surface: "from-[#fff8f1] via-white to-[#fff1f2]",
      tagClass: "text-[#ea580c]",
      metaNote: "Tactile detail",
    };
  }
  if (lower.includes("clay")) {
    return {
      tag: "Sculpting",
      icon: <LuPalette className="h-5 w-5" />,
      watermark: <LuPalette className="h-24 w-24" />,
      iconWrap:
        "bg-[#0891b2] text-white shadow-[0_10px_24px_rgba(8,145,178,0.26)]",
      glow: "bg-[#06b6d4]/18",
      surface: "from-[#ecfeff] via-white to-[#f0f9ff]",
      tagClass: "text-[#0e7490]",
      metaNote: "Form & texture",
    };
  }
  if (lower.includes("drawing") || lower.includes("sketch")) {
    return {
      tag: "Observation",
      icon: <LuPencil className="h-5 w-5" />,
      watermark: <LuPencil className="h-24 w-24" />,
      iconWrap:
        "bg-[#14131a] text-white shadow-[0_10px_24px_rgba(20,19,26,0.24)]",
      glow: "bg-[#6366f1]/14",
      surface: "from-[#f8fafc] via-white to-[#f4f3fa]",
      tagClass: "text-[#334155]",
      metaNote: "Line & proportion",
    };
  }
  if (lower.includes("fashion") || lower.includes("outfit")) {
    return {
      tag: "Styling",
      icon: <LuShirt className="h-5 w-5" />,
      watermark: <LuShirt className="h-24 w-24" />,
      iconWrap:
        "bg-[#db2777] text-white shadow-[0_10px_24px_rgba(219,39,119,0.25)]",
      glow: "bg-[#ec4899]/16",
      surface: "from-[#fdf2f8] via-white to-[#faf5ff]",
      tagClass: "text-[#be185d]",
      metaNote: "Color & silhouette",
    };
  }
  if (lower.includes("music") || lower.includes("performance")) {
    return {
      tag: "Expression",
      icon: <LuMusic className="h-5 w-5" />,
      watermark: <LuMusic className="h-28 w-28" />,
      iconWrap:
        "bg-[#059669] text-white shadow-[0_10px_24px_rgba(5,150,105,0.25)]",
      glow: "bg-[#10b981]/16",
      surface: "from-[#ecfdf5] via-white to-[#f0fdfa]",
      tagClass: "text-[#047857]",
      wide: true,
      metaNote: "Rhythm · Stage presence",
    };
  }

  return {
    tag: "Studio",
    icon: <LuSparkles className="h-5 w-5" />,
    watermark: <LuSparkles className="h-24 w-24" />,
    iconWrap:
      "bg-[#5b46f6] text-white shadow-[0_10px_24px_rgba(91,70,246,0.25)]",
    glow: "bg-[#5b46f6]/15",
    surface: "from-[#f6f4ff] via-white to-white",
    tagClass: "text-[#5b46f6]",
    wide: idx === 0,
    metaNote: "Creative play",
  };
}

export const CreativeSection: React.FC<CreativeSectionProps> = ({ items }) => {
  return (
    <section id="privateCreative" className="py-24">
      <div className="mx-auto w-[min(1160px,92%)]">
        {/* Clean Editorial Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-[#14131a]/10 pb-6">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#5b46f6]">
              Off-Clock Studio
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-[-0.035em] text-[#14131a] sm:text-5xl">
              Creative{" "}
              <span className="bg-gradient-to-r from-[#5b46f6] via-[#a855f7] to-[#ec4899] bg-clip-text text-transparent">
                Side
              </span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-[#645d75]">
            Beyond code — hands-on craft, sketching, styling, and creative play.
          </p>
        </div>

        {/* Balanced Asymmetric Bento Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => {
            const style = getCreativeStyle(item.title, idx);

            return (
              <article
                key={`${item.title}-${idx}`}
                className={`group relative flex min-h-[184px] flex-col justify-between overflow-hidden rounded-[26px] bg-gradient-to-br p-6 shadow-[0_2px_8px_rgba(20,19,26,0.03),0_16px_36px_rgba(20,19,26,0.055)] ring-1 ring-[#14131a]/[0.06] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_6px_16px_rgba(20,19,26,0.05),0_26px_52px_rgba(20,19,26,0.1)] hover:ring-[#14131a]/[0.12] ${
                  style.surface
                } ${style.wide ? "lg:col-span-2" : ""}`}
              >
                {/* Ambient glow */}
                <div
                  className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full blur-3xl transition-transform duration-500 group-hover:scale-125 ${style.glow}`}
                />

                {/* Subtle watermark icon on right */}
                <div
                  className={`pointer-events-none absolute -bottom-4 -right-3 opacity-[0.06] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 ${style.tagClass}`}
                >
                  {style.watermark}
                </div>

                {/* Top Row */}
                <div className="relative flex items-center justify-between gap-3">
                  <div
                    className={`grid h-11 w-11 place-items-center rounded-2xl transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105 ${style.iconWrap}`}
                  >
                    {style.icon}
                  </div>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-[0.2em] ${style.tagClass}`}
                  >
                    {style.tag}
                  </span>
                </div>

                {/* Bottom Copy (splits into 2 clean columns on wide cards) */}
                <div
                  className={`relative mt-5 ${
                    style.wide
                      ? "grid gap-2 sm:grid-cols-[1.15fr_0.85fr] sm:items-end sm:gap-6"
                      : ""
                  }`}
                >
                  <div>
                    <h3 className="text-lg font-extrabold leading-snug tracking-[-0.02em] text-[#14131a]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5c576b]">
                      {item.description}
                    </p>
                  </div>

                  {style.wide && (
                    <div className="flex items-center sm:justify-end">
                      <span className="inline-flex items-center rounded-full bg-white/80 px-3 py-1 text-[11px] font-semibold text-[#4e4760] ring-1 ring-[#14131a]/[0.07] backdrop-blur-xs">
                        {style.metaNote}
                      </span>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
