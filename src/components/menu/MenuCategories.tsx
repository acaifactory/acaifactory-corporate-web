"use client";

import { useCallback, useEffect, useState } from "react";
import { menuCategories, type MenuCategoryId } from "@/lib/menu-assets";
import { cn } from "@/lib/utils";

const categoryIds = menuCategories.map((c) => c.id);

function categoryFromHash(): MenuCategoryId {
  if (typeof window === "undefined") return menuCategories[0].id;
  const hash = window.location.hash.replace("#", "");
  return categoryIds.includes(hash as MenuCategoryId)
    ? (hash as MenuCategoryId)
    : menuCategories[0].id;
}

export function MenuCategories() {
  const [activeId, setActiveId] = useState<MenuCategoryId>(menuCategories[0].id);

  useEffect(() => {
    const onHashChange = () => setActiveId(categoryFromHash());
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
  }, []);

  const active = menuCategories.find((c) => c.id === activeId) ?? menuCategories[0];

  return (
    <>
      <nav
        aria-label="Categorías del menú"
        className="sticky top-[var(--site-header-height,7rem)] z-40 border-b border-gray-200 bg-white/95 backdrop-blur-sm"
      >
        <div className="mx-auto flex w-full max-w-[1672px] flex-wrap items-stretch justify-center gap-2 px-3 py-3 sm:gap-3 sm:px-5 sm:py-4 lg:px-8 lg:py-5">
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
      </nav>

      <section
        role="tabpanel"
        id={`menu-panel-${active.id}`}
        aria-labelledby={`menu-tab-${active.id}`}
        className="w-full bg-white px-3 py-4 sm:px-5 sm:py-6 lg:px-8"
      >
        <div className="mx-auto w-full max-w-[1672px]">
          <a
            href={active.image}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver menú de ${active.label} en tamaño completo (abre otra pestaña)`}
            className="block overflow-hidden rounded-lg focus-visible:outline-2 focus-visible:outline-magenta-neon"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={active.id}
              src={active.image}
              alt={active.alt}
              className="block h-auto w-full object-contain"
              width={active.width}
              height={active.height}
              decoding="async"
            />
          </a>
          <p className="mt-3 text-center text-sm text-gray-700 sm:hidden">
            Toca el menú para verlo en tamaño completo.
          </p>
        </div>
      </section>
    </>
  );
}
