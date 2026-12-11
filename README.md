# TXIRBIL Planta 4.0

> Plataforma web de gestión de planta para **TXIRBIL Mecanizados S.L.** (empresa ficticia)
> Proyecto de **Digitalización aplicada a los sectores productivos** · 2ª evaluación

| | |
|---|---|
| **Autor/a** | _Nombre y apellidos_ |
| **Web publicada** | _https://....vercel.app_ |
| **Usuarios de prueba** | _Ver la entrega en el aula virtual (nunca pongas contraseñas aquí)_ |

---

## 1. Qué es
TXIRBIL Planta 4.0 es una plataforma web para gestionar la producción de TXIRBIL Mecanizados S.L. Reúne órdenes de fabricación, partes de producción, calidad, máquinas e incidencias en un mismo lugar. Dirección, calidad, operarios y clientes pueden consultar la información que necesitan según su rol, mientras la IA ayuda a clasificar incidencias y responder preguntas sobre la planta.

## 2. Funcionalidades
_Marca lo que está terminado y añade capturas en `docs/capturas/`._

- [ ] Portada e identidad visual
- [ ] Inicio de sesión y roles (dirección, calidad, operario, cliente)
- [ ] Consulta de órdenes de fabricación
- [ ] Formulario de parte de producción e incidencias
- [ ] Panel de control con KPI (OEE, rechazo, OTD, no calidad)
- [ ] Clasificador de incidencias con IA
- [ ] Asistente «Pregunta a la planta»
- [ ] Aviso legal, privacidad y cookies

## 3. Arquitectura

```mermaid
flowchart LR
    Browser["Navegador"]
    Vercel["Vercel · Next.js"]
    Supabase["Supabase · Base de datos + Auth"]
    Gemini["Gemini · IA"]

    Browser -->|"Páginas y acciones"| Vercel
    Browser -->|"Inicio de sesión y datos"| Supabase
    Vercel -->|"Consultas desde el servidor"| Supabase
    Vercel -->|"Petición de IA"| Gemini
```

- **Claves públicas de Supabase:** `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Se guardan en `.env.local` durante el desarrollo y en *Environment Variables* de Vercel al publicar.
- **Clave secreta de Gemini:** `GOOGLE_GENERATIVE_AI_API_KEY` y el modelo `GEMINI_MODEL`. Se guardan en `.env.local` y en *Environment Variables* de Vercel, pero nunca llevan el prefijo `NEXT_PUBLIC_` porque solo se usan en el servidor.
- **Clave de servicio de Supabase:** no se usa en la aplicación web. La contraseña de la base de datos se guarda en un gestor seguro, nunca en el repositorio.

## 4. Datos y analítica
_Tablas usadas, KPI calculados y las 3 conclusiones de negocio más importantes que has descubierto._

## 5. Seguridad
_Roles, políticas RLS, gestión de secretos y resumen de la auditoría (enlace a `docs/checklist-seguridad.md`)._

## 6. Inteligencia artificial
_Qué hace la IA, qué modelo se usa, qué datos se le envían y cuáles no, el system prompt, la precisión medida y la clasificación de riesgo según el AI Act._

## 7. Proceso
- Diario de prompts: [`docs/diario-de-prompts.md`](docs/diario-de-prompts.md)
- Fichas de sprint: [`docs/sprints/`](docs/sprints/)

## 8. Tecnologías
Next.js · TypeScript · Tailwind CSS · shadcn/ui · Supabase · Vercel · Recharts · Vercel AI SDK · Google Gemini · GitHub Copilot

---
<sub>Plantilla basada en el *Next.js + Supabase Starter* (MIT). Para la puesta en marcha, consulta [`docs/00-guia-de-arranque.md`](docs/00-guia-de-arranque.md).</sub>
