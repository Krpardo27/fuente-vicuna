import AdminRoute, { type AdminRouteLink } from "./AdminRoute";

const adminLinks: AdminRouteLink[] = [
  { url: "/order/products", text: "Productos" },
  { url: "/order", text: "Categorías" },
  { url: "/menu", text: "Ver Menú", blank: true },
];

export default function AdminSidebar() {
  return (
    <div className="flex h-full flex-col border-r border-gray-200 bg-white">
      <div className="border-b border-gray-200 p-4">
        <h2 className="text-lg font-black text-gray-900">Admin Dashboard</h2>

        <p className="mt-1 text-sm text-gray-500">
          Rutas y navegación de gestión
        </p>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-3">
        <nav aria-label="Rutas admin" className="grid grid-cols-1 gap-2">
          {adminLinks.map((link) => (
            <AdminRoute key={link.url} link={link} />
          ))}
        </nav>
      </div>
    </div>
  );
}
