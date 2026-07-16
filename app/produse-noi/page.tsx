import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";
import Pagination from "@/components/Pagination";

const PER_PAGE = 24;

export default async function NewArrivalsPage({
  searchParams,
}: {
  searchParams: { page?: string };
}) {
  const page = Math.max(1, Number(searchParams.page) || 1);
  const hasMarked = await prisma.product.count({ where: { active: true, newArrival: true } });
  const where = hasMarked > 0 ? { active: true, newArrival: true } : { active: true };

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PER_PAGE,
      take: PER_PAGE,
    }),
    prisma.product.count({ where }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="font-display text-4xl text-espresso mb-2">Produse noi în stoc</h1>
      <p className="text-espresso/50 mb-8">{total} produse</p>

      {products.length > 0 ? (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} buildHref={(p) => `/produse-noi?page=${p}`} />
        </>
      ) : (
        <p className="text-espresso/50">Încă nu sunt produse adăugate.</p>
      )}
    </div>
  );
}
