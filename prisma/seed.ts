import "dotenv/config";
import pg from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { categories } from "./data/categories";
import { products } from "./data/products";
import { adminUser } from "./data/Admin";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL no está definida");
}

const pool = new pg.Pool({
  connectionString,
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  console.log("🌱 Iniciando seed...");

  await prisma.user.upsert({
    where: {
      email: adminUser.email,
    },
    update: {
      password: adminUser.password,
      role: adminUser.role,
    },
    create: adminUser,
  });

  console.log("✅ Admin fijo creado/actualizado");

  await prisma.product.deleteMany();

  await prisma.category.deleteMany();

  console.log("🗑️ Datos eliminados");

  for (const category of categories) {
    await prisma.category.create({
      data: {
        name: category.name,

        slug: category.slug,
      },
    });
  }

  console.log("✅ Categorías creadas");

  for (const category of categories) {
    if (!category.parentSlug) continue;

    const parent = await prisma.category.findUnique({
      where: {
        slug: category.parentSlug,
      },
    });

    if (!parent) continue;

    await prisma.category.update({
      where: {
        slug: category.slug,
      },
      data: {
        parentId: parent.id,
      },
    });
  }

  console.log("✅ Relaciones creadas");

  for (const product of products) {
    const category = await prisma.category.findUnique({
      where: {
        slug: product.categorySlug,
      },
    });

    if (!category) {
      console.warn(`⚠️ Categoría no encontrada: ${product.categorySlug}`);

      continue;
    }

    await prisma.product.create({
      data: {
        name: product.name,

        slug: product.slug,

        description: product.description ?? null,

        price: product.price,

        image: product.image ?? null,

        featured: product.featured ?? false,

        available: product.available ?? true,

        categoryId: category.id,
      },
    });
  }

  console.log("✅ Productos creados");
  console.log("🎉 Seed finalizado");
}

main()
  .catch((error) => {
    console.error("❌ Error ejecutando seed:");

    console.error(error);

    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();

    await pool.end();
  });
