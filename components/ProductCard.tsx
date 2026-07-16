import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/format";

type Props = {
  product: {
    slug: string;
    name: string;
    priceCents: number;
    offerPriceCents?: number | null;
    unit: string;
    images: string[];
    grosimeMm?: number | null;
    latimeMm?: number | null;
    specie?: string | null;
  };
};

export default function ProductCard({ product }: Props) {
  const dims =
    product.grosimeMm && product.latimeMm
      ? `${product.grosimeMm}×${product.latimeMm}mm`
      : null;
  const onOffer = product.offerPriceCents != null;

  return (
    <Link
      href={`/produs/${product.slug}`}
      className="group flex flex-col h-full bg-white border border-espresso/10 hover:border-cedar transition-colors"
    >
      <div className="relative aspect-square bg-sawdust overflow-hidden shrink-0">
        {product.images[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-cedar/40 font-display text-sm">
            fără imagine
          </div>
        )}
        {dims && (
          <span className="spec-tag absolute top-2 left-2 bg-bone/90">{dims}</span>
        )}
        {onOffer && (
          <span className="absolute top-2 right-2 bg-rust text-bone text-xs font-medium px-2 py-1">
            OFERTĂ
          </span>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        {product.specie && (
          <p className="text-xs uppercase tracking-wide text-cedar mb-1 truncate">{product.specie}</p>
        )}
        <h3 className="font-medium text-espresso leading-snug mb-2 line-clamp-2 min-h-[2.75rem]">
          {product.name}
        </h3>
        <div className="mt-auto">
          {onOffer ? (
            <p className="flex items-baseline gap-2 flex-wrap">
              <span className="font-display text-lg text-rust">
                {formatPrice(product.offerPriceCents!)}
              </span>
              <span className="text-sm text-espresso/40 line-through">
                {formatPrice(product.priceCents)}
              </span>
              <span className="text-xs text-espresso/50"> / {product.unit}</span>
            </p>
          ) : (
            <p className="font-display text-lg text-moss">
              {formatPrice(product.priceCents)}
              <span className="text-xs text-espresso/50 font-sans"> / {product.unit}</span>
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
