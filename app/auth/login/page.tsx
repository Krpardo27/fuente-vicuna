import { Metadata } from "next";
import Heading from "@/src/shared/components/ui/Heading";
import LoginForm from "@/src/features/auth/components/LoginForm";

export const metadata: Metadata = {
  title: "Iniciar sesión",
};

export default function LoginPage() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-10">

      <div className="w-full max-w-md">

        <div className="mb-6 text-center">

          <Heading
            level={1}
            className="mt-5 text-3xl font-black tracking-tight text-zinc-900"
          >
            Iniciar sesión
          </Heading>

          <p className="mt-3 text-sm leading-relaxed text-zinc-500">
            Accede al panel administrativo para gestionar productos,
            categorías y la carta digital de tu restaurante.
          </p>
        </div>

        {/* FORM */}
        <LoginForm />

      </div>
    </section>
  );
}