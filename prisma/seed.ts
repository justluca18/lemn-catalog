// Script care umple baza de date cu cateva categorii si produse de test,
// ca sa vezi imediat cum arata site-ul. Ruleaza cu: npm run db:seed

import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const tarase = await prisma.category.create({
    data: { name: "Tarase", slug: "tarase", order: 1 },
  });
  const constructii = await prisma.category.create({
    data: { name: "Lemn de construcții", slug: "lemn-constructii", order: 2 },
  });
  const termo = await prisma.category.create({
    data: { name: "Lemn termotratat", slug: "lemn-termotratat", order: 3 },
  });
  await prisma.category.create({
    data: { name: "Fațade și boazerie", slug: "fatade-boazerie", order: 4 },
  });

  await prisma.product.createMany({
    data: [
      {
        name: "Deska Molid 27x140 clasa AB",
        slug: "deska-molid-27x140-ab",
        priceCents: 20550,
        unit: "m2",
        stock: 120,
        images: [],
        specie: "Molid",
        grosimeMm: 27,
        latimeMm: 140,
        lungimeText: "3.0m - 4.0m",
        clasaCalit: "AB",
        profil: "Riflat",
        categoryId: tarase.id,
      },
      {
        name: "Grinda constructii C24 100x100",
        slug: "grinda-c24-100x100",
        priceCents: 4935,
        unit: "ml",
        stock: 300,
        images: [],
        specie: "Molid",
        grosimeMm: 100,
        latimeMm: 100,
        clasaCalit: "C24",
        categoryId: constructii.id,
      },
      {
        name: "Termo Frake 21x140 clasa Natur",
        slug: "termo-frake-21x140-natur",
        priceCents: 34871,
        unit: "m2",
        stock: 80,
        images: [],
        specie: "Termo Frake",
        grosimeMm: 21,
        latimeMm: 140,
        clasaCalit: "Natur",
        tratament: "Termotratat",
        categoryId: termo.id,
      },
    ],
  });

  console.log("Date de test adaugate cu succes.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
