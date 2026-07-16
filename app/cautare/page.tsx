import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";
import Pagination from "@/components/Pagination";

const PER_PAGE = 24;

export default async function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string; page?: string };
}) {
  const q = (searchParams.q ?? "").trim();
  const page = Math.max(1, Number(searchParams.page) || 1);

  const where = q
    ? {
        active: true,
        OR: [
          { name: { contains: q, mode: "insensitive" as const } },
          { specie: { contains: q, mode: "insensitive" as const } },
          { description: { contains: q, mode: "insensitive" as const } },
        ],
      }
    : null;

  const [products, total] = where
    ? await Promise.all([
        prisma.product.findMany({
          where,
          orderBy: { createdAt: "desc" },
          skip: (page - 1) * PER_PAGE,
          take: PER_PAGE,
        }),
        prisma.product.count({ where }),
      ])
    : [[], 0];

  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));

  function buildHref(p: number) {
    const params = new URLSearchParams();
    params.set("q", q);
    if (p > 1) params.set("page", String(p));
    return `/cautare?${params.toString()}`;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="font-display text-3xl text-espresso mb-2">
        Rezultate căutare {q && <span className="text-espresso/50">pentru "{q}"</span>}
      </h1>
      <p className="text-espresso/50 mb-8">{total} produse găsite</p>

      {products.length > 0 ? (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} buildHref={buildHref} />
        </>
      ) : (
        <p className="text-espresso/50">
          {q ? "Niciun produs găsit. Încearcă alt cuvânt cheie." : "Scrie ceva în bara de căutare de sus."}
        </p>
      )}
    </div>
  );
}
