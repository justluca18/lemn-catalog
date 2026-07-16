import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";
import Pagination from "@/components/Pagination";
import Link from "next/link";
import { notFound } from "next/navigation";

const PER_PAGE = 24;

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: { sub?: string; page?: string };
}) {
  const category = await prisma.category.findUnique({
    where: { slug: params.slug },
    include: { children: { orderBy: { order: "asc" } } },
  });

  if (!category) notFound();

  const page = Math.max(1, Number(searchParams.page) || 1);

  // Implicit aratam produsele din categoria mare SI din toate subcategoriile ei.
  // Daca e selectata o subcategorie anume (?sub=...), aratam doar produsele acesteia.
  const activeSub = category.children.find((c) => c.slug === searchParams.sub);

  const categoryIds = activeSub
    ? [activeSub.id]
    : [category.id, ...category.children.map((c) => c.id)];

  const where = { active: true, categoryId: { in: categoryIds } };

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

  function buildHref(p: number) {
    const params = new URLSearchParams();
    if (activeSub) params.set("sub", activeSub.slug);
    if (p > 1) params.set("page", String(p));
    const qs = params.toString();
    return `/categorie/${category!.slug}${qs ? `?${qs}` : ""}`;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <nav className="text-sm text-espresso/50 mb-4">
        <Link href="/" className="hover:text-moss">Acasă</Link> / {category.name}
        {activeSub && <> / {activeSub.name}</>}
      </nav>
      <h1 className="font-display text-4xl text-espresso mb-2">{category.name}</h1>
      <p className="text-espresso/50 mb-8">{total} produse</p>

      {category.children.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-10">
          <Link
            href={`/categorie/${category.slug}`}
            className={`spec-tag transition-colors ${!activeSub ? "bg-cedar text-bone" : "hover:bg-cedar hover:text-bone"}`}
          >
            Toate
          </Link>
          {category.children.map((sub) => (
            <Link
              key={sub.id}
              href={`/categorie/${category.slug}?sub=${sub.slug}`}
              className={`spec-tag transition-colors ${activeSub?.id === sub.id ? "bg-cedar text-bone" : "hover:bg-cedar hover:text-bone"}`}
            >
              {sub.name}
            </Link>
          ))}
        </div>
      )}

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
        <p className="text-espresso/50">Nu sunt încă produse în această categorie.</p>
      )}
    </div>
  );
}
