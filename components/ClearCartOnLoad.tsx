"use client";

import { useEffect } from "react";
import { useCart } from "@/lib/cart-context";

export default function ClearCartOnLoad() {
  const { clearCart, ready } = useCart();

  useEffect(() => {
    if (ready) clearCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  return null;
}
