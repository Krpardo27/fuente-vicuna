import { Category } from '@/src/generated/prisma/client';
import Link from 'next/link';
import { IconType } from 'react-icons';
import {
  FaBeerMugEmpty,
  FaBowlFood,
  FaBreadSlice,
  FaBurger,
  FaCheese,
  FaChevronDown,
  FaFish,
  FaGlassWater,
  FaHotdog,
  FaIceCream,
  FaKitchenSet,
  FaLeaf,
  FaMartiniGlass,
  FaMugHot,
  FaPepperHot,
  FaPizzaSlice,
  FaShrimp,
  FaUtensils,
  FaWineBottle,
} from 'react-icons/fa6';

type CategoryIconProps = {
  category: Category;
  hasDropdown?: boolean;
  isOpen?: boolean;
  onToggle?: () => void;
};

type CategoryTone = {
  badge: string;
  text: string;
};

const iconBySlug: Record<string, IconType> = {
  almuerzos: FaBowlFood,
  "platos-carta": FaUtensils,
  picoteo: FaShrimp,
  chancheo: FaBurger,
  postres: FaIceCream,
  "bebidas-tragos": FaMartiniGlass,
  // platos carta
  carnes: FaUtensils,
  "del-mar": FaFish,
  ensaladas: FaLeaf,
  tablas: FaKitchenSet,
  // chancheo
  hamburguesas: FaBurger,
  sandwiches: FaBreadSlice,
  completos: FaHotdog,
  chorillanas: FaPepperHot,
  quesadillas: FaCheese,
  pizzas: FaPizzaSlice,
  "papas-fritas": FaPepperHot,
  agregados: FaKitchenSet,
  // bebidas y tragos
  "tragos-autor": FaMartiniGlass,
  cervezas: FaBeerMugEmpty,
  "vinos-espumantes": FaWineBottle,
  "bebidas-jugos": FaGlassWater,
  "cafe-te": FaMugHot,
};

const foodSlugs = new Set([
  "almuerzos",
  "platos-carta",
  "picoteo",
  "chancheo",
  "postres",
  "carnes",
  "del-mar",
  "ensaladas",
  "tablas",
  "hamburguesas",
  "sandwiches",
  "completos",
  "chorillanas",
  "quesadillas",
  "pizzas",
  "papas-fritas",
  "agregados",
]);

const drinkSlugs = new Set([
  "bebidas-tragos",
  "tragos-autor",
  "cervezas",
  "vinos-espumantes",
  "bebidas-jugos",
  "cafe-te",
]);

function getCategoryTone(slug: string): CategoryTone {
  if (foodSlugs.has(slug)) {
    return {
      badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
      text: 'text-amber-950',
    };
  }

  if (drinkSlugs.has(slug)) {
    return {
      badge: 'bg-sky-50 text-sky-700 ring-1 ring-sky-200',
      text: 'text-sky-950',
    };
  }

  return {
    badge: 'bg-white text-gray-700 ring-1 ring-gray-200',
    text: 'text-gray-900',
  };
}

export default function CategoryIcon({
  category,
  hasDropdown = false,
  isOpen = false,
  onToggle,
}: CategoryIconProps) {
  const Icon = iconBySlug[category.slug] ?? FaUtensils;
  const tone = getCategoryTone(category.slug);

  const content = (
    <>
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/80">
        <Icon size={15} />
      </div>

      <span className={`min-w-0 flex-1 truncate text-sm font-semibold ${tone.text}`}>
        {category.name}
      </span>
      {hasDropdown && (
        <FaChevronDown
          size={10}
          className={`shrink-0 text-current opacity-40 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      )}
    </>
  );

  const baseClassName = `flex items-center gap-2 rounded-2xl px-4 py-3 transition-all hover:-translate-y-0.5 hover:shadow-md ${tone.badge}`;

  if (hasDropdown) {
    return (
      <button
        type="button"
        onClick={onToggle}
        className={`${baseClassName} w-full text-left group`}
      >
        {content}
      </button>
    );
  }

  return (
    <Link
      href={`/order/${category.slug}`}
      className={`${baseClassName} group`}
    >
      {content}
    </Link>
  );
}
