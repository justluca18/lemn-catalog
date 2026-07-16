"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";

export default function HeaderCart() {
  const { totalItems } = useCart();

  return (
    <Link
      href="/cos"
      className="relative inline-flex items-center gap-2 border border-espresso/20 px-4 py-2 text-sm font-medium hover:border-moss hover:text-moss transition-colors"
    >
      Coș
      {totalItems > 0 && (
        <span className="bg-moss text-bone text-xs w-5 h-5 rounded-full flex items-center justify-center">
          {totalItems}
        </span>
      )}
    </Link>
  );
}
