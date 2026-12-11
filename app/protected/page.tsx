import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { InfoIcon } from "lucide-react";
import Link from "next/link";

// PANEL PROVISIONAL – aquí irá el panel de control (Sprint 4).
export default async function ProtectedPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="bg-accent text-sm p-3 px-5 rounded-md flex gap-3 items-center">
        <InfoIcon size="16" strokeWidth={2} />
        Zona privada: solo la ven usuarios que han iniciado sesión.
      </div>
      <div>
        <h1 className="font-bold text-2xl mb-2">Panel de planta</h1>
        <p className="text-muted-foreground">
          Sesión iniciada como <strong>{String(data.claims.email ?? "")}</strong>.
        </p>
      </div>
      <Link
        href="/protected/planta"
        className="inline-flex h-10 w-fit items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90"
      >
        Registrar parte de producción
      </Link>
    </div>
  );
}
