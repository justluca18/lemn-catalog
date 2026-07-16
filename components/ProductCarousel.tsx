"use client";

import { useRef } from "react";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";

type Props = {
  title: string;
  badge?: string;
  viewAllHref: string;
  products: any[];
};

export default function ProductCarousel({ title, badge, viewAllHref, products }: Props) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  function scroll(direction: "left" | "right") {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction === "left" ? -640 : 640, behavior: "smooth" });
  }

  return (
    <section className="max-w-7xl mx-auto px-4 pb-24">
      <div className="flex items-center justify-between mb-6 gap-4">
        <div className="flex items-baseline gap-3">
          <h2 className="font-display text-2xl text-espresso">{title}</h2>
          {badge && <span className="spec-tag text-rust border-rust">{badge}</span>}
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <Link href={viewAllHref} className="text-sm text-moss underline hover:text-espresso whitespace-nowrap">
            Vezi toate
          </Link>
          <div className="flex gap-1">
            <button
              onClick={() => scroll("left")}
              aria-label="Produse anterioare"
              className="border border-espresso/20 w-8 h-8 flex items-center justify-center hover:border-cedar hover:text-cedar transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Produse următoare"
              className="border border-espresso/20 w-8 h-8 flex items-center justify-center hover:border-cedar hover:text-cedar transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2"
        style={{ scrollbarWidth: "none" }}
      >
        {products.map((p) => (
          <div key={p.id} className="min-w-[210px] w-[210px] shrink-0 snap-start">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
}
