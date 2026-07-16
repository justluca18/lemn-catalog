import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AllCategoriesPage() {
  const categories = await prisma.category.findMany({
    where: { parentId: null },
    orderBy: { order: "asc" },
    include: {
      children: { orderBy: { order: "asc" } },
      _count: { select: { products: true } },
    },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="font-display text-4xl text-espresso mb-10">Catalogul complet</h1>

      <div className="grid md:grid-cols-2 gap-4">
        {categories.map((cat) => (
          <div key={cat.id} className="bg-white border border-espresso/10 p-5">
            <Link href={`/categorie/${cat.slug}`} className="font-display text-xl text-espresso hover:text-moss">
              {cat.name}
            </Link>
            <span className="spec-tag ml-2">{cat._count.products} produse</span>

            {cat.children.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {cat.children.map((sub) => (
                  <Link
                    key={sub.id}
                    href={`/categorie/${cat.slug}?sub=${sub.slug}`}
                    className="text-sm text-espresso/60 hover:text-moss underline underline-offset-2"
                  >
                    {sub.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
