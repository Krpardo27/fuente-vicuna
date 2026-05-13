"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "react-toastify";

import { FiArrowRight, FiKey, FiLock, FiMail } from "react-icons/fi";

import { SignInInput, SignInSchema } from "../schema/authSchema";
import { signInAction } from "@/src/features/auth/actions/auth-actions";

import {
  Form,
  FormInput,
  FormLabel,
} from "@/src/shared/components/forms";

import FormErrors from "@/src/shared/components/forms/FormErrors";
import Heading from "@/src/shared/components/ui/Heading";

export default function LoginForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInInput>({
    resolver: zodResolver(SignInSchema),
    mode: "all",
  });

  const onSubmit = async (data: SignInInput) => {
    const { success, error } = await signInAction(data);

    if (error) {
      toast.error(error);
      return;
    }

    if (success) {
      toast.success(success);
      router.push("/dashboard/products");
    }
  };

  return (
    <Form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-md mx-auto"
    >
      <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.04)]">
        {/* CONTENT */}
        <div className="space-y-5 px-6 py-6">

          {/* EMAIL */}
          <div className="space-y-2">
            <FormLabel htmlFor="email">Correo electrónico</FormLabel>

            <div className="relative">
              <FiMail
                size={18}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
              />

              <FormInput
                type="email"
                id="email"
                placeholder="admin@restaurant.com"
                className="pl-10"
                {...register("email")}
              />
            </div>

            {errors.email && (
              <FormErrors>{errors.email.message}</FormErrors>
            )}
          </div>

          {/* PASSWORD */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <FormLabel htmlFor="password">Contraseña</FormLabel>

              <Link
                href="/auth/forgot-password"
                className="text-xs font-medium text-zinc-500 transition hover:text-zinc-900"
              >
                ¿Olvidaste tu contraseña?
              </Link>
            </div>

            <div className="relative">
              <FiLock
                size={18}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
              />

              <FormInput
                type="password"
                id="password"
                placeholder="••••••••"
                className="pl-10"
                {...register("password")}
              />
            </div>

            {errors.password && (
              <FormErrors>{errors.password.message}</FormErrors>
            )}
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="
              inline-flex w-full items-center justify-center gap-2
              rounded-2xl bg-zinc-900 px-4 py-3
              text-sm font-semibold text-white
              transition hover:bg-black
              disabled:cursor-not-allowed disabled:opacity-60
            "
          >
            {isSubmitting ? (
              "Ingresando..."
            ) : (
              <>
                Ingresar al panel
                <FiArrowRight size={16} />
              </>
            )}
          </button>
        </div>

        {/* FOOTER */}
        <div className="border-t border-zinc-100 bg-zinc-50 px-6 py-4">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <FiKey size={14} />
            Acceso protegido para administración del restaurante.
          </div>
        </div>
      </div>
    </Form>
  );
}