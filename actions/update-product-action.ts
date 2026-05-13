'use server'

import { ProductSchema } from "@/src/features/auth/schema";
import { prisma } from "@/src/lib/prisma";
import { revalidatePath } from "next/cache";

export async function updateProduct(data: unknown, id: string) {
  const result = ProductSchema.safeParse(data);

  if (!result.success) {
    return { errors: result.error.issues };
  }

  await prisma.product.update({
    where: { id },
    data: result.data,
  });
  revalidatePath("/dashboard/products");
}
