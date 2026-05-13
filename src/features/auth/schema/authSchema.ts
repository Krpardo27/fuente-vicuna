import z from "zod";

export const BaseAuthSchema = z.object({
  email: z.email({ message: "El email no es válido" }).toLowerCase().trim(),
  password: z
    .string()
    .trim()
    .min(8, { message: "La contraseña debe tener al menos 8 caracteres" }),
});

export const SignInSchema = BaseAuthSchema.pick({
  email: true,
}).extend({
  password: z
    .string()
    .trim()
    .min(1, { message: "La contraseña no puede ir vacía" }),
});

export type SignInInput = z.infer<typeof SignInSchema>;
