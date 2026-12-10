/**
 * Fecha de primera publicación de cada guía y pregunta (`datePublished` del
 * schema Article). Es fija: no se toca al editar una página; para eso está el
 * campo `updated` (o `updatedIso` en `GuiaArticle`), que va a `dateModified`.
 *
 * Origen: fecha del commit que creó la página en este repo (2026-12-09):
 * - `src/app/guias/<slug>/page.tsx`: `git log --follow --diff-filter=A`.
 * - `informational-content.ts` y `preguntas/_content/guides.ts`: primer commit
 *   que agregó el `slug`/`path` (`git log --reverse -S`).
 *
 * Página nueva: agregar su ruta con la fecha del día en que se publica. Si
 * falta, el schema usa la fecha `updated` como publicación (comportamiento
 * anterior), así que olvidarla no rompe nada.
 */
export const CONTENT_PUBLISHED: Readonly<Record<string, string>> = {
  // Guías con plantilla propia (GuiaArticle)
  "/guias/acompanar-a-alguien-en-duelo": "2026-10-16",
  "/guias/ataque-de-panico-que-hacer": "2026-10-16",
  "/guias/duelo-etapas-y-mitos": "2026-10-16",
  "/guias/familiar-con-ludopatia": "2026-10-16",
  "/guias/psicologo-o-psiquiatra": "2026-10-16",
  "/guias/si-un-cercano-habla-de-hacerse-dano": "2026-10-16",
  "/guias/como-elegir-psicologo-online": "2026-10-31",
  "/guias/terapia-online-es-segura": "2026-11-01",
  "/guias/terapia-online-o-presencial": "2026-11-02",

  // Guías de informational-content.ts (InformationalArticle)
  "/guias/que-es-el-emdr": "2026-10-17",
  "/guias/estilos-de-apego": "2026-10-17",
  "/guias/burnout-laboral": "2026-10-17",
  "/guias/higiene-del-sueno": "2026-10-17",
  "/guias/emocion-y-comida": "2026-10-17",
  "/guias/regulacion-emocional": "2026-10-17",
  "/guias/comunicacion-en-pareja": "2026-10-18",
  "/guias/que-es-el-tept": "2026-10-18",
  "/guias/familiar-con-problema-de-alcohol": "2026-10-18",

  // Preguntas de informational-content.ts (InformationalArticle)
  "/preguntas/que-es-la-erp-para-el-toc": "2026-10-17",
  "/preguntas/emdr-autoadministrado-y-terapia": "2026-10-17",
  "/preguntas/como-saber-si-es-burnout": "2026-10-17",
  "/preguntas/que-es-el-apego-ansioso": "2026-10-17",
  "/preguntas/duelo-o-depresion": "2026-10-17",
  "/preguntas/por-que-la-mente-no-para": "2026-10-17",
  "/preguntas/como-poner-un-limite": "2026-10-17",
  "/preguntas/sintomas-fisicos-de-la-ansiedad": "2026-10-18",
  "/preguntas/senales-de-baja-autoestima": "2026-10-18",
  "/preguntas/obsesiones-y-compulsiones": "2026-10-19",
  "/preguntas/procrastinacion-y-ansiedad": "2026-10-19",
  "/preguntas/senales-de-depresion": "2026-10-21",
  "/preguntas/que-es-un-trauma-psicologico": "2026-10-21",
  "/preguntas/como-es-una-sesion-de-psicologia-online": "2026-10-21",
  "/preguntas/como-funciona-la-terapia-psicologica-online": "2026-10-21",
  "/preguntas/que-hace-un-especialista-en-estres-postraumatico": "2026-10-21",
  "/preguntas/como-ayuda-la-terapia-tras-abuso-en-la-infancia": "2026-10-22",
  "/preguntas/reembolso-isapre-terapia-online": "2026-10-27",
  "/preguntas/ataque-de-ansiedad-o-ataque-de-panico": "2026-11-28",
  "/preguntas/que-es-la-ansiedad-generalizada": "2026-11-30",

  // Preguntas de preguntas/_content/guides.ts (QuestionGuide)
  "/preguntas/cuanto-dura-una-terapia-psicologica": "2026-10-16",
  "/preguntas/que-es-la-terapia-cognitivo-conductual": "2026-10-16",
  "/preguntas/la-terapia-online-funciona": "2026-10-16",
  "/preguntas/ansiedad-o-estres": "2026-10-16",
  "/preguntas/la-ludopatia-es-una-enfermedad": "2026-10-16",
  "/preguntas/pareja-con-adiccion-al-juego": "2026-10-16",
  "/preguntas/cada-cuanto-ir-al-psicologo": "2026-10-16",
  "/preguntas/que-es-un-ataque-de-panico": "2026-10-16",
  "/preguntas/cuanto-dura-un-duelo": "2026-10-16",
};

export function getContentPublished(path: string): string | undefined {
  const normalized = path.length > 1 ? path.replace(/\/+$/, "") : path;
  return CONTENT_PUBLISHED[normalized];
}
