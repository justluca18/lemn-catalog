"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/format";

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalCents } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-3xl text-espresso mb-4">Coșul tău e gol</h1>
        <Link href="/" className="text-moss underline">Vezi catalogul</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="font-display text-3xl text-espresso mb-8">Coșul tău</h1>

      <div className="divide-y divide-espresso/10 border-y border-espresso/10 mb-8">
        {items.map((item) => (
          <div key={item.productId} className="flex items-center gap-4 py-4">
            <div className="relative w-20 h-20 bg-sawdust shrink-0">
              {item.image && (
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              )}
            </div>
            <div className="flex-1">
              <Link href={`/produs/${item.slug}`} className="font-medium text-espresso hover:text-moss">
                {item.name}
              </Link>
              <p className="text-sm text-espresso/50">{formatPrice(item.priceCents)} / {item.unit}</p>
            </div>
            <input
              type="number"
              min={1}
              value={item.quantity}
              onChange={(e) => updateQuantity(item.productId, Number(e.target.value))}
              className="w-16 border border-espresso/20 px-2 py-2 text-center"
            />
            <p className="w-24 text-right font-medium">
              {formatPrice(item.priceCents * item.quantity)}
            </p>
            <button
              onClick={() => removeItem(item.productId)}
              className="text-espresso/40 hover:text-rust text-sm"
            >
              Șterge
            </button>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mb-8">
        <span className="font-display text-xl text-espresso">Total</span>
        <span className="font-display text-2xl text-moss">{formatPrice(totalCents)}</span>
      </div>

      <Link
        href="/checkout"
        className="block text-center bg-moss text-bone px-6 py-4 font-medium hover:bg-espresso transition-colors"
      >
        Continuă spre plată
      </Link>
    </div>
  );
}
