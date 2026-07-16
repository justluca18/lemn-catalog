import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { effectivePriceCents, isOnOffer } from "@/lib/pricing";
import AddToCartButton from "@/components/AddToCartButton";
import ProductGallery from "@/components/ProductGallery";

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
    include: { category: true },
  });

  if (!product || !product.active) notFound();

  const specs: [string, string | number | null | undefined][] = [
    ["Specie", product.specie],
    ["Grosime", product.grosimeMm ? `${product.grosimeMm} mm` : null],
    ["Lățime", product.latimeMm ? `${product.latimeMm} mm` : null],
    ["Lungime", product.lungimeText],
    ["Clasă calitate", product.clasaCalit],
    ["Profil", product.profil],
    ["Tratament", product.tratament],
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <nav className="text-sm text-espresso/50 mb-8">
        <Link href="/" className="hover:text-moss">Acasă</Link> /{" "}
        <Link href={`/categorie/${product.category.slug}`} className="hover:text-moss">
          {product.category.name}
        </Link>
      </nav>

      <div className="grid md:grid-cols-2 gap-12">
        <ProductGallery images={product.images} name={product.name} />

        <div>
          <h1 className="font-display text-3xl text-espresso mb-3">{product.name}</h1>
          {isOnOffer(product) ? (
            <p className="mb-6 flex items-baseline gap-3 flex-wrap">
              <span className="font-display text-3xl text-rust">{formatPrice(product.offerPriceCents!)}</span>
              <span className="text-lg text-espresso/40 line-through">{formatPrice(product.priceCents)}</span>
              <span className="text-sm text-espresso/50"> / {product.unit}</span>
            </p>
          ) : (
            <p className="font-display text-3xl text-moss mb-6">
              {formatPrice(product.priceCents)}
              <span className="text-sm text-espresso/50 font-sans"> / {product.unit}</span>
            </p>
          )}

          {product.description && (
            <p className="text-espresso/70 mb-6">{product.description}</p>
          )}

          <dl className="grid grid-cols-2 gap-y-2 gap-x-4 mb-8 text-sm border-t border-espresso/10 pt-6">
            {specs
              .filter(([, v]) => v)
              .map(([label, value]) => (
                <div key={label} className="contents">
                  <dt className="text-espresso/50">{label}</dt>
                  <dd className="text-espresso font-medium">{value}</dd>
                </div>
              ))}
          </dl>

          <p className="text-sm mb-4">
            {product.stock > 0 ? (
              <span className="text-moss font-medium">În stoc</span>
            ) : (
              <span className="text-rust font-medium">Stoc epuizat</span>
            )}
          </p>

          <AddToCartButton
            product={{
              productId: product.id,
              name: product.name,
              slug: product.slug,
              priceCents: effectivePriceCents(product),
              unit: product.unit,
              image: product.images[0] ?? null,
            }}
            disabled={product.stock <= 0}
          />
        </div>
      </div>
    </div>
  );
}
