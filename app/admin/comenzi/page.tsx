"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { formatPrice } from "@/lib/format";

type OrderItem = {
  id: string;
  quantity: number;
  priceCents: number;
  product: { name: string; unit: string };
};

type Order = {
  id: string;
  orderNumber: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string | null;
  shippingAddress: string;
  shippingMethod: string;
  shippingFeeCents: number;
  totalCents: number;
  status: string;
  createdAt: string;
  items: OrderItem[];
};

const STATUS_LABELS: Record<string, string> = {
  pending: "Neplătită",
  paid: "Nouă (plătită)",
  shipped: "Expediată",
  done: "Finalizată",
};

const STATUS_COLORS: Record<string, string> = {
  pending: "text-espresso/40 border-espresso/20",
  paid: "text-moss border-moss",
  shipped: "text-cedar border-cedar",
  done: "text-espresso/50 border-espresso/30",
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  async function load() {
    const res = await fetch("/api/admin/comenzi");
    setOrders(await res.json());
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function updateStatus(id: string, status: string) {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    await fetch(`/api/admin/comenzi/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return orders;
    return orders.filter((o) => {
      const orderNumberMatch = `#${o.orderNumber}`.includes(q) || String(o.orderNumber).includes(q);
      return (
        orderNumberMatch ||
        o.customerName.toLowerCase().includes(q) ||
        o.customerEmail.toLowerCase().includes(q) ||
        (o.customerPhone ?? "").toLowerCase().includes(q)
      );
    });
  }, [orders, query]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/admin" className="text-sm text-espresso/50 hover:text-moss">← Înapoi</Link>
      <h1 className="font-display text-3xl text-espresso mt-2 mb-6">Comenzi</h1>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Caută după nume, email, telefon sau nr. comandă (ex: 12)"
        className="w-full border border-espresso/20 px-4 py-3 mb-8"
      />

      {loading && <p className="text-espresso/50">Se încarcă...</p>}
      {!loading && orders.length === 0 && <p className="text-espresso/50">Nu ai încă nicio comandă.</p>}
      {!loading && orders.length > 0 && filtered.length === 0 && (
        <p className="text-espresso/50">Nicio comandă nu se potrivește cu "{query}".</p>
      )}

      <div className="space-y-3">
        {filtered.map((order) => (
          <div key={order.id} className="bg-white border border-espresso/10">
            <button
              onClick={() => setExpandedId(expandedId === order.id ? null : order.id)}
              className="w-full flex items-center justify-between px-5 py-4 text-left"
            >
              <div>
                <p className="font-medium text-espresso">
                  {order.customerName} <span className="text-espresso/40 text-sm">Comanda #{order.orderNumber}</span>
                </p>
                <p className="text-sm text-espresso/50">
                  {new Date(order.createdAt).toLocaleDateString("ro-RO", { day: "2-digit", month: "short", year: "numeric" })}
                  {" · "}
                  {order.items.length} produse · {formatPrice(order.totalCents)}
                </p>
              </div>
              <span className={`spec-tag ${STATUS_COLORS[order.status] ?? ""}`}>
                {STATUS_LABELS[order.status] ?? order.status}
              </span>
            </button>

            {expandedId === order.id && (
              <div className="px-5 pb-5 border-t border-espresso/10 pt-4">
                <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                  <div>
                    <p className="text-espresso/50">Contact</p>
                    <p className="text-espresso">{order.customerEmail}</p>
                    <p className="text-espresso">{order.customerPhone}</p>
                  </div>
                  <div>
                    <p className="text-espresso/50">
                      {order.shippingMethod === "delivery" ? "Adresă livrare" : "Ridicare personală · Adresă facturare"}
                    </p>
                    <p className="text-espresso">{order.shippingAddress}</p>
                  </div>
                </div>

                <table className="w-full text-sm mb-4">
                  <tbody>
                    {order.items.map((item) => (
                      <tr key={item.id} className="border-t border-espresso/10">
                        <td className="py-2">{item.product.name} × {item.quantity} {item.product.unit}</td>
                        <td className="py-2 text-right">{formatPrice(item.priceCents * item.quantity)}</td>
                      </tr>
                    ))}
                    {order.shippingFeeCents > 0 && (
                      <tr className="border-t border-espresso/10">
                        <td className="py-2">Transport</td>
                        <td className="py-2 text-right">{formatPrice(order.shippingFeeCents)}</td>
                      </tr>
                    )}
                    <tr className="border-t border-espresso/20 font-medium">
                      <td className="py-2">Total</td>
                      <td className="py-2 text-right">{formatPrice(order.totalCents)}</td>
                    </tr>
                  </tbody>
                </table>

                <div className="flex items-center gap-2">
                  <label className="text-sm text-espresso/60">Status:</label>
                  <select
                    value={order.status}
                    onChange={(e) => updateStatus(order.id, e.target.value)}
                    className="border border-espresso/20 px-3 py-1.5 text-sm"
                  >
                    {Object.entries(STATUS_LABELS).map(([value, label]) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
