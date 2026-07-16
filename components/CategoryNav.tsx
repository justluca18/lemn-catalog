"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type SubCategory = { id: string; name: string; slug: string };
type Category = { id: string; name: string; slug: string; children: SubCategory[] };

export default function CategoryNav({ categories }: { categories: Category[] }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={wrapperRef} className="relative ml-auto">
      <button
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-2 text-sm font-medium px-4 py-2.5 border transition-colors ${
          open ? "bg-espresso text-bone border-espresso" : "border-cedar/40 text-espresso hover:border-cedar"
        }`}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="4" y1="7" x2="20" y2="7" strokeLinecap="round" />
          <line x1="4" y1="12" x2="20" y2="12" strokeLinecap="round" />
          <line x1="4" y1="17" x2="14" y2="17" strokeLinecap="round" />
        </svg>
        Categorii
      </button>

      {open && (
        <>
          {/* Sageata mica ce leaga vizual butonul de panou */}
          <div className="absolute right-5 top-full w-3 h-3 bg-bone border-t border-l border-cedar/20 rotate-45 -mt-1.5 z-50" />

          <div className="absolute right-0 top-full mt-2 bg-bone border border-cedar/20 shadow-lg z-40 w-[600px] max-w-[90vw]">
            <p className="font-display text-sm text-cedar px-6 pt-5 pb-1 tracking-wide">Toate categoriile</p>
            <div className="grid grid-cols-3 gap-x-6 gap-y-5 px-6 py-5">
              {categories.map((cat) => (
                <div key={cat.id}>
                  <Link
                    href={`/categorie/${cat.slug}`}
                    onClick={() => setOpen(false)}
                    className="font-display text-base text-espresso hover:text-moss block mb-1.5 pb-1 border-b border-espresso/10"
                  >
                    {cat.name}
                  </Link>
                  {cat.children.map((sub) => (
                    <Link
                      key={sub.id}
                      href={`/categorie/${cat.slug}?sub=${sub.slug}`}
                      onClick={() => setOpen(false)}
                      className="block text-sm text-espresso/60 hover:text-moss py-0.5"
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
            <Link
              href="/categorii"
              onClick={() => setOpen(false)}
              className="block text-center text-sm text-moss hover:text-espresso border-t border-espresso/10 py-3"
            >
              Vezi tot directorul de categorii →
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
