import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const data = await req.json();
  const category = await prisma.category.update({
    where: { id: params.id },
    data: {
      name: data.name,
      slug: data.slug,
      image: data.image || null,
      featured: data.featured ?? false,
      parentId: data.parentId || null,
      order: data.order ?? 0,
    },
  });
  return NextResponse.json(category);
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  // Nu lasam stergerea unei categorii care are inca produse in ea, ca sa nu ramana produse "orfane"
  const productCount = await prisma.product.count({ where: { categoryId: params.id } });
  if (productCount > 0) {
    return NextResponse.json(
      { error: "Această categorie are produse în ea. Mută sau șterge produsele întâi." },
      { status: 400 }
    );
  }
  await prisma.category.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
