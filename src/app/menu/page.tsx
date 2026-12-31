import type { Metadata } from "next";
import { MenuCategories } from "@/components/menu/MenuCategories";
import { getSitePage } from "@/lib/pages";

const page = getSitePage("menu");

export const metadata: Metadata = {
  title: page.title,
  description:
    "Menú Açaí Factory — Signature Bowls, Baby & Chia, Drinks y Coco & Mango.",
};

export default function MenuPage() {
  return (
    <div className="pt-[var(--site-header-height,64px)]">
      <MenuCategories />
    </div>
  );
}
