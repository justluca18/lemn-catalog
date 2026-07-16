import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    include: { category: true },
  });
  return NextResponse.json(products);
}

export async function POST(req: NextRequest) {
  const data = await req.json();
  const slug = data.slug || slugify(data.name);

  const product = await prisma.product.create({
    data: {
      name: data.name,
      slug,
      description: data.description || null,
      images: data.images || [],
      priceCents: Math.round(Number(data.price) * 100),
      offerPriceCents: data.offerPrice ? Math.round(Number(data.offerPrice) * 100) : null,
      newArrival: data.newArrival ?? false,
      unit: data.unit || "buc",
      stock: Number(data.stock) || 0,
      active: data.active ?? true,
      specie: data.specie || null,
      grosimeMm: data.grosimeMm ? Number(data.grosimeMm) : null,
      latimeMm: data.latimeMm ? Number(data.latimeMm) : null,
      lungimeText: data.lungimeText || null,
      clasaCalit: data.clasaCalit || null,
      profil: data.profil || null,
      tratament: data.tratament || null,
      categoryId: data.categoryId,
    },
  });

  return NextResponse.json(product);
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
