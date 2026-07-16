"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatPrice } from "@/lib/format";

type Category = { id: string; name: string; parentId: string | null };
type Product = {
  id: string;
  name: string;
  slug: string;
  priceCents: number;
  offerPriceCents: number | null;
  newArrival: boolean;
  unit: string;
  stock: number;
  active: boolean;
  images: string[];
  description: string | null;
  specie: string | null;
  grosimeMm: number | null;
  latimeMm: number | null;
  lungimeText: string | null;
  clasaCalit: string | null;
  profil: string | null;
  tratament: string | null;
  categoryId: string;
  category: { name: string };
};

const emptyForm = {
  name: "", price: "", offerPrice: "", unit: "m2", stock: "0", categoryId: "",
  description: "", images: "", specie: "", grosimeMm: "", latimeMm: "",
  lungimeText: "", clasaCalit: "", profil: "", tratament: "", active: true, newArrival: false,
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);

  async function load() {
    const [p, c] = await Promise.all([
      fetch("/api/admin/produse").then((r) => r.json()),
      fetch("/api/admin/categorii").then((r) => r.json()),
    ]);
    setProducts(p);
    setCategories(c);
  }

  useEffect(() => {
    load();
  }, []);

  function startNew() {
    setForm({ ...emptyForm, categoryId: categories[0]?.id ?? "" });
    setEditingId(null);
    setShowForm(true);
  }

  function startEdit(p: Product) {
    setForm({
      name: p.name,
      price: (p.priceCents / 100).toString(),
      offerPrice: p.offerPriceCents ? (p.offerPriceCents / 100).toString() : "",
      unit: p.unit,
      stock: p.stock.toString(),
      categoryId: p.categoryId,
      description: p.description ?? "",
      images: p.images.join(", "),
      specie: p.specie ?? "",
      grosimeMm: p.grosimeMm?.toString() ?? "",
      latimeMm: p.latimeMm?.toString() ?? "",
      lungimeText: p.lungimeText ?? "",
      clasaCalit: p.clasaCalit ?? "",
      profil: p.profil ?? "",
      tratament: p.tratament ?? "",
      active: p.active,
      newArrival: p.newArrival,
    });
    setEditingId(p.id);
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      ...form,
      images: form.images.split(",").map((s) => s.trim()).filter(Boolean),
    };
    const url = editingId ? `/api/admin/produse/${editingId}` : "/api/admin/produse";
    const method = editingId ? "PUT" : "POST";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setShowForm(false);
      load();
    } else {
      alert("Nu am putut salva produsul. Verifică datele completate.");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Sigur vrei să ștergi acest produs?")) return;
    await fetch(`/api/admin/produse/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/admin" className="text-sm text-espresso/50 hover:text-moss">← Înapoi</Link>
      <div className="flex items-center justify-between mt-2 mb-8">
        <h1 className="font-display text-3xl text-espresso">Produse</h1>
        <button onClick={startNew} className="bg-moss text-bone px-5 py-2 font-medium hover:bg-espresso">
          + Produs nou
        </button>
      </div>

      {categories.length === 0 && (
        <p className="text-rust mb-6">
          Trebuie să adaugi mai întâi o categorie în <Link href="/admin/categorii" className="underline">pagina de categorii</Link>.
        </p>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white border border-espresso/10 p-6 mb-8 grid grid-cols-2 gap-4">
          <h2 className="col-span-2 font-display text-xl text-espresso">
            {editingId ? "Editează produs" : "Produs nou"}
          </h2>

          <Field label="Nume produs" span2>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" />
          </Field>

          <Field label="Categorie">
            <select required value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} className="input">
              <option value="">alege...</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </Field>

          <Field label="Preț (lei)">
            <input required type="number" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="input" />
          </Field>

          <Field label="Preț ofertă (lei, opțional)">
            <input type="number" step="0.01" value={form.offerPrice} onChange={(e) => setForm({ ...form, offerPrice: e.target.value })} className="input" placeholder="lasă gol dacă nu e la ofertă" />
          </Field>

          <Field label="Unitate de preț">
            <select value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} className="input">
              <option value="m2">m² (metru pătrat)</option>
              <option value="ml">ml (metru liniar)</option>
              <option value="buc">buc (bucată)</option>
              <option value="mc">mc (metru cub)</option>
            </select>
          </Field>

          <Field label="Stoc disponibil">
            <input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className="input" />
          </Field>

          <Field label="Specie lemn">
            <input value={form.specie} onChange={(e) => setForm({ ...form, specie: e.target.value })} className="input" placeholder="ex: Molid" />
          </Field>

          <Field label="Grosime (mm)">
            <input type="number" value={form.grosimeMm} onChange={(e) => setForm({ ...form, grosimeMm: e.target.value })} className="input" />
          </Field>

          <Field label="Lățime (mm)">
            <input type="number" value={form.latimeMm} onChange={(e) => setForm({ ...form, latimeMm: e.target.value })} className="input" />
          </Field>

          <Field label="Lungime">
            <input value={form.lungimeText} onChange={(e) => setForm({ ...form, lungimeText: e.target.value })} className="input" placeholder="ex: 3.0m - 4.0m sau la cerere" />
          </Field>

          <Field label="Clasă calitate">
            <input value={form.clasaCalit} onChange={(e) => setForm({ ...form, clasaCalit: e.target.value })} className="input" placeholder="ex: AB" />
          </Field>

          <Field label="Profil">
            <input value={form.profil} onChange={(e) => setForm({ ...form, profil: e.target.value })} className="input" placeholder="ex: Riflat" />
          </Field>

          <Field label="Tratament">
            <input value={form.tratament} onChange={(e) => setForm({ ...form, tratament: e.target.value })} className="input" placeholder="ex: Termotratat" />
          </Field>

          <Field label="Link-uri poze (separate prin virgulă)" span2>
            <input value={form.images} onChange={(e) => setForm({ ...form, images: e.target.value })} className="input" placeholder="https://... , https://..." />
          </Field>

          <Field label="Descriere" span2>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input" rows={3} />
          </Field>

          <label className="flex items-center gap-2 col-span-2 text-sm text-espresso/70">
            <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} />
            Produs activ (vizibil pe site)
          </label>

          <label className="flex items-center gap-2 col-span-2 text-sm text-espresso/70">
            <input type="checkbox" checked={form.newArrival} onChange={(e) => setForm({ ...form, newArrival: e.target.checked })} />
            Arată la "Produse noi în stoc" pe pagina principală
          </label>

          <div className="col-span-2 flex gap-3">
            <button type="submit" className="bg-moss text-bone px-6 py-2 font-medium hover:bg-espresso">
              Salvează
            </button>
            <button type="button" onClick={() => setShowForm(false)} className="text-espresso/50 hover:text-rust">
              Anulează
            </button>
          </div>
        </form>
      )}

      <div className="space-y-2">
        {products.map((p) => (
          <div key={p.id} className="flex items-center justify-between bg-white border border-espresso/10 px-4 py-3">
            <div>
              <p className="font-medium text-espresso">
                {p.name} {!p.active && <span className="text-xs text-rust">(ascuns)</span>} {p.offerPriceCents && <span className="text-xs text-rust">(la ofertă)</span>}
              </p>
              <p className="text-sm text-espresso/50">{p.category.name} · {formatPrice(p.priceCents)}/{p.unit} · stoc {p.stock}</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => startEdit(p)} className="text-sm text-espresso/60 hover:text-moss">Editează</button>
              <button onClick={() => handleDelete(p.id)} className="text-sm text-espresso/40 hover:text-rust">Șterge</button>
            </div>
          </div>
        ))}
      </div>

      <style jsx global>{`
        .input {
          border: 1px solid rgba(43, 33, 25, 0.2);
          padding: 0.5rem 0.75rem;
          width: 100%;
        }
      `}</style>
    </div>
  );
}

function Field({ label, children, span2 }: { label: string; children: React.ReactNode; span2?: boolean }) {
  return (
    <div className={span2 ? "col-span-2" : ""}>
      <label className="text-sm text-espresso/60 block mb-1">{label}</label>
      {children}
    </div>
  );
}
