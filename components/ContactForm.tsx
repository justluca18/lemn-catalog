"use client";

import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError("");

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } else {
      const data = await res.json();
      setError(data.error || "A apărut o eroare.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="bg-sawdust/50 p-6 text-center">
        <p className="text-espresso">Mulțumim! Am primit mesajul tău și revenim curând.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="text-sm text-espresso/60 block mb-1">Nume</label>
        <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border border-espresso/20 px-4 py-3" />
      </div>
      <div>
        <label className="text-sm text-espresso/60 block mb-1">Email</label>
        <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border border-espresso/20 px-4 py-3" />
      </div>
      <div>
        <label className="text-sm text-espresso/60 block mb-1">Mesaj</label>
        <textarea required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full border border-espresso/20 px-4 py-3" rows={5} />
      </div>
      {error && <p className="text-rust text-sm">{error}</p>}
      <button
        type="submit"
        disabled={status === "loading"}
        className="bg-moss text-bone px-6 py-3 font-medium hover:bg-espresso transition-colors disabled:opacity-50"
      >
        {status === "loading" ? "Se trimite..." : "Trimite mesajul"}
      </button>
    </form>
  );
}
