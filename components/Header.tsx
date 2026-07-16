import Link from "next/link";
import { prisma } from "@/lib/prisma";
import HeaderCart from "@/components/HeaderCart";
import CategoryNav from "@/components/CategoryNav";

export default async function Header() {
  const categories = await prisma.category.findMany({
    where: { parentId: null },
    orderBy: { order: "asc" },
    include: { children: { orderBy: { order: "asc" } } },
  });

  return (
    <header className="border-b border-cedar/20 bg-bone sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 flex items-center gap-4 h-20">
        <Link href="/" className="font-display text-2xl font-semibold text-espresso tracking-tight shrink-0">
          Depozit<span className="text-moss">Lemn</span>
        </Link>

        <form action="/cautare" method="GET" className="flex-1 max-w-sm hidden sm:block">
          <input
            type="text"
            name="q"
            placeholder="Caută un produs..."
            className="w-full border border-espresso/20 px-4 py-2 text-sm focus:outline-none focus:border-cedar bg-white"
          />
        </form>

        <CategoryNav categories={categories} />

        <HeaderCart />
      </div>

      {/* Cautare pe mobil - sub randul principal, ca sa nu inghesuim tot pe un singur rand */}
      <form action="/cautare" method="GET" className="sm:hidden px-4 pb-3">
        <input
          type="text"
          name="q"
          placeholder="Caută un produs..."
          className="w-full border border-espresso/20 px-4 py-2 text-sm bg-white"
        />
      </form>
    </header>
  );
}
