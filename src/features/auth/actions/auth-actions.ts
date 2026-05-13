"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/src/lib/prisma";
import { SignInInput, SignInSchema } from "../schema/authSchema";

type AuthActionResponse = {
  error: string;
  success: string;
};

export async function signInAction(input: SignInInput): Promise<AuthActionResponse> {
  const parsed = SignInSchema.safeParse(input);

  if (!parsed.success) {
    return {
      error: "Email o contraseña inválidos",
      success: "",
    };
  }

  const email = parsed.data.email.toLowerCase();

  const user = await prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      password: true,
      role: true,
    },
  });

  if (!user || user.role !== "admin") {
    return {
      error: "No autorizado",
      success: "",
    };
  }

  // Contraseña en texto plano por decisión actual del proyecto.
  if (user.password !== parsed.data.password) {
    return {
      error: "Credenciales incorrectas",
      success: "",
    };
  }

  const cookieStore = await cookies();
  cookieStore.set("admin_session", user.id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return {
    error: "",
    success: "Sesión iniciada",
  };
}

export async function signOutAction() {
  const cookieStore = await cookies();

  cookieStore.set("admin_session", "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });

  cookieStore.delete("admin_session");

  redirect("/auth/login");
}
