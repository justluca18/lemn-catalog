"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Category = {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  featured: boolean;
  parentId: string | null;
  order: number;
  _count: { products: number };
};

const emptyForm = { name: "", parentId: "", image: "", featured: false };

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function load() {
    const res = await fetch("/api/admin/categorii");
    setCategories(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  function startEdit(cat: Category) {
    setForm({
      name: cat.name,
      parentId: cat.parentId ?? "",
      image: cat.image ?? "",
      featured: cat.featured,
    });
    setEditingId(cat.id);
  }

  function cancelEdit() {
    setForm(emptyForm);
    setEditingId(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const url = editingId ? `/api/admin/categorii/${editingId}` : "/api/admin/categorii";
    const method = editingId ? "PUT" : "POST";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      cancelEdit();
      load();
    } else {
      setError("Nu am putut salva categoria.");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Sigur vrei să ștergi această categorie?")) return;
    const res = await fetch(`/api/admin/categorii/${id}`, { method: "DELETE" });
    if (res.ok) {
      load();
    } else {
      const data = await res.json();
      alert(data.error || "Nu am putut șterge categoria.");
    }
  }

  const topLevel = categories.filter((c) => !c.parentId);

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <Link href="/admin" className="text-sm text-espresso/50 hover:text-moss">← Înapoi</Link>
      <h1 className="font-display text-3xl text-espresso mt-2 mb-8">Categorii</h1>

      <form onSubmit={handleSubmit} className="bg-white border border-espresso/10 p-5 mb-8 space-y-4">
        <h2 className="font-display text-lg text-espresso">
          {editingId ? "Editează categorie" : "Categorie nouă"}
        </h2>

        <div className="flex gap-3 flex-wrap">
          <div className="flex-1 min-w-[180px]">
            <label className="text-sm text-espresso/60 block mb-1">Nume categorie</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className="w-full border border-espresso/20 px-3 py-2"
              placeholder="ex: Tarase"
            />
          </div>
          <div className="flex-1 min-w-[180px]">
            <label className="text-sm text-espresso/60 block mb-1">Subcategorie a (opțional)</label>
            <select
              value={form.parentId}
              onChange={(e) => setForm({ ...form, parentId: e.target.value })}
              className="w-full border border-espresso/20 px-3 py-2"
            >
              <option value="">— categorie principală —</option>
              {topLevel.filter((c) => c.id !== editingId).map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="text-sm text-espresso/60 block mb-1">Link imagine reprezentativă (opțional)</label>
          <input
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            className="w-full border border-espresso/20 px-3 py-2"
            placeholder="https://..."
          />
          <p className="text-xs text-espresso/40 mt-1">Folosită doar dacă bifezi "arată mare pe pagina principală" mai jos.</p>
        </div>

        <label className="flex items-center gap-2 text-sm text-espresso/70">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => setForm({ ...form, featured: e.target.checked })}
          />
          Arată mare pe pagina principală
        </label>

        {error && <p className="text-rust text-sm">{error}</p>}

        <div className="flex gap-3">
          <button type="submit" className="bg-moss text-bone px-5 py-2 font-medium hover:bg-espresso">
            {editingId ? "Salvează modificările" : "Adaugă"}
          </button>
          {editingId && (
            <button type="button" onClick={cancelEdit} className="text-espresso/50 hover:text-rust">
              Anulează
            </button>
          )}
        </div>
      </form>

      <div className="space-y-2">
        {topLevel.map((cat) => (
          <div key={cat.id}>
            <div className="flex items-center justify-between bg-white border border-espresso/10 px-4 py-3">
              <div className="flex items-center gap-3">
                {cat.image && (
                  <img src={cat.image} alt="" className="w-10 h-10 object-cover rounded-sm" />
                )}
                <span className="font-medium text-espresso">{cat.name}</span>
                {cat.featured && <span className="spec-tag">pe homepage</span>}
              </div>
              <div className="flex items-center gap-3">
                <span className="spec-tag">{cat._count.products} produse</span>
                <button onClick={() => startEdit(cat)} className="text-sm text-espresso/60 hover:text-moss">Editează</button>
                <button onClick={() => handleDelete(cat.id)} className="text-sm text-espresso/40 hover:text-rust">Șterge</button>
              </div>
            </div>
            {categories
              .filter((c) => c.parentId === cat.id)
              .map((sub) => (
                <div key={sub.id} className="flex items-center justify-between bg-sawdust/50 border border-t-0 border-espresso/10 px-4 py-2 ml-6">
                  <span className="text-espresso/80 text-sm">{sub.name}</span>
                  <div className="flex items-center gap-3">
                    <span className="spec-tag">{sub._count.products} produse</span>
                    <button onClick={() => startEdit(sub)} className="text-sm text-espresso/60 hover:text-moss">Editează</button>
                    <button onClick={() => handleDelete(sub.id)} className="text-sm text-espresso/40 hover:text-rust">Șterge</button>
                  </div>
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}
