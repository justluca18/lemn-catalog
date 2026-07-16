import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const categories = await prisma.category.findMany({
    orderBy: { order: "asc" },
    include: { _count: { select: { products: true } } },
  });
  return NextResponse.json(categories);
}

export async function POST(req: NextRequest) {
  const data = await req.json();

  const slug = data.slug || slugify(data.name);

  const category = await prisma.category.create({
    data: {
      name: data.name,
      slug,
      image: data.image || null,
      featured: data.featured ?? false,
      parentId: data.parentId || null,
      order: data.order ?? 0,
    },
  });

  return NextResponse.json(category);
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // scoate diacriticele
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
