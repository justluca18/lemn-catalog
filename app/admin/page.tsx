import Link from "next/link";
import { prisma } from "@/lib/prisma";
import LogoutButton from "@/components/admin/LogoutButton";

export default async function AdminHome() {
  const [productCount, categoryCount, newOrderCount] = await Promise.all([
    prisma.product.count(),
    prisma.category.count(),
    prisma.order.count({ where: { status: "paid" } }),
  ]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-10">
        <h1 className="font-display text-3xl text-espresso">Panou de admin</h1>
        <LogoutButton />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Link
          href="/admin/comenzi"
          className="bg-white border border-espresso/10 hover:border-cedar p-6 block col-span-2"
        >
          <p className={`spec-tag mb-3 ${newOrderCount > 0 ? "text-rust border-rust" : ""}`}>
            {newOrderCount > 0 ? `${newOrderCount} comenzi noi` : "nicio comandă nouă"}
          </p>
          <p className="font-display text-xl text-espresso">Gestionează comenzi</p>
        </Link>
        <Link
          href="/admin/produse"
          className="bg-white border border-espresso/10 hover:border-cedar p-6 block"
        >
          <p className="spec-tag mb-3">{productCount} produse</p>
          <p className="font-display text-xl text-espresso">Gestionează produse</p>
        </Link>
        <Link
          href="/admin/categorii"
          className="bg-white border border-espresso/10 hover:border-cedar p-6 block"
        >
          <p className="spec-tag mb-3">{categoryCount} categorii</p>
          <p className="font-display text-xl text-espresso">Gestionează categorii</p>
        </Link>
      </div>

      <p className="mt-10 text-sm text-espresso/50">
        <Link href="/" className="underline hover:text-moss">Vezi site-ul public</Link>
      </p>
    </div>
  );
}
