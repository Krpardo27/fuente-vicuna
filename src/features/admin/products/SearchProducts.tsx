"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";

type SearchProduct = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  image: string | null;
  featured: boolean;
  available: boolean;
  categoryId: string;
  createdAt: Date;
  updatedAt: Date;
  categorySlug: string;
  imageSrc: string;
};

type SearchProductsProps = {
  products: SearchProduct[];
};

export default function SearchProducts({
  products,
}: SearchProductsProps) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return products;

    return products.filter((p) =>
      p.name.toLowerCase().includes(query.trim().toLowerCase())
    );
  }, [products, query]);

  return (
    <div className="flex min-h-0 flex-1 flex-col space-y-4">

      {/* SEARCH */}
      <div className="relative shrink-0">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar producto..."
          className="w-full rounded-xl border border-amber-200 bg-white py-2.5 pl-4 pr-10 text-sm text-zinc-900 placeholder-zinc-400 shadow-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
        />

        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 transition hover:text-zinc-600"
            aria-label="Limpiar busqueda"
          >
            ✕
          </button>
        ) : null}
      </div>

      {/* RESULTS */}
      {query.trim() ? (
        <p className="shrink-0 text-xs text-zinc-500">
          {filtered.length === 0
            ? "Sin resultados para"
            : `${filtered.length} resultado${
                filtered.length !== 1 ? "s" : ""
              } para`}{" "}
          <span className="font-semibold text-zinc-700">
            &ldquo;{query}&rdquo;
          </span>
        </p>
      ) : null}

      {/* SCROLL AREA */}
      <div className="min-h-0 flex-1 overflow-y-auto pr-1">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              imageSrc={product.imageSrc}
            />
          ))}
        </div>

        {filtered.length === 0 && query.trim() ? (
          <p className="mt-4 rounded-xl border border-dashed border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
            No se encontraron productos con ese nombre.
          </p>
        ) : null}

      </div>
    </div>
  );
}