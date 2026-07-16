import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import ProductCarousel from "@/components/ProductCarousel";

export default async function HomePage() {
  const allTopCategories = await prisma.category.findMany({
    where: { parentId: null },
    orderBy: { order: "asc" },
    include: { _count: { select: { products: true } } },
  });

  // Aratam categoriile marcate ca "featured" din admin; daca inca nu ai marcat niciuna,
  // aratam primele 6 ca sa nu ramana sectiunea goala.
  const featuredCategories = allTopCategories.some((c) => c.featured)
    ? allTopCategories.filter((c) => c.featured)
    : allTopCategories.slice(0, 6);

  const offers = await prisma.product.findMany({
    where: { active: true, offerPriceCents: { not: null } },
    orderBy: { createdAt: "desc" },
    take: 12,
  });

  const hasMarkedNew = await prisma.product.count({ where: { active: true, newArrival: true } });
  const newProducts = await prisma.product.findMany({
    where: hasMarkedNew > 0 ? { active: true, newArrival: true } : { active: true },
    orderBy: { createdAt: "desc" },
    take: 12,
  });

  return (
    <div>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 pt-16 pb-12 grid md:grid-cols-5 gap-10 items-center">
        <div className="md:col-span-2">
          <p className="spec-tag mb-4">DEPOZIT DE CHERESTEA · DIN 20XX</p>
          <h1 className="font-display text-5xl md:text-6xl leading-[1.05] text-espresso mb-6">
            Lemn tăiat pe<br />măsura ta.
          </h1>
          <p className="text-espresso/70 text-lg mb-8 max-w-md">
            Cherestea de construcții, lemn termotratat și materiale pentru terase și
            fațade — livrate direct la tine, indiferent de cantitate.
          </p>
          <Link
            href="/produse"
            className="inline-block bg-moss text-bone px-6 py-3 font-medium hover:bg-espresso transition-colors"
          >
            Vezi toate produsele
          </Link>
        </div>

        <div className="md:col-span-3 grid grid-cols-2 gap-4">
          {featuredCategories.slice(0, 6).map((c) => (
            <Link
              key={c.id}
              href={`/categorie/${c.slug}`}
              className="relative group overflow-hidden bg-sawdust hover:bg-cedar/20 transition-colors p-4 flex flex-col justify-between h-36"
            >
              {c.image && (
                <Image
                  src={c.image}
                  alt=""
                  fill
                  className="object-cover opacity-70 group-hover:opacity-80 transition-opacity"
                />
              )}
              <span className="relative font-display text-base text-espresso bg-bone/85 self-start px-2 py-0.5">
                {c.name}
              </span>
              <span className="relative spec-tag w-fit bg-bone/90">{c._count.products} produse</span>
            </Link>
          ))}
        </div>
      </section>

      {offers.length > 0 && (
        <ProductCarousel
          title="Oferte"
          badge="preț redus, timp limitat"
          viewAllHref="/oferte"
          products={offers}
        />
      )}

      {newProducts.length > 0 && (
        <ProductCarousel
          title="Produse noi în stoc"
          viewAllHref="/produse-noi"
          products={newProducts}
        />
      )}

      {newProducts.length === 0 && offers.length === 0 && (
        <section className="max-w-7xl mx-auto px-4 pb-24 text-center text-espresso/50">
          <p>Încă nu ai adăugat produse. Intră în <Link href="/admin" className="underline">panoul de admin</Link> ca să adaugi primele produse.</p>
        </section>
      )}
    </div>
  );
}
