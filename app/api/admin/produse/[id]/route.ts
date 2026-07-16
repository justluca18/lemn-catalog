import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const data = await req.json();

  const product = await prisma.product.update({
    where: { id: params.id },
    data: {
      name: data.name,
      slug: data.slug,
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

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  await prisma.product.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
