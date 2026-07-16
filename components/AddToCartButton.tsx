"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-context";

type Props = {
  product: {
    productId: string;
    name: string;
    slug: string;
    priceCents: number;
    unit: string;
    image: string | null;
  };
  disabled?: boolean;
};

export default function AddToCartButton({ product, disabled }: Props) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="flex items-center gap-3">
      <input
        type="number"
        min={1}
        value={qty}
        onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
        className="w-20 border border-espresso/20 px-3 py-3 text-center"
        disabled={disabled}
      />
      <button
        onClick={handleAdd}
        disabled={disabled}
        className="flex-1 bg-moss text-bone px-6 py-3 font-medium hover:bg-espresso transition-colors disabled:bg-espresso/20 disabled:cursor-not-allowed"
      >
        {disabled ? "Indisponibil" : added ? "Adăugat ✓" : "Adaugă în coș"}
      </button>
    </div>
  );
}
