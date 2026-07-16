"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/format";
import { SHIPPING_FEE_CENTS } from "@/lib/shipping";

export default function CheckoutPage() {
  const { items, totalCents } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [shippingMethod, setShippingMethod] = useState<"pickup" | "delivery">("pickup");
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <p className="text-espresso/60">Coșul tău e gol.</p>
      </div>
    );
  }

  const shippingFee = shippingMethod === "delivery" ? SHIPPING_FEE_CENTS : 0;
  const grandTotal = totalCents + shippingFee;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
        customer: form,
        shippingMethod,
      }),
    });

    const data = await res.json();

    if (res.ok && data.url) {
      window.location.href = data.url; // trimite clientul catre pagina de plata Stripe
    } else {
      setError(data.error || "A apărut o eroare. Încearcă din nou.");
      setLoading(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-12">
      <h1 className="font-display text-3xl text-espresso mb-8">Finalizează comanda</h1>

      <div className="bg-sawdust/50 p-4 mb-8 space-y-1">
        <div className="flex items-center justify-between text-espresso/70">
          <span>{items.length} produse în coș</span>
          <span>{formatPrice(totalCents)}</span>
        </div>
        <div className="flex items-center justify-between text-espresso/70">
          <span>Transport</span>
          <span>{shippingFee > 0 ? formatPrice(shippingFee) : "Gratuit"}</span>
        </div>
        <div className="flex items-center justify-between font-display text-xl text-moss pt-1 border-t border-espresso/10">
          <span>Total</span>
          <span>{formatPrice(grandTotal)}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm text-espresso/60 block mb-2">Metodă de livrare</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setShippingMethod("pickup")}
              className={`border px-4 py-3 text-left transition-colors ${
                shippingMethod === "pickup" ? "border-cedar bg-sawdust/50" : "border-espresso/20 hover:border-cedar/50"
              }`}
            >
              <p className="font-medium text-espresso">Ridicare personală</p>
              <p className="text-sm text-espresso/50">Gratuit, din depozit</p>
            </button>
            <button
              type="button"
              onClick={() => setShippingMethod("delivery")}
              className={`border px-4 py-3 text-left transition-colors ${
                shippingMethod === "delivery" ? "border-cedar bg-sawdust/50" : "border-espresso/20 hover:border-cedar/50"
              }`}
            >
              <p className="font-medium text-espresso">Livrare</p>
              <p className="text-sm text-espresso/50">{formatPrice(SHIPPING_FEE_CENTS)}</p>
            </button>
          </div>
          <p className="text-xs text-espresso/40 mt-2">
            Pentru cantități mari, te putem contacta telefonic pentru a confirma costul exact de transport.
          </p>
        </div>

        <div>
          <label className="text-sm text-espresso/60 block mb-1">Nume complet</label>
          <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border border-espresso/20 px-4 py-3" />
        </div>
        <div>
          <label className="text-sm text-espresso/60 block mb-1">Email</label>
          <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border border-espresso/20 px-4 py-3" />
        </div>
        <div>
          <label className="text-sm text-espresso/60 block mb-1">Telefon</label>
          <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full border border-espresso/20 px-4 py-3" />
        </div>
        <div>
          <label className="text-sm text-espresso/60 block mb-1">
            {shippingMethod === "delivery" ? "Adresă de livrare" : "Adresă (facturare)"}
          </label>
          <textarea required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full border border-espresso/20 px-4 py-3" rows={3} />
        </div>

        {error && <p className="text-rust text-sm">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-moss text-bone px-6 py-4 font-medium hover:bg-espresso transition-colors disabled:opacity-50"
        >
          {loading ? "Se procesează..." : "Continuă spre plată"}
        </button>

        <p className="text-xs text-espresso/40 text-center">Preț cu TVA inclus.</p>
      </form>
    </div>
  );
}
