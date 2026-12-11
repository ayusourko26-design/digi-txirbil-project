"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { crearParteProduccion } from "@/app/protected/planta/actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Maquina = {
  id: number;
  codigo: string;
  nombre: string;
};

type Operario = {
  id: number;
  nombre: string;
  apellidos: string;
};

type Orden = {
  id: number;
  codigo: string;
  maquina_id: number;
};

type Props = {
  maquinas: Maquina[];
  operarios: Operario[];
  ordenes: Orden[];
  fechaHoy: string;
};

const initialState = {
  status: "idle",
  message: null,
  fieldErrors: {},
} as const;

export function ParteProduccionForm({
  maquinas,
  operarios,
  ordenes,
  fechaHoy,
}: Props) {
  const [state, formAction, pending] = useActionState(
    crearParteProduccion,
    initialState,
  );
  const [maquinaId, setMaquinaId] = useState("");
  const [ordenId, setOrdenId] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const ordenesFiltradas = maquinaId
    ? ordenes.filter((orden) => orden.maquina_id === Number(maquinaId))
    : [];

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
      setMaquinaId("");
      setOrdenId("");
    }
  }, [state.status]);

  const errorFor = (field: string) => state.fieldErrors[field];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Registrar parte de producción</CardTitle>
        <CardDescription>
          Introduce los datos del turno. Los campos marcados con * son
          obligatorios.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form ref={formRef} action={formAction} className="grid gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="fecha">Fecha *</Label>
              <Input
                id="fecha"
                name="fecha"
                type="date"
                defaultValue={fechaHoy}
                required
                aria-invalid={Boolean(errorFor("fecha"))}
              />
              {errorFor("fecha") && (
                <p className="text-sm text-destructive">
                  {errorFor("fecha")}
                </p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="turno">Turno *</Label>
              <select
                id="turno"
                name="turno"
                required
                defaultValue=""
                aria-invalid={Boolean(errorFor("turno"))}
                className="h-9 rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="" disabled>
                  Selecciona un turno
                </option>
                <option value="mañana">Mañana</option>
                <option value="tarde">Tarde</option>
                <option value="noche">Noche</option>
              </select>
              {errorFor("turno") && (
                <p className="text-sm text-destructive">
                  {errorFor("turno")}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="maquina_id">Máquina *</Label>
              <select
                id="maquina_id"
                name="maquina_id"
                required
                value={maquinaId}
                aria-invalid={Boolean(errorFor("maquina_id"))}
                onChange={(event) => {
                  setMaquinaId(event.target.value);
                  setOrdenId("");
                }}
                className="h-9 rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="" disabled>
                  Selecciona una máquina
                </option>
                {maquinas.map((maquina) => (
                  <option key={maquina.id} value={String(maquina.id)}>
                    {maquina.codigo} · {maquina.nombre}
                  </option>
                ))}
              </select>
              {errorFor("maquina_id") && (
                <p className="text-sm text-destructive">
                  {errorFor("maquina_id")}
                </p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="operario_id">Operario *</Label>
              <select
                id="operario_id"
                name="operario_id"
                required
                defaultValue=""
                aria-invalid={Boolean(errorFor("operario_id"))}
                className="h-9 rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="" disabled>
                  Selecciona un operario
                </option>
                {operarios.map((operario) => (
                  <option key={operario.id} value={String(operario.id)}>
                    {operario.nombre} {operario.apellidos}
                  </option>
                ))}
              </select>
              {errorFor("operario_id") && (
                <p className="text-sm text-destructive">
                  {errorFor("operario_id")}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="orden_id">Orden de fabricación *</Label>
            <select
              id="orden_id"
              name="orden_id"
              required
              value={ordenId}
              disabled={!maquinaId}
              aria-invalid={Boolean(errorFor("orden_id"))}
              onChange={(event) => setOrdenId(event.target.value)}
              className="h-9 rounded-md border border-input bg-background px-3 text-sm disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="" disabled>
                {maquinaId
                  ? "Selecciona una OF en curso"
                  : "Primero selecciona una máquina"}
              </option>
              {ordenesFiltradas.map((orden) => (
                <option key={orden.id} value={String(orden.id)}>
                  {orden.codigo}
                </option>
              ))}
            </select>
            {errorFor("orden_id") && (
              <p className="text-sm text-destructive">
                {errorFor("orden_id")}
              </p>
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div className="grid gap-2">
              <Label htmlFor="piezas_buenas">Piezas buenas *</Label>
              <Input
                id="piezas_buenas"
                name="piezas_buenas"
                type="number"
                min="0"
                step="1"
                required
                aria-invalid={Boolean(errorFor("piezas_buenas"))}
              />
              {errorFor("piezas_buenas") && (
                <p className="text-sm text-destructive">
                  {errorFor("piezas_buenas")}
                </p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="piezas_defectuosas">
                Piezas defectuosas *
              </Label>
              <Input
                id="piezas_defectuosas"
                name="piezas_defectuosas"
                type="number"
                min="0"
                step="1"
                required
                aria-invalid={Boolean(errorFor("piezas_defectuosas"))}
              />
              {errorFor("piezas_defectuosas") && (
                <p className="text-sm text-destructive">
                  {errorFor("piezas_defectuosas")}
                </p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="minutos_parada">Minutos de parada *</Label>
              <Input
                id="minutos_parada"
                name="minutos_parada"
                type="number"
                min="0"
                max="450"
                step="1"
                required
                aria-invalid={Boolean(errorFor("minutos_parada"))}
              />
              {errorFor("minutos_parada") && (
                <p className="text-sm text-destructive">
                  {errorFor("minutos_parada")}
                </p>
              )}
            </div>
          </div>

          {state.message && (
            <p
              aria-live="polite"
              className={
                state.status === "success"
                  ? "text-sm text-green-600"
                  : "text-sm text-destructive"
              }
            >
              {state.message}
            </p>
          )}

          <Button type="submit" disabled={pending} className="w-full sm:w-fit">
            {pending ? "Guardando…" : "Guardar parte"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
