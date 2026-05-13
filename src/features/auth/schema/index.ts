import z from "zod";

export * from "./authSchema";

const OptionalTextSchema = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value && value.length > 0 ? value : undefined));

export const ProductSchema = z.object({
  name: z.string().trim().min(1, { message: "El nombre es obligatorio" }),
  price: z.coerce.number().int().min(1, {
    message: "El precio debe ser mayor a 0",
  }),
  categoryId: z
    .string()
    .trim()
    .min(1, { message: "La categoría es obligatoria" }),
  description: OptionalTextSchema,
  image: OptionalTextSchema,
});

export const SearchProductSchema = z.object({
  search: z
    .string()
    .trim()
    .min(1, { message: "Ingresa un término de búsqueda" }),
});

export type ProductInput = z.infer<typeof ProductSchema>;
export type SearchProductInput = z.infer<typeof SearchProductSchema>;