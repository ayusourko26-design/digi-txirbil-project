"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

type FormState = {
  status: "idle" | "success" | "error";
  message: string | null;
  fieldErrors: Record<string, string>;
};

const parteSchema = z.object({
  fecha: z
    .string()
    .min(1, "Indica la fecha")
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Fecha no válida")
    .refine((value) => {
      const parsed = new Date(`${value}T00:00:00Z`);
      return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
    }, "Fecha no válida"),
  turno: z.enum(["mañana", "tarde", "noche"], {
    error: "Selecciona un turno",
  }),
  maquina_id: z
    .string()
    .min(1, "Selecciona una máquina")
    .transform(Number)
    .pipe(z.number().int().positive("Máquina no válida")),
  operario_id: z
    .string()
    .min(1, "Selecciona un operario")
    .transform(Number)
    .pipe(z.number().int().positive("Operario no válido")),
  orden_id: z
    .string()
    .min(1, "Selecciona una OF")
    .transform(Number)
    .pipe(z.number().int().positive("OF no válida")),
  piezas_buenas: z
    .string()
    .min(1, "Indica las piezas buenas")
    .transform(Number)
    .pipe(z.number().int().nonnegative("No puede ser negativo")),
  piezas_defectuosas: z
    .string()
    .min(1, "Indica las piezas defectuosas")
    .transform(Number)
    .pipe(z.number().int().nonnegative("No puede ser negativo")),
  minutos_parada: z
    .string()
    .min(1, "Indica los minutos de parada")
    .transform(Number)
    .pipe(
      z.number()
        .int("Debe ser un número entero")
        .min(0, "No puede ser negativo")
        .max(450, "La parada no puede superar 450 minutos"),
    ),
});

export async function crearParteProduccion(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const supabase = await createClient();
  const { data: claimsData, error: claimsError } =
    await supabase.auth.getClaims();

  if (claimsError || !claimsData?.claims) {
    return {
      status: "error",
      message: "Debes iniciar sesión para registrar producción.",
      fieldErrors: {},
    };
  }

  const parsed = parteSchema.safeParse({
    fecha: formData.get("fecha"),
    turno: formData.get("turno"),
    maquina_id: formData.get("maquina_id"),
    operario_id: formData.get("operario_id"),
    orden_id: formData.get("orden_id"),
    piezas_buenas: formData.get("piezas_buenas"),
    piezas_defectuosas: formData.get("piezas_defectuosas"),
    minutos_parada: formData.get("minutos_parada"),
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};

    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string" && !fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }

    return {
      status: "error",
      message: "Revisa los datos marcados.",
      fieldErrors,
    };
  }

  const { data: orden, error: ordenError } = await supabase
    .from("ordenes_fabricacion")
    .select("maquina_id, estado")
    .eq("id", parsed.data.orden_id)
    .maybeSingle();

  if (ordenError) {
    console.error("Error al consultar la OF:", ordenError);
    return {
      status: "error",
      message: "No se pudo comprobar la OF. Inténtalo de nuevo.",
      fieldErrors: {},
    };
  }

  if (
    !orden ||
    orden.estado !== "En curso" ||
    orden.maquina_id !== parsed.data.maquina_id
  ) {
    return {
      status: "error",
      message:
        "La OF debe estar «En curso» y pertenecer a la máquina seleccionada.",
      fieldErrors: {
        orden_id: "Selecciona una OF válida para esta máquina",
      },
    };
  }

  const minutosDisponibles = 450;
  const { error: insertError } = await supabase
    .from("partes_produccion")
    .insert({
      fecha: parsed.data.fecha,
      turno: parsed.data.turno,
      maquina_id: parsed.data.maquina_id,
      operario_id: parsed.data.operario_id,
      orden_id: parsed.data.orden_id,
      minutos_disponibles: minutosDisponibles,
      minutos_parada: parsed.data.minutos_parada,
      horas_imputadas:
        (minutosDisponibles - parsed.data.minutos_parada) / 60,
      piezas_buenas: parsed.data.piezas_buenas,
      piezas_defectuosas: parsed.data.piezas_defectuosas,
    });

  if (insertError) {
    console.error("Error al guardar el parte:", insertError);
    return {
      status: "error",
      message: "No se pudo guardar el parte. Inténtalo de nuevo.",
      fieldErrors: {},
    };
  }

  revalidatePath("/protected/planta");
  return {
    status: "success",
    message: "Parte de producción registrado correctamente.",
    fieldErrors: {},
  };
}
