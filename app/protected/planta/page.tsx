import { ParteProduccionForm } from "@/components/parte-produccion-form";
import { createClient } from "@/lib/supabase/server";

export default async function PlantaPage() {
  const supabase = await createClient();
  const [maquinasResult, operariosResult, ordenesResult] = await Promise.all([
    supabase
      .from("maquinas")
      .select("id,codigo,nombre")
      .order("codigo"),
    supabase
      .from("operarios")
      .select("id,nombre,apellidos")
      .is("fecha_baja", null)
      .order("apellidos"),
    supabase
      .from("ordenes_fabricacion")
      .select("id,codigo,maquina_id")
      .eq("estado", "En curso")
      .order("codigo"),
  ]);

  const queryError =
    maquinasResult.error || operariosResult.error || ordenesResult.error;

  if (queryError) {
    console.error("Error al cargar el formulario de producción:", queryError);
    return (
      <div className="rounded-md border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
        No se han podido cargar las máquinas, operarios y órdenes. Recarga la
        página e inténtalo de nuevo.
      </div>
    );
  }

  const fechaHoy = new Date().toISOString().slice(0, 10);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-amber-600">
          Producción
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          Partes e incidencias
        </h1>
        <p className="mt-2 text-muted-foreground">
          Registra las piezas y las paradas del turno de la máquina.
        </p>
      </div>

      <ParteProduccionForm
        maquinas={maquinasResult.data ?? []}
        operarios={operariosResult.data ?? []}
        ordenes={ordenesResult.data ?? []}
        fechaHoy={fechaHoy}
      />
    </div>
  );
}
