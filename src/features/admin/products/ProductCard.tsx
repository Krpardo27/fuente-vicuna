import { Product } from "@/src/generated/prisma/client";
import { formatPrice } from "@/src/utils";
import Image from "next/image";

type ProductCardProps = {
  product: Product;
  imageSrc?: string;
};

export default function ProductCard({ product, imageSrc }: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={product.name}
            width={640}
            height={420}
            className="h-40 w-full object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="h-40 w-full bg-linear-to-br from-amber-100 to-orange-100" />
        )}

        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/45 via-black/5 to-transparent" />
        <div className="absolute bottom-3 right-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-amber-950 shadow">
          {formatPrice(product.price)}
        </div>
      </div>

      <div className="space-y-2 p-4">
        <h3 className="text-lg font-extrabold leading-tight text-neutral-900">
          {product.name}
        </h3>
        <p className="line-clamp-2 text-sm text-neutral-600">
          {product.description || "Preparacion artesanal de la casa."}
        </p>
      </div>
    </article>
  );
}
