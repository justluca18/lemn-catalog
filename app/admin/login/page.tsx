"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      router.push("/admin");
      router.refresh();
    } else {
      setError("Parolă greșită. Încearcă din nou.");
    }
  }

  return (
    <div className="max-w-sm mx-auto px-4 py-24">
      <h1 className="font-display text-2xl text-espresso mb-6">Panou de admin</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="password"
          placeholder="Parolă"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-espresso/20 px-4 py-3"
          autoFocus
        />
        {error && <p className="text-rust text-sm">{error}</p>}
        <button
          type="submit"
          className="w-full bg-moss text-bone px-6 py-3 font-medium hover:bg-espresso transition-colors"
        >
          Intră
        </button>
      </form>
    </div>
  );
}
