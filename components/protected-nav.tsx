"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const enlaces = [
  { href: "/protected", label: "Panel de control" },
  { href: "/protected/ordenes", label: "Órdenes de fabricación" },
  { href: "/protected/planta", label: "Partes e incidencias" },
  { href: "/protected/calidad", label: "Calidad" },
  { href: "/protected/asistente", label: "Asistente IA" },
];

export function ProtectedNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegación de la zona privada"
      className="w-full overflow-x-auto border-b bg-background"
    >
      <div className="mx-auto flex w-full max-w-5xl gap-1 px-3 py-2 sm:px-5">
        {enlaces.map((enlace) => {
          const activa =
            enlace.href === "/protected"
              ? pathname === enlace.href
              : pathname.startsWith(enlace.href);

          return (
            <Link
              key={enlace.href}
              href={enlace.href}
              aria-current={activa ? "page" : undefined}
              className={`whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition ${
                activa
                  ? "bg-amber-500 text-slate-950"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
            >
              {enlace.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
