import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { IndustrialHero } from "@/components/industrial-hero";
import {
  ArrowRight,
  Cog,
  Factory,
  Gauge,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-background">
      <SiteHeader />

      <section className="metal-grid relative bg-slate-950 text-white">
        <div className="absolute left-[-12rem] top-[-16rem] h-[34rem] w-[34rem] rounded-full bg-amber-500/10 blur-[110px]" />
        <div className="absolute right-[-10rem] top-24 h-[28rem] w-[28rem] rounded-full bg-slate-400/10 blur-[100px]" />

        <div className="relative mx-auto grid min-h-[680px] w-full max-w-6xl items-center gap-10 px-5 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:py-24">
          <div className="max-w-xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-200">
              <Cog className="h-4 w-4" />
              Mecánica de fresado y torneado
            </div>
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-slate-400">
              Mecanizado de precisión desde 1994
            </p>
            <h1 className="text-balance text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Precisión que se convierte en{" "}
              <span className="metal-text">resultados.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-slate-300 sm:text-lg">
              TXIRBIL Planta 4.0 conecta producción, calidad y mantenimiento
              para que cada turno de taller tenga información clara y útil.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/protected"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-md bg-amber-500 px-6 text-sm font-bold text-slate-950 shadow-[0_12px_40px_rgba(245,158,11,0.22)] transition hover:bg-amber-400"
              >
                Acceso a planta
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
              <a
                href="#txirbil"
                className="inline-flex h-12 items-center justify-center rounded-md border border-slate-600 bg-slate-900/60 px-6 text-sm font-semibold text-slate-100 transition hover:border-slate-400 hover:bg-slate-800"
              >
                Conocer TXIRBIL
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-3 border-t border-slate-700/70 pt-6">
              <div>
                <strong className="block text-xl text-white">1994</strong>
                <span className="text-xs text-slate-400">Desde nuestros inicios</span>
              </div>
              <div>
                <strong className="block text-xl text-white">8</strong>
                <span className="text-xs text-slate-400">Máquinas de producción</span>
              </div>
              <div>
                <strong className="block text-xl text-white">ISO 9001</strong>
                <span className="text-xs text-slate-400">Sistema de calidad</span>
              </div>
            </div>
          </div>

          <IndustrialHero />
        </div>
      </section>

      <section id="txirbil" className="mx-auto w-full max-w-6xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-600">
              Taller industrial
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Tecnología de planta con una visión humana
            </h2>
          </div>
          <p className="text-base leading-7 text-muted-foreground sm:text-lg">
            En TXIRBIL mecanizamos piezas a plano para sectores exigentes.
            La plataforma reúne la experiencia del taller con datos claros de
            producción, calidad y mantenimiento.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Factory,
              title: "Producción",
              text: "Partes de turno y estado de las máquinas.",
            },
            {
              icon: Gauge,
              title: "Analítica",
              text: "OEE, tiempos de parada y rendimiento.",
            },
            {
              icon: ShieldCheck,
              title: "Calidad",
              text: "Controles, rechazos y trazabilidad.",
            },
            {
              icon: Wrench,
              title: "Mantenimiento",
              text: "Historial y prevención de averías.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="group rounded-xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-lg"
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-600">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
