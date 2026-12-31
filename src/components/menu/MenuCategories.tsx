"use client";

import { useCallback, useEffect, useState } from "react";
import { menuCategories, type MenuCategoryId } from "@/lib/menu-assets";
import { cn } from "@/lib/utils";

const categoryIds = menuCategories.map((c) => c.id);
type MenuFormat = "auto" | "vertical" | "horizontal";
const formats: { value: MenuFormat; label: string }[] = [
  { value: "auto", label: "Auto" },
  { value: "vertical", label: "Vertical" },
  { value: "horizontal", label: "Horizontal" },
];
const portraitMedia = "(max-width: 1023px), (pointer: coarse) and (orientation: portrait), (max-device-width: 1023px) and (orientation: portrait)";

function categoryFromHash(): MenuCategoryId {
  if (typeof window === "undefined") return menuCategories[0].id;
  const hash = window.location.hash.replace("#", "");
  return categoryIds.includes(hash as MenuCategoryId)
    ? (hash as MenuCategoryId)
    : menuCategories[0].id;
}

export function MenuCategories() {
  const [activeId, setActiveId] = useState<MenuCategoryId>(menuCategories[0].id);
  const [format, setFormat] = useState<MenuFormat>("auto");

  useEffect(() => {
    const onHashChange = () => {
      setActiveId(categoryFromHash());
      const mode = new URLSearchParams(window.location.search).get("format");
      setFormat(mode === "vertical" || mode === "horizontal" ? mode : "auto");
    };
    const animationFrame = window.requestAnimationFrame(onHashChange);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  const selectCategory = useCallback((id: MenuCategoryId) => {
    setActiveId(id);
    const next = `#${id}`;
    if (window.location.hash !== next) {
      window.history.replaceState(null, "", next);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const selectFormat = (value: MenuFormat) => {
    setFormat(value);
    const url = new URL(window.location.href);
    if (value === "auto") url.searchParams.delete("format");
    else url.searchParams.set("format", value);
    window.history.replaceState(null, "", url);
  };

  const vertical = format === "vertical";
  const active = menuCategories.find((c) => c.id === activeId) ?? menuCategories[0];

  return (
    <>
      <nav
        aria-label="Categorías del menú"
        className="lg:sticky lg:top-[var(--site-header-height,64px)] z-40 border-b border-gray-200 bg-white/95 backdrop-blur-sm"
      >
        <div role="tablist" className="flex w-full flex-wrap items-stretch justify-center gap-2 px-3 py-2 sm:gap-3 sm:px-5 lg:px-8 lg:py-3">
          {menuCategories.map((category) => {
            const selected = category.id === activeId;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                id={`menu-tab-${category.id}`}
                aria-selected={selected}
                aria-controls={`menu-panel-${category.id}`}
                onClick={() => selectCategory(category.id)}
                className={cn(
                  "font-display min-h-11 rounded-full px-3 py-2 text-xs font-extrabold uppercase leading-snug tracking-wide transition sm:px-5 sm:py-3 sm:text-sm lg:px-7 lg:text-lg",
                  selected
                    ? "bg-magenta-neon text-white shadow-[0_16px_64px_rgba(255,20,147,0.35)]"
                    : "bg-gray-100 text-ink hover:bg-gray-200"
                )}
              >
                {category.label}
              </button>
            );
          })}
        </div>
        <div role="group" aria-label="Formato del menú" className="flex flex-wrap items-center justify-center gap-2 px-3 pb-3 text-sm">
          <span className="font-semibold text-soft-ink">Formato:</span>
          {formats.map(({ value, label }) => (
            <button key={value} type="button" aria-pressed={format === value} onClick={() => selectFormat(value)}
              className={cn("min-h-10 rounded-full border px-3 py-1.5 font-semibold transition", format === value ? "border-magenta-neon bg-magenta-neon text-white" : "border-gray-300 bg-white text-ink hover:bg-gray-100")}>
              {label}
            </button>
          ))}
        </div>
      </nav>

      <section
        role="tabpanel"
        id={`menu-panel-${active.id}`}
        aria-labelledby={`menu-tab-${active.id}`}
        className="w-full bg-white"
      >
        <picture key={`${active.id}-${format}`} className={cn("block w-full", vertical && "mx-auto max-w-[760px]")} data-menu-art="responsive">
          {format === "auto" && (
            <source media={portraitMedia} srcSet={active.mobileImage} width={active.mobileWidth} height={active.mobileHeight} />
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={vertical ? active.mobileImage : active.image}
            alt={active.alt}
            className="block h-auto w-full object-contain"
            width={vertical ? active.mobileWidth : active.width}
            height={vertical ? active.mobileHeight : active.height}
            decoding="async"
          />
        </picture>
      </section>
    </>
  );
}
