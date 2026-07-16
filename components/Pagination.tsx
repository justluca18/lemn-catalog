import Link from "next/link";

export default function Pagination({
  page,
  totalPages,
  buildHref,
}: {
  page: number;
  totalPages: number;
  buildHref: (page: number) => string;
}) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-4 mt-2">
      {page > 1 ? (
        <Link href={buildHref(page - 1)} className="spec-tag hover:bg-cedar hover:text-bone">
          ← Anterioare
        </Link>
      ) : (
        <span className="spec-tag opacity-30">← Anterioare</span>
      )}
      <span className="text-sm text-espresso/50">Pagina {page} din {totalPages}</span>
      {page < totalPages ? (
        <Link href={buildHref(page + 1)} className="spec-tag hover:bg-cedar hover:text-bone">
          Următoare →
        </Link>
      ) : (
        <span className="spec-tag opacity-30">Următoare →</span>
      )}
    </div>
  );
}
