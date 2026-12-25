# Reporte SEO: gonzalopedrosa.cl (2026-12-09)

Auditoría de solo lectura. No se modificó código, no hubo commit, push, deploy ni build. No se leyeron archivos `.env*` ni carpetas `data/`.

---

## 0. Alcance, método y límites

**Fuentes usadas**

| Fuente | Qué se hizo |
|---|---|
| Repo (rama `seo-audit-1209`, HEAD `2e7d8e9`, igual a `main`) | Lectura de `src/app/**`, `src/lib/**`, `next.config.ts`, `vercel.json`, `src/middleware.ts`, `public/` |
| Producción (`https://www.gonzalopedrosa.cl`, 2026-12-09) | `curl` de `robots.txt`, `sitemap.xml`, headers, redirects y HTML de **las 108 URLs del sitemap**. Parseo de title, meta, canonical, robots, H1-H3, JSON-LD y enlaces internos. Comparación de texto entre páginas (5-gramas) |
| Docs internos | `SEO-CHANGELOG.md`, `docs/seo/ctr-tracking.md`, `self-learn/seo/*`, `planes/seo-web-organica.md`, `docs/seo-auditoria-plan-ejecucion-2026-07-23.md`, `docs/seo-mejoras-2026-10-13.md`, `docs/seo-oportunidades-ronda2.md`, `docs/google-ads-informe-ads-2026-10-08.md` |
| schema.org | Se comprobó en vivo que `schema.org/Psychologist` devuelve **404** y que `ProfessionalService` figura como **deprecado** |
| `git log` | Historial de titles en las money pages |

**Lo que NO se pudo medir (no se inventan cifras)**

- **Search Console en vivo:** requiere credenciales en `.env.local`, que no se leyó. Las cifras GSC que aparecen acá salen de los changelogs del repo y se citan con su fecha.
- **Core Web Vitals:** la API de PageSpeed respondió `HTTP 429` (cuota agotada, igual que en los lotes de noviembre). No hay datos de campo (CrUX) ni de laboratorio. Solo se midió el TTFB con `curl` y el peso de los recursos.
- **GA4:** según los changelogs, el conector pide reautenticación desde noviembre.
- **Conversiones orgánicas:** no se pueden medir con el código actual (ver §5.4).
- **Google Business Profile, reseñas y backlinks:** no se pueden verificar desde el repo.
- **Volúmenes de búsqueda:** no hay herramienta de keywords. La demanda se infiere de los términos reales de Google Ads (oct 2026) y de las consultas GSC citadas en los changelogs.

**Lo que ya se hizo y no se repite:** sitemap automático, canónicos `www`, 30 redirects 301/308 de consolidación, robots con `/interno` bloqueado en todos los grupos, directorio de enlaces en la portada (oct-13), clúster online con roles definidos, 19 guías y 30 preguntas, y lotes CTR de snippets (oct-dic). Este informe no vuelve a proponer esos cambios. Sí señala dónde algunos tuvieron efectos secundarios.

---

## 1. Diagnóstico en una página

**La base técnica está sana:** 108/108 URLs responden 200, todas tienen canonical propio en `www`, ninguna tiene `noindex` por error, el sitio es SSG con caché de Vercel y el contenido llega en el HTML inicial. **El problema ya no es técnico. Es de estrategia, calidad de contenido y confianza.**

| Métrica GSC (90 d) | Snapshot 2026-08-23 | Changelog 2026-12-03 | Lectura |
|---|---:|---:|---|
| Clics | 28 | 81 | ×2,9 |
| Impresiones | 406 | 4.614 | ×11 |
| CTR | 6,9 % | 1,76 % | −5 pp |
| Posición media | 10,7 | 30,8 | +20 posiciones |
| 7 d al 2026-12-02 | — | 6 clics / 681 impr / CTR 0,88 % | El CTR semanal viene bajando |

Las impresiones crecieron con `/guias` y `/preguntas`, que son temas nacionales y en posiciones profundas. Los clics no acompañaron, y **las páginas que venden (Chillán y online) llevan desde fines de octubre congeladas** por regla del proceso CTR ("No se tocan `/ads`, `/sitelink` ni las páginas locales de Chillán").

**Cinco hallazgos críticos**

1. **Las money pages se volvieron informativas.** `/psicologo-ansiedad-chillan` pasó de «Psicólogo para ansiedad en Chillán | Agenda hoy · $35.000» a «Ansiedad en Chillán: qué es, síntomas y tratamiento» (commit `68053c4`, 18 oct). Lo mismo con depresión, TOC, pareja y EMDR. En TOC el title quedó casi igual al de la pregunta informativa: «Terapia ERP para el TOC: qué es y cómo **se practica**» contra «Terapia ERP para el TOC: qué es y cómo **funciona**».
2. **El usuario lee texto de "ruteo" anti-canibalización.** Hay 37 frases de este tipo en 21 páginas: «Esta ficha es la atención en Chillán», «La evidencia de si sirve está en otra página» (¡como viñeta de *ventajas*!), «Si la frase que escribiste es especialista en estrés postraumático…». Además, 14 meta descriptions gastan el snippet en descargos como «no promete un cupo» o «el mismo nombre de la portada». Es contenido escrito para el buscador: daña el CTR, la conversión y las señales de contenido útil.
3. **Las señales de confianza no cuadran en un sitio YMYL de salud.** El JSON-LD declara `AggregateRating` 4,8 con 124 reseñas y la portada muestra «124 reseñas», pero ninguna fuente lo respalda. `/perfil` muestra «281 experiencias». Los testimonios llevan iniciales distintas en la portada y en `/mejor-psicologo-chillan-opiniones`. `/perfil`, que es la página de autor de todas las guías, tiene 132 palabras, una frase cortada («tengo más de 7 años de experiencia con») y dice «formato online» cuando también hay consulta presencial.
4. **No se mide la conversión orgánica.** 48 archivos orgánicos enlazan a `wa.me` con un `<a>` simple: sin texto prellenado y sin evento `dataLayer`. Solo `WhatsAppButton` (alcoholismo y sitelinks) dispara `whatsapp_lead`. Hoy no se puede saber qué página orgánica genera consultas.
5. **Los servicios que se venden con Ads no tienen versión orgánica.** Los términos reales de Ads (30 d, oct 2026) muestran demanda de ludopatía (`ludopatia` 45 impr, `psicologo ludopatia` 2 conversiones), evaluación bariátrica (`psicologa bariatrica` 38 impr), OS10 o guardias (15+15+13+12 impr) y adolescentes (1 conversión). En orgánico esos temas tienen fichas delgadas de ~250-290 palabras (ludopatía, informe) o ni siquiera aparecen en el title (bariátrica dentro de obesidad).

---

## 2. SEO técnico

| Área | Estado | Evidencia (producción 2026-12-09) | Acción |
|---|---|---|---|
| Renderizado | ✅ SSG | `x-nextjs-prerender: 1`, `x-vercel-cache: HIT`, contenido en el HTML inicial. TTFB de 127 a 163 ms (6 URLs, 2 muestras) | — |
| Excepción `/perfil` | ⚠️ | `export const dynamic = "force-dynamic"` en `src/app/perfil/page.tsx:15`. Responde `cache-control: private, no-cache, no-store` y `x-vercel-cache: MISS` | Quitar `force-dynamic`: la página no usa datos de la request |
| robots.txt | ✅ | `Disallow: /interno` y `/api/` en los 8 grupos; sitemap declarado | — |
| `/interno` | ⚠️ (no es SEO) | Responde **200** con «Laboratorio interno» a un `curl` anónimo. Tiene `noindex` y está bloqueado en robots | Confirmar que los datos estén protegidos por `interno-auth` |
| Sitemap | ✅ con matices | 108 URLs, todas 200 sin redirección, sin `/ads`, `/sitelink`, `/links` ni `/interno` | Ver lastmod |
| lastmod | ⚠️ | Al menos **7** URLs con contenido actualizado y lastmod viejo. Ejemplo: `/preguntas/emdr-autoadministrado-y-terapia` se editó el 2026-12-06 y el sitemap dice 2026-10-17. También `que-hace-un-especialista-en-estres-postraumatico` (11-26 vs 10-30), `la-ludopatia-es-una-enfermedad`, `como-funciona-la-terapia-psicologica-online`, `cada-cuanto-ir-al-psicologo`, `como-poner-un-limite` y `cuanto-dura-una-terapia-psicologica`. Otras 23 URLs usan el default `CONTENT_LASTMOD = 2026-08-23` | Derivar lastmod del campo `updated` del contenido (QW9) |
| Canonical | ✅ | 108/108 self-canonical, `https://www`, sin slash final. `og:url` coincide en todas | — |
| Canonical por header | ⚠️ menor | `src/middleware.ts` agrega `Link: rel="canonical"` a todo documento, **incluidos los 404** (`/no-existe-xyz` y `/TERAPIA-ONLINE` devuelven 404 con canonical a sí mismos) y las `/ads/*` con noindex | Limitar el header a respuestas 200 indexables, o quitarlo (el HTML ya lo trae) |
| www / no-www | ✅ | apex → www 308 (`vercel.json`) | — |
| Redirect chains | ⚠️ menor | `http://gonzalopedrosa.cl/` hace 2 saltos (→ https apex → www). `https://gonzalopedrosa.cl/psicologo-centro-chillan` hace 2 (→ www → `/`) | Bajo impacto. En Vercel se puede mandar el apex directo a `https://www` |
| Trailing slash | ✅ | `/terapia-online/` → 308 → `/terapia-online` | — |
| Mayúsculas | ✅ | 404 (no duplica) | — |
| Parámetros | ✅ | `?utm_source=x` → canonical limpio | — |
| hreflang | No aplica | Un solo idioma y país (`lang="es-CL"`, `og:locale es_CL`). Ads quitó Argentina del geo de juego. Contenido con Isapre y *4141, exclusivo de Chile | No agregar hreflang |
| 404 | ✅ | 404 real con `noindex`. `/guias/[slug]` y `/preguntas/[slug]` usan `dynamicParams = false` | — |
| noindex accidental | ✅ ninguno | 96 con `index, follow, max-image-preview:large`, 12 con `index, follow` (las preguntas con `questionMetadata`). `/ads`, `/sitelink`, `/links` e `/interno` con noindex | — |
| JS | ✅ aceptable | Común a todas las páginas: ~160 KB brotli (React/Next ~101 KB + polyfills 41 KB con `noModule`, que los navegadores modernos no descargan). Chunk de página ≤ 0,6 KB | — |
| CSS | ✅ | Un archivo de 10 KB brotli | — |
| Terceros | ✅ | GTM y Pixel de Meta con `lazyOnload`; Vercel Analytics en `requestIdleCallback`. No bloquean | — |
| Imágenes | ✅ | Solo `yo.png` (99 KB) servida por `next/image` en AVIF/WebP. En la portada lleva `priority` y `fetchPriority="high"` a 120 px | — |
| Fuentes | ℹ️ | `Geist` con `preload: false`, pero casi todas las páginas usan `system-ui` en estilos inline. Sin evidencia de CLS (no medible) | Revisar si `Geist` llega a descargarse. Si no se usa, eliminarla |
| HTML portada | ℹ️ | 133 KB sin comprimir y 16,8 KB comprimido, con 106 enlaces del directorio | — |
| CWV | ❓ no medible | PSI 429 | Revisar el informe «Métricas web principales» de GSC (QW/S5) |
| Código muerto | ℹ️ | `src/app/psicologo-especialista-ansiedad-chillan/page.tsx` existe aunque la URL redirige. `baseFAQs` y `getFAQSchema` en `src/lib/schemas.ts` no se usan y contienen afirmaciones que chocan con el resto del sitio («algunos sábados», «50-80 %», «misma efectividad que presencial»). El redirect apex del middleware duplica el de `vercel.json` | Limpiar para que nadie lo reutilice |
| Docs | ℹ️ | `docs/seo/ctr-tracking.md` y `SEO-CHANGELOG.md` mencionan «medidas-mesa-comedor» y «tienda #40», que son de otro sitio. `self-learn/seo/STATE.md` sigue en «79 URLs» y oct-13 | Separar los logs por sitio y actualizar `STATE.md` |

---

## 3. On-page y arquitectura

### 3.1 Inventario (108 URLs indexables)

- **59 páginas de servicio, locales o utilitarias:** portada, `/agendar`, `/perfil`, EMDR autoadministrado y fichas `*-chillan`.
- **19 en `/guias`** (incluido el hub) y **30 en `/preguntas`** (incluido el hub).
- Sin títulos, metas ni H1 duplicados. Cada página tiene exactamente un H1. Todos los titles miden ≤ 60 caracteres y las metas entre 117 y 163.

### 3.2 Titles y H1: problemas

| Problema | Páginas | Ejemplo |
|---|---|---|
| **Money page con title o H1 informativo** | `/psicologo-ansiedad-chillan`, `/psicologo-depresion-chillan`, `/tratamiento-toc-chillan`, `/terapia-de-pareja-chillan`, `/terapia-emdr-chillan`, `/psicologo-bipolaridad-chillan` | Ansiedad: «Ansiedad en Chillán: qué es, síntomas y tratamiento». El H1 no dice «psicólogo» y su meta cierra con «Texto general: no diagnostica» |
| **H1 que no corresponde a la página** | `/terapia-emdr-chillan` | H1 «Qué mirar si buscas un especialista en TEPT» en la página de EMDR. Pelea con `/estres-postraumatico-chillan` y con `/preguntas/que-hace-un-especialista-en-estres-postraumatico` |
| **Plantilla legacy** «Psicólogo X en Chillán \| Gonzalo Pedrosa» con H1 en Title Case agramatical | **24 páginas** | «Psicólogo Duelo en Chillán», «Psicólogo Sentimiento de Culpa en Chillán», «Psicólogo Adicciones en Chillán» |
| **Title de conversión débil** | `/agendar` | «Agendar con un psicólogo en Chillán: qué se coordina». Meta: «…Explica el orden y no promete un cupo.» |
| **Meta descriptions con meta-lenguaje o descargos** | 14 | Ver anexo C.1 |
| H1 con keywords pegadas | `/mejor-psicologo-chillan-opiniones` | «Mejor Psicólogo en Chillán Opiniones» |

### 3.3 Canibalización (con dueño recomendado)

| Clúster | URLs que compiten | Evidencia | Dueño recomendado / acción |
|---|---|---|---|
| **TOC / ERP** | `/tratamiento-toc-chillan` · `/preguntas/que-es-la-erp-para-el-toc` · `/preguntas/obsesiones-y-compulsiones` | Titles casi idénticos. La ficha local repite «qué es la ERP» en dos H2 («Qué es la terapia ERP para el TOC» y «ERP para el TOC: si la búsqueda es ERP TOC…») | La ficha local se queda con «psicólogo/tratamiento TOC» (transaccional) y la pregunta con «qué es ERP». Reescribir el title de la ficha (QW3) y sacarle el H2 de definición |
| **TEPT / trauma** | `/terapia-emdr-chillan` · `/estres-postraumatico-chillan` · `/preguntas/que-hace-un-especialista-en-estres-postraumatico` · `/guias/que-es-el-tept` · `/preguntas/que-es-un-trauma-psicologico` · `/superar-trauma-infancia-chillan` · `/psicologo-abuso-sexual-chillan` · `/preguntas/como-ayuda-la-terapia-tras-abuso-en-la-infancia` | 8 URLs. El changelog (11-26) registra que «especialista en tept» a veces la toma `/terapia-emdr-chillan`. Solapamiento de texto de 20 a 28 % entre `que-es-el-tept`, `que-es-un-trauma-psicologico`, `como-ayuda-la-terapia-tras-abuso` y `que-hace-un-especialista` | EMDR = método; `/estres-postraumatico-chillan` = atención TEPT (transaccional); la pregunta del especialista = informativa. Evaluar un 301 de `/superar-trauma-infancia-chillan` a `/psicologo-abuso-sexual-chillan` según datos GSC (S1) |
| **Isapre** | `/psicologo-isapre-chillan` · `/psicologo-reembolso-isapre-chillan` · `/preguntas/reembolso-isapre-terapia-online` | Las dos fichas locales tienen ~280 palabras con la misma intención y los mismos 4 pasos | **301 de reembolso → isapre** (QW7) |
| **Precio / particular / hoy** | `/consulta-psicologica-precio-chillan` · `/psicologo-particular-chillan` · `/hora-psicologo-chillan-hoy` · `/agendar` | Todas son transaccionales genéricas de 200-320 palabras | Precio es el dueño de «precio/valor». Particular y hoy se mantienen solo si GSC muestra impresiones propias (S2) |
| **Ansiedad** | `/psicologo-ansiedad-chillan` · `/preguntas/sintomas-fisicos-de-la-ansiedad` · `/preguntas/que-es-la-ansiedad-generalizada` · `/preguntas/ansiedad-o-estres` | La ficha local usa la promesa informativa «qué es, síntomas» | La ficha vuelve a la intención transaccional (QW3) |
| **Online** | `/terapia-online` · `/psicologo-online-chillan` · `/terapia-online-vs-presencial-chillan` · `/guias/terapia-online-o-presencial` · 4 preguntas | Los roles están definidos en `self-learn/seo/RULES.md`, pero el desempate se resolvió **con texto visible de ruteo**. Además, «online o presencial» lo cubren 2 URLs: la comparativa local y la guía | Mantener los roles y reemplazar el ruteo por un componente de navegación (S1). Evaluar un 301 de `/terapia-online-vs-presencial-chillan` a `/guias/terapia-online-o-presencial` |
| **Burnout** | `/psicologo-estres-laboral-chillan` · `/guias/burnout-laboral` · `/preguntas/como-saber-si-es-burnout` | Roles razonables | Solo cuidar los títulos |

### 3.4 Enlazado interno

- **Footer global** (`src/app/components/OrganicReadFooter.tsx`): enlaza «Guías · Preguntas · Elegir psicólogo online» desde 104 páginas. Una **guía informativa** recibe más enlaces que cualquier página que convierte, y el footer no lleva a `/agendar`, `/perfil` ni al precio.
- **Enlaces entrantes sin contar la portada ni los hubs:** `/agendar` 19, `/perfil` 24, `/psicologo-ansiedad-chillan` 47, `/terapia-online` 42, `/psicologo-obesidad-chillan` 4 y **`/alcoholismo-chillan` 1**. Alcoholismo es el hub más largo del sitio (1.709 palabras).
- **Cinco páginas reciben 0 enlaces** fuera de la portada y los hubs: `/psicologo-toma-decisiones-chillan`, `/mejor-psicologo-chillan-opiniones`, `/psicologo-identidad-genero-chillan`, `/psicologo-falta-deseo-sexual-chillan` y `/psicologo-fibromialgia-chillan`. Otras 10 reciben solo 1.
- La regla de los lotes de contenido («Sin CTA ni enlaces nuevos a páginas locales») hace que **las páginas que ganan impresiones no pasen autoridad ni tráfico a las que convierten**.
- No hay navegación global (header). Cada página es una isla con breadcrumb.

### 3.5 Contenido delgado

31 páginas que no son guías ni preguntas tienen **menos de 320 palabras totales**, contando breadcrumb y footer. La lista completa está en el anexo C.2. Las más delgadas son `/perfil` (132), `/agendar` (196), `/ayuda-psicologica-urgente-chillan` (225), `/psicologo-adicciones-chillan` (225), `/psicologo-identidad-genero-chillan` (243) y `/hora-psicologo-chillan-hoy` (245). Casi todas siguen la plantilla legacy: lista de síntomas en cajas, 3 FAQ genéricas y CTA a WhatsApp.

### 3.6 URLs

Los slugs están limpios y no conviene cambiarlos (salvo las consolidaciones). Nota: hay temas nacionales con sufijo `-chillan` (`/tratamiento-ludopatia-chillan`, `/psicologo-online-chillan`). Se aceptan, pero el title tiene que mostrar «online» cuando la intención es nacional.

---

## 4. Datos estructurados

### 4.1 Lo que se sirve hoy (todas las páginas)

`layout.tsx` inyecta un `@graph` con `["Person","Psychologist"]` y `["LocalBusiness","ProfessionalService"]`, con `AggregateRating` y `OfferCatalog`. Cada página suma `BreadcrumbList`, `Service` y `FAQPage`. Las guías y preguntas agregan `Article`; algunas páginas, `WebPage`, `ProfilePage` o `CollectionPage`. **Todos los bloques parsean sin errores de JSON.**

### 4.2 Errores y riesgos

| # | Problema | Dónde | Severidad |
|---|---|---|---|
| E1 | `Psychologist` **no existe** en schema.org (`/Psychologist` → 404). La entidad persona usa un tipo desconocido | `src/lib/schemas.ts` (`personSchema`) | Media |
| E2 | `ProfessionalService` está **deprecado** en schema.org | `localBusinessSchema` | Baja-media |
| E3 | `AggregateRating` 4,8/124 en el negocio: son **reseñas sobre uno mismo**, que Google no muestra como estrellas en LocalBusiness ni Organization. Además no hay fuente visible: el repo no dice de dónde salen las 124 reseñas ni las 281 «experiencias» de `/perfil`. Si no son verificables, hay riesgo de acción manual por datos estructurados engañosos | `schemas.ts:100-105`, `src/app/page.tsx:156`, `Perfil.tsx`, `public/llms.txt` | **Alta** |
| E4 | `Service` sin `name` ni `@id`. `provider` apunta a la persona y no al negocio. `OrganicSeoScripts` no pasa `url` (44 páginas). `areaServed` dice solo «Chillán» incluso en páginas que ofrecen online a todo Chile | `getServiceSchema`, `OrganicSeoScripts.tsx` | Media |
| E5 | `Article` con `datePublished = dateModified`: cada edición «republica» la página. Hay 3 plantillas inconsistentes: `guia-article.tsx` usa un `publisher` de tipo Organization con otro nombre, y `QuestionGuide` / `InformationalArticle` usan la persona. `image` es la misma `og.png` en las 108 páginas | `guia-article.tsx:73-95`, `QuestionGuide.tsx:75-81`, `InformationalArticle.tsx:101-106` | Media |
| E6 | `FAQPage` en ~100 páginas. Desde 2023 Google limita los rich results de FAQ a sitios de gobierno o salud muy reconocidos: **no esperar resultados enriquecidos**. No es un error, pero no vale la pena invertir más ahí. `QuestionGuide` además mete el H1 y el lead como primera pregunta | — | Baja |
| E7 | `BreadcrumbList` de un solo elemento en la portada | `src/app/page.tsx` | Baja |
| E8 | `"@context"` dentro de un nodo del `@graph` | `localBusinessSchema` | Cosmética |
| E9 | No hay entidad `WebSite` ni `sameAs` (GBP u otra ficha propia) | layout | Baja-media |

### 4.3 JSON-LD propuesto (listo para aplicar)

**A. `src/lib/schemas.ts`: grafo del layout.** Nota: `layout.tsx` también se renderiza en `/ads/*`, que son noindex. El cambio solo toca JSON-LD y no altera copy ni CTAs de Ads. No tocar `CLINICAL_STATS`, porque Ads lo importa.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.gonzalopedrosa.cl/#website",
      "url": "https://www.gonzalopedrosa.cl/",
      "name": "Gonzalo Pedrosa, psicólogo clínico",
      "inLanguage": "es-CL",
      "publisher": { "@id": "https://www.gonzalopedrosa.cl/#servicio" }
    },
    {
      "@type": "Person",
      "@id": "https://www.gonzalopedrosa.cl/#persona",
      "name": "Gonzalo Pedrosa",
      "jobTitle": "Psicólogo clínico",
      "hasOccupation": {
        "@type": "Occupation",
        "name": "Psicólogo clínico",
        "occupationLocation": { "@type": "City", "name": "Chillán" }
      },
      "description": "Psicólogo clínico en Chillán, con más de 7 años de experiencia en terapia cognitivo-conductual, presencial y online.",
      "image": "https://www.gonzalopedrosa.cl/yo.png",
      "url": "https://www.gonzalopedrosa.cl/perfil",
      "worksFor": { "@id": "https://www.gonzalopedrosa.cl/#servicio" },
      "identifier": {
        "@type": "PropertyValue",
        "name": "Registro Nacional de Prestadores de Salud",
        "value": "504978"
      },
      "knowsAbout": ["Ansiedad", "Depresión", "Terapia cognitivo-conductual", "Crisis de pánico", "TOC", "EMDR", "Estrés"],
      "knowsLanguage": "es"
    },
    {
      "@type": "MedicalBusiness",
      "@id": "https://www.gonzalopedrosa.cl/#servicio",
      "name": "Gonzalo Pedrosa - Psicólogo",
      "url": "https://www.gonzalopedrosa.cl/",
      "image": "https://www.gonzalopedrosa.cl/yo.png",
      "telephone": "+56968257817",
      "priceRange": "$35.000",
      "currenciesAccepted": "CLP",
      "paymentAccepted": "Transferencia bancaria, efectivo, tarjeta de débito o crédito",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Chillán",
        "addressRegion": "Región de Ñuble",
        "addressCountry": "CL"
      },
      "areaServed": [
        { "@type": "City", "name": "Chillán", "sameAs": "https://www.wikidata.org/wiki/Q203727" },
        { "@type": "Country", "name": "Chile" }
      ],
      "founder": { "@id": "https://www.gonzalopedrosa.cl/#persona" },
      "identifier": {
        "@type": "PropertyValue",
        "name": "Registro Nacional de Prestadores de Salud",
        "value": "504978"
      },
      "openingHoursSpecification": [{
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "19:00"
      }],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Atención psicológica",
        "itemListElement": [{
          "@type": "Offer",
          "price": "35000",
          "priceCurrency": "CLP",
          "itemOffered": {
            "@type": "Service",
            "name": "Sesión de psicoterapia individual (50 minutos)",
            "serviceType": "Psicoterapia cognitivo-conductual"
          }
        }]
      }
    }
  ]
}
```

Notas:
- **Se elimina `aggregateRating`.** Si existe una ficha de Google Business Profile real, se agrega `"sameAs": ["<URL de la ficha GBP>"]` al nodo `MedicalBusiness`. No se ponen URLs que no existan.
- Se cambió el `@id` de `areaServed` por `sameAs`, el uso correcto para referenciar Wikidata.
- `paymentAccepted` copia lo ya publicado en `/consulta-psicologica-precio-chillan`.

**B. `Service` por money page.** Reemplaza `getServiceSchema` (agrega `name`, `path` y `channels`) y en `OrganicSeoScripts` suma la prop `path`. Ejemplo para `/psicologo-ansiedad-chillan`:

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.gonzalopedrosa.cl/psicologo-ansiedad-chillan#servicio",
  "name": "Psicoterapia para la ansiedad",
  "serviceType": "Terapia cognitivo-conductual",
  "url": "https://www.gonzalopedrosa.cl/psicologo-ansiedad-chillan",
  "provider": { "@id": "https://www.gonzalopedrosa.cl/#servicio" },
  "areaServed": [
    { "@type": "City", "name": "Chillán" },
    { "@type": "Country", "name": "Chile" }
  ],
  "availableChannel": {
    "@type": "ServiceChannel",
    "serviceUrl": "https://www.gonzalopedrosa.cl/agendar",
    "availableLanguage": "es"
  },
  "offers": {
    "@type": "Offer",
    "price": "35000",
    "priceCurrency": "CLP",
    "url": "https://www.gonzalopedrosa.cl/agendar"
  }
}
```

Firma sugerida (TypeScript, `src/lib/schemas.ts`):

```ts
export function getServiceSchema(p: {
  name: string; serviceType: string; description: string; path: string;
  online?: boolean; // true: Chillán + Chile
}) {
  const url = toCanonicalUrl(p.path);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#servicio`,
    name: p.name,
    serviceType: p.serviceType,
    description: p.description,
    url,
    provider: { "@id": `${SITE_URL}/#servicio` },
    areaServed: p.online === false
      ? { "@type": "City", name: "Chillán" }
      : [{ "@type": "City", name: "Chillán" }, { "@type": "Country", name: "Chile" }],
    offers: { "@type": "Offer", price: String(CLINICAL_STATS.sessionPriceClp), priceCurrency: "CLP", url: toCanonicalUrl("/agendar") },
  };
}
```

**C. `Article` unificado** para guías y preguntas. Una sola función en `schemas.ts`, usada por `guia-article.tsx`, `QuestionGuide.tsx` e `InformationalArticle.tsx`:

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://www.gonzalopedrosa.cl/guias/psicologo-o-psiquiatra#article",
  "headline": "Psicólogo o psiquiatra: diferencia y quién hace terapia",
  "description": "…",
  "inLanguage": "es-CL",
  "datePublished": "2026-10-17",
  "dateModified": "2026-10-28",
  "author": { "@id": "https://www.gonzalopedrosa.cl/#persona" },
  "publisher": { "@id": "https://www.gonzalopedrosa.cl/#servicio" },
  "mainEntityOfPage": "https://www.gonzalopedrosa.cl/guias/psicologo-o-psiquiatra",
  "isPartOf": { "@id": "https://www.gonzalopedrosa.cl/#website" },
  "image": "https://www.gonzalopedrosa.cl/og.png"
}
```

Esto implica agregar un campo `published` fijo (fecha de la primera publicación, sacada del `git log` del archivo) aparte de `updated`.

**D. Portada:** quitar el `BreadcrumbList` de un elemento de `src/app/page.tsx`.

---

## 5. Contenido, copy y conversión

### 5.1 Intención de búsqueda de las landings principales

| URL | Intención probable | Lo que entrega hoy | Brecha |
|---|---|---|---|
| `/` | «psicólogo Chillán», marca | Title con la marca primero; rating sin fuente; directorio de 106 enlaces | Poner «Psicólogo en Chillán» al inicio del title y una prueba de confianza verificable |
| `/psicologo-ansiedad-chillan` | Transaccional local | Title informativo; buen cuerpo (TCC, $35.000, Isapre, formación) | Volver a un title y H1 transaccionales |
| `/tratamiento-toc-chillan` | Transaccional (psicólogo TOC) | Title casi igual al de la pregunta ERP; dos H2 que definen ERP | Diferenciar |
| `/terapia-emdr-chillan` | Transaccional (terapia EMDR) | H1 sobre «especialista TEPT»; el lead es un párrafo de ruteo con 6 enlaces | Reescribir H1 y lead |
| `/psicologo-online-chillan` | Psicólogo online con base en Chillán | El lead explica qué página leer; 7 frases de ruteo | Reescribir el lead |
| `/terapia-online` | Terapia online en Chile (nacional) | 3 H2 dedicados a sinónimos («¿Terapias online y terapia psicológica online son lo mismo?»); keyword stuffing | Reescribir: proceso, precio, cómo empezar y requisitos |
| `/terapia-de-pareja-chillan` | Transaccional | Buen contenido (869 palabras); title informativo | Title transaccional |
| `/agendar` | Conversión | 196 palabras; title «qué se coordina» | Title, horarios, qué escribir y tiempos |
| `/perfil` | Confianza y autor | 132 palabras, frase cortada, cifras contradictorias | Rehacer (S3) |
| `/alcoholismo-chillan` | Mixta | 1.709 palabras, pero 1 enlace entrante | Enlazar desde las guías de alcohol |

### 5.2 Copy de "ruteo" visible: qué cambiar

Hay 37 frases en 21 páginas, con concentración en `/psicologo-online-chillan` (7), `/preguntas/reembolso-isapre-terapia-online`, `/preguntas/que-es-un-ataque-de-panico` y `/preguntas/como-es-una-sesion-de-psicologia-online` (3 cada una).

Regla propuesta para el proceso automatizado de contenido:
- **Se permite** enlazar con un ancla descriptiva dentro de una frase útil para el lector («Si te preocupa la privacidad, revisa qué hace segura una videollamada»).
- **No se permite** describir el rol SEO de la página («esta ficha es…», «está en otra página», «el mismo nombre de la portada», «si la frase que escribiste es…», «no promete un cupo») ni dedicar H2 a sinónimos de la keyword.

Reescrituras de los leads más dañinos (se usan solo datos ya publicados en el sitio):

- **`/psicologo-online-chillan`**: «Atiendo por videollamada desde Chillán y también en la consulta del centro de la ciudad. La sesión dura 50 minutos y cuesta $35.000, igual en las dos modalidades, con boleta para reembolso Isapre. Si vives en otra región, puedes hacer todo el proceso online.» En «Ventajas», reemplazar «La evidencia de si sirve está en otra página» por «Puedes alternar videollamada y sesiones presenciales».
- **`/terapia-emdr-chillan`** (H1 «Terapia EMDR en Chillán y online»): «Uso EMDR para trabajar recuerdos traumáticos y estrés postraumático (TEPT), presencial en Chillán o por videollamada. Antes de procesar un recuerdo hay una evaluación y una etapa de preparación. Si primero quieres entender el método, lee [qué es el EMDR].» Eliminar el H2 «Especialista en estrés postraumático» o convertirlo en un párrafo de 2 líneas con enlace a `/estres-postraumatico-chillan`.
- **`/tratamiento-toc-chillan`** (H1 «Tratamiento del TOC con terapia ERP en Chillán y online»): mantener la primera frase del lead. Borrar «Esta página es la de Chillán» y el H2 «ERP para el TOC: si la búsqueda es ERP TOC…». Dejar un solo enlace a la pregunta ERP.
- **`/terapia-online`**: «Terapia psicológica por videollamada para cualquier región de Chile, con un psicólogo clínico que trabaja con terapia cognitivo-conductual. Sesiones de 50 minutos a $35.000 y boleta para reembolso Isapre. No es un chat ni un servicio de urgencia.» Reemplazar los H2 de sinónimos por «Cómo empezar», «Qué necesitas para la videollamada», «Valor e Isapre» y «Cuándo conviene presencial».
- **`/perfil`**: eliminar «La portada usa el mismo nombre. Para leer, parte por las guías o las preguntas.» y completar la frase cortada de `SobreMi`.

### 5.3 Confianza y E-E-A-T (sitio YMYL de salud mental)

| Señal | Estado | Acción |
|---|---|---|
| Registro RNPI 504978 visible y en el schema | ✅ Bien | Mantener y enlazar a la búsqueda pública con instrucciones |
| Rating «4,8 · 124 reseñas» (portada, `/agendar`, `llms.txt`, JSON-LD) | ⚠️ Sin fuente | Enlazar la fuente real (GBP u otra plataforma). Si no es verificable, retirarlo |
| «281 experiencias» en `/perfil` | ⚠️ Contradice las 124 | Unificar cifra y fuente |
| Testimonios con iniciales (portada: M.C., P.R., J.S., A.M.; opiniones: M.R., C.S., J.L., A.V.) | ⚠️ Sin fuente y distintos entre páginas | Usar reseñas verificables o quitarlos. Revisar además lo que diga el código de ética profesional que corresponda sobre testimonios (no verificado acá) |
| «Especialización en Terapia Cognitivo-Conductual» (ansiedad y `baseFAQs`) | ⚠️ Sin detalle | `site-config.ts` dice «No inventar universidad». Si hay un postítulo real, nombrarlo en `/perfil`; si no, decir «formación en TCC» |
| Horario de `/perfil` («Lunes 11:00 - 11:45», «formato online») | ⚠️ Contradice 50 min y presencial | Corregir |
| Números de crisis | ⚠️ Inconsistentes | `/hora-psicologo-chillan-hoy` usa Salud Responde 600 360 7777 y las guías usan *4141 y 131. Unificar a *4141 + 131 (+ Salud Responde si se quiere) |
| Autor en guías | ✅ Hay schema de autor | Falta un byline visible «Escrito por Gonzalo Pedrosa, psicólogo clínico (RNPI 504978) · Actualizado el…» en las 3 plantillas, con enlace a `/perfil` |

### 5.4 CTAs y fricción de conversión desde orgánico

- **No hay medición:** 48 archivos orgánicos con `<a href="https://wa.me/56968257817">` simple. No llevan `?text=` ni `dataLayer.push`. Solo `WhatsAppButton` (`AlcoholismLandingPage` y `/sitelink/*`) dispara `whatsapp_lead`. GA4 está desconectado. **No se sabe qué páginas orgánicas generan consultas.** Si GTM tuviera un trigger genérico de clic en `wa.me` lo resolvería, pero eso no se puede verificar desde el repo: hay que revisarlo en GTM.
- **No hay atribución en el chat:** al no tener texto prellenado, el mensaje no dice desde qué tema escribe la persona. Las landings de Ads sí lo hacen («…sesión de terapia online para adicción al juego»).
- **CTA a `/agendar`:** 88 de 108 URLs no enlazan a `/agendar`. Las locales lo compensan con WhatsApp directo; las guías y preguntas no tienen CTA, por regla.
- **`/agendar`** no tiene horarios visibles, no dice qué escribir en el primer mensaje y su title no invita a la acción.

### 5.5 Huecos de contenido y clústeres (Chile)

**Demanda comprobada en Ads** (términos reales, 30 d al 2026-10-08) **sin página orgánica fuerte:**

| Clúster | Términos (impr / conv.) | Situación orgánica | Propuesta |
|---|---|---|---|
| Ludopatía / apuestas online | ludopatia 45; psicologo ludopatia 16 / **2 conv**; como dejar la ludopatia 7; como dejar las apuestas deportivas 3; tratamiento ludopatia chile 4 | `/tratamiento-ludopatia-chillan`: 292 palabras, title local; 3 guías y preguntas informativas buenas | QW10 + enriquecer la ficha como «Tratamiento de la ludopatía online», con apuestas deportivas y casino online, y enlazarla desde las 3 piezas informativas |
| Evaluación bariátrica | psicologa bariatrica 38; psicologo bariatrico 23; psicólogo bariatrico 16 / 1 conv; evaluacion psicologica para cirugia bariatrica 5 | Consolidada en `/psicologo-obesidad-chillan` (oct-24b). Menciona «bariátrica» 9 veces, pero no en el title ni el H1 | QW10 (title/H1). Si GSC confirma impresiones bariátricas, reconsiderar la URL propia (S4) |
| Certificado / informe OS10 (guardias) | certificado psicológico os10 15; …guardia de seguridad 15+13; …para os10 12 | Solo `/ads` (noindex). Orgánico: `/informe-psicologico-chillan` (246 palabras, genérica). GSC registra además «certificado psicológico» con 43 impr sin URL adecuada (changelog 12-04) | S4: página orgánica de certificado e informe psicológico, con OS10 como sección |
| Adolescentes | psicólogo adolescentes 4 / 1 conv; psicologa adolescente 6; terapia adolescente 4 | Solo `/ads/adolescentes`. `/orientacion-padres-chillan` es delgada | S4: «Psicólogo para adolescentes en Chillán y online» |
| Informe de cambio de nombre / evaluación psicolaboral | (campañas activas en Ads) | Sin versión orgánica | S4 (menor prioridad) |

**Local Chillán.** No hay datos de volumen; validar en GSC filtrando «chillan» antes de crear nada:
- «psicólogo Chillán» y «psicólogo en Chillán»: portada (title QW3).
- precio / valor / Isapre: precio + Isapre (consolidado).
- **Fonasa: hueco.** Ninguna página orgánica responde «¿atiendes por Fonasa?». Una FAQ honesta en precio y en la portada captura y filtra esa búsqueda. En Ads, «fonasa» figura como negativa, lo que indica que la búsqueda existe.
- Chillán Viejo, San Carlos y Bulnes: **no crear landings por ciudad** (regla vigente y razonable). Una FAQ de cobertura en la portada y en online basta.

**Argentina:** no aplica. El sitio, los precios, Isapre y las líneas de crisis son de Chile, y Ads ya excluyó Argentina.

---

## 6. Plan de acción priorizado

### Top 10 quick wins (alto impacto, bajo esfuerzo)

> Todos respetan las reglas del repo: tuteo chileno, sin tocar `src/app/ads/**` ni datos nuevos no publicados. Antes de cada cambio de title, revisar su congelamiento en `SEO-CHANGELOG.md` (los lotes de dic se miden del 12-12 al 01-03).

| # | Cambio | Archivo(s) | Detalle concreto | Esfuerzo |
|---|---|---|---|---|
| **QW1** | Arreglar el JSON-LD base y quitar el rating sin fuente | `src/lib/schemas.ts`, `src/app/layout.tsx` | Aplicar §4.3 A: `Person` + `hasOccupation`, `MedicalBusiness` y `WebSite`; borrar `aggregateRating` y el `@context` interno. Mientras no haya fuente, quitar «4.8 · 124 reseñas» de `src/app/page.tsx:150-158`, «★ 4,8» de `src/app/agendar/page.tsx` y la línea «Valoración publicada» de `public/llms.txt`. No tocar `CLINICAL_STATS` (lo usa Ads) | 1 h |
| **QW2** | Reescribir las 14 metas con meta-lenguaje | Ver anexo C.1 | Texto nuevo en el anexo A para las principales. Para el resto, aplicar la regla: borrar la última frase de descargo y reemplazarla por un beneficio o dato concreto ya publicado | 2 h |
| **QW3** | Volver a titles y H1 transaccionales en las money pages | `src/app/page.tsx` (`title`), `psicologo-ansiedad-chillan/page.tsx`, `psicologo-depresion-chillan/page.tsx`, `tratamiento-toc-chillan/page.tsx:13,20,28,133`, `terapia-emdr-chillan/page.tsx:14,130`, `terapia-de-pareja-chillan/page.tsx`, `agendar/page.tsx` | Titles, metas y H1 del anexo A (largos ya validados). Portada: el title con «Psicólogo en Chillán» al inicio es una **prueba**: medir los clics de la marca a 28 d y revertir si caen | 2 h |
| **QW4** | Sacar el texto de ruteo de 4 landings | `psicologo-online-chillan/page.tsx`, `terapia-emdr-chillan/page.tsx`, `tratamiento-toc-chillan/page.tsx`, `terapia-online/page.tsx` | Leads de §5.2. Eliminar los H2 de sinónimos en `/terapia-online` (líneas ~54 y ~181 en adelante) | 3 h |
| **QW5** | Medir WhatsApp orgánico y prellenar el mensaje | `src/app/components/OrganicReadFooter.tsx`, `src/app/components/WhatsAppButton.tsx`, `src/lib/site-config.ts` | (a) En `OrganicReadFooter` (ya es client y ya se oculta en `/ads`, `/sitelink`, `/interno` y `/links`), un listener delegado: `document.addEventListener("click", e => { const a = (e.target as Element)?.closest?.('a[href^="https://wa.me/"]'); if (!a \|\| a.hasAttribute("data-wa-tracked")) return; window.dataLayer?.push({ event: "whatsapp_click_organico", page_path: location.pathname, label: a.getAttribute("href") }); }, { capture: true })`, dentro de un `useEffect` declarado **antes** del `return null`. (b) Agregar `data-wa-tracked` al `<a>` de `WhatsAppButton` para no contar doble. (c) En GTM, crear un tag de evento GA4 con ese evento. Usar otro nombre que `whatsapp_lead` para no mezclarlo con la conversión de Ads. (d) Helper `waHref(tema)` en `site-config.ts` que arme `?text=Hola, vi tu página sobre {tema} y quiero agendar una hora` | 3 h + GTM |
| **QW6** | Footer orientado a conversión | `src/app/components/OrganicReadFooter.tsx` | Agregar una fila «Agendar hora · Precio y Isapre · Perfil profesional (RNPI 504978) · Consulta en el centro de Chillán y online a todo Chile». Mantener Guías y Preguntas, y quitar «Elegir psicólogo online» del footer (ya tiene 104 enlaces) | 30 min |
| **QW7** | Fusionar las dos fichas Isapre | `next.config.ts`, `src/lib/organic-routes.ts`, `src/lib/organic-service-directory.ts` y los 9 archivos que enlazan a la URL vieja | 301 de `/psicologo-reembolso-isapre-chillan` a `/psicologo-isapre-chillan`. Pasar a la ficha destino la lista de Isapres y los pasos únicos. Borrar `src/app/psicologo-reembolso-isapre-chillan/`. Actualizar los enlaces internos: `page.tsx`, `psicologo-online-chillan`, `psicologo-ansiedad-chillan`, `consulta-psicologica-precio-chillan`, `psicologo-estudiantes-chillan`, `mejor-psicologo-chillan-opiniones`, `primera-consulta-psicologo-chillan`, `psicologo-particular-chillan` y `informational-content.ts` | 1,5 h |
| **QW8** | Arreglar `/perfil` (página de autor) | `src/app/perfil/page.tsx`, `src/app/components/Perfil.tsx`, `SobreMi.tsx` | Quitar `export const dynamic = "force-dynamic"`. Corregir «formato online» a «presencial en Chillán y online». Completar la frase cortada. Áreas de enfoque reales (ansiedad, pánico, TOC/ERP, depresión, trauma/EMDR, pareja). Horarios de 50 min o sin horarios fijos. Unificar cifras con la portada. Title y meta del anexo A | 2 h |
| **QW9** | lastmod confiable | `src/app/sitemap.ts`, `src/lib/organic-routes.ts` | Para las rutas de `informational-content.ts` y `guides.ts`, usar `updated` como lastmod (el que sea más reciente entre ese campo y `lastModified`). Corregir hoy las 7 desfasadas de §2 | 1 h |
| **QW10** | Alinear los snippets con la demanda probada en Ads | `src/app/tratamiento-ludopatia-chillan/page.tsx`, `src/app/psicologo-obesidad-chillan/page.tsx` | Títulos del anexo A: «Tratamiento de la ludopatía online \| Psicólogo» y «Evaluación psicológica bariátrica \| Chillán y online». H1 de obesidad: «Evaluación psicológica bariátrica y psicólogo para la obesidad en Chillán» | 45 min |

### Top 5 mejoras estructurales

**S1. Arquitectura de intención sin texto de ruteo (dueño único por intención + puentes).**
- Crear `src/lib/intent-owners.ts`: un mapa clúster → URL dueña transaccional → URLs informativas. La base ya existe en `src/lib/intent-clusters.ts`; extenderla.
- Crear un componente `IntentBridge` que se renderice al final de `guia-article.tsx`, `QuestionGuide.tsx` e `InformationalArticle.tsx`: «Si quieres trabajar esto en terapia: [ficha dueña] · [Agendar]». Así las piezas que ganan impresiones pasan tráfico y enlaces a las que convierten. Hoy la regla «sin enlaces a páginas locales» lo impide, y hay que cambiarla en `self-learn/seo/RULES.md`.
- Resolver los clústeres TOC, TEPT y ansiedad según §3.3. Evaluar con GSC (16 meses) estos 301 candidatos: `/superar-trauma-infancia-chillan` → `/psicologo-abuso-sexual-chillan` y `/terapia-online-vs-presencial-chillan` → `/guias/terapia-online-o-presencial`.
- Prohibir en el pipeline automatizado las frases de §5.2 con un lint de copy en `scripts/` que falle si aparecen «esta ficha», «otra página», «no promete», etc.

**S2. Una plantilla para las ~40 fichas locales y poda de las delgadas.**
- Crear `src/app/components/ServiceLanding.tsx` (solo orgánico) con: H1 transaccional, respuesta en 2 líneas (qué trabajo, modalidad, $35.000, Isapre), CTA de WhatsApp medido (QW5), bloque de confianza (foto, RNPI, años, enlace a `/perfil`), «Cómo trabajo este tema», 3-5 FAQ específicas, 2-3 lecturas relacionadas y FAQ de ubicación.
- Migrar primero las 24 páginas de plantilla legacy.
- Cruzar las 31 páginas delgadas (anexo C.2) con GSC a 16 meses. Las que tengan 0 impresiones y ningún enlace externo se **fusionan** (301 a la ficha madre: culpa/soledad/toma de decisiones → adulto o autoestima; fibromialgia → ansiedad por la salud o adulto, etc.) o se enriquecen solo si el tema es un servicio real.

**S3. E-E-A-T verificable.**
- `/perfil` como página de autor completa: formación real (no inventar), registro con instrucciones para verificarlo, enfoques, temas que atiende y temas que **no** atiende (derivación), modalidades, dirección aproximada y política de cancelación.
- Reseñas: verificar o crear la ficha de Google Business Profile, pedir reseñas reales y enlazarla (`sameAs`). Recién ahí volver a mostrar un rating, con su fuente.
- Byline visible y «Revisado por» con fecha en las 3 plantillas informativas. Una página `/sobre-este-sitio` con la política editorial: quién escribe, fuentes (NICE, DIPRECE, que ya se citan) y cómo se actualiza.
- Unificar los números de crisis en un componente `SafetyNotice` compartido.

**S4. Páginas orgánicas para los servicios que hoy solo viven en Ads.** Son indexables, no copian `/ads/*`, tienen enfoque informativo-transaccional y van en orden de evidencia:
1. Ludopatía online (reconvertir `/tratamiento-ludopatia-chillan`; no hace falta URL nueva).
2. Certificado e informe psicológico, con OS10 para guardias como sección. Evaluar si conviene reconvertir `/informe-psicologico-chillan` y `/certificado-salud-mental-chillan` en una sola página fuerte.
3. Psicólogo para adolescentes en Chillán y online.
4. Evaluación bariátrica: decidir con datos GSC si vuelve a tener URL propia. Esto contradice la regla «No crear tercera URL bariátrica» de `self-learn/seo/OPORTUNIDADES.md`; los términos de Ads justifican reabrir la discusión.

En cada caso, el precio que se publique tiene que coincidir con el de la landing de Ads vigente.

**S5. Medición y gobierno del proceso.**
- Reautorizar GSC (`npm run gsc:auth`) y GA4. Reportar por **grupo de páginas** (money local / online / guías / preguntas) con clics, impresiones, posición y `whatsapp_click_organico` por página.
- CWV: usar el informe de GSC o una API key propia para PSI (la cuota compartida devuelve 429).
- Dejar los micro-lotes de CTR en páginas con posición > 20. Los propios changelogs concluyen «el cambio de ranking domina sobre el snippet» y «sin datos suficientes». Ese esfuerzo rinde más en S1-S3.
- Revisar la regla «no tocar páginas de Chillán»: hoy congela justo las páginas que convierten.
- Separar los logs por sitio (quitar las referencias a otro proyecto) y actualizar `self-learn/seo/STATE.md` (108 URLs, snapshot GSC de diciembre).

---

## Anexo A: titles, metas y H1 reescritos (listos para aplicar)

Largos verificados con script (title / meta). Todo en tuteo chileno y con datos que ya están publicados en el sitio.

| URL (archivo) | Title | Meta description | H1 |
|---|---|---|---|
| `/` (`src/app/page.tsx`) | Psicólogo en Chillán y online \| Gonzalo Pedrosa (47) | Psicólogo clínico en Chillán con terapia cognitivo-conductual, presencial o por videollamada a todo Chile. Sesión de 50 min a $35.000, con boleta Isapre. (153) | Gonzalo Pedrosa, psicólogo en Chillán (sin cambio) |
| `/agendar` | Agendar hora con psicólogo en Chillán u online (46) | Pide tu hora por WhatsApp: presencial en el centro de Chillán o por videollamada. Sesión de 50 min a $35.000 con boleta Isapre. Respondo en 24 h hábiles. (153) | Agenda tu hora |
| `/perfil` | Gonzalo Pedrosa, psicólogo clínico \| Perfil (43) | Psicólogo clínico en Chillán, inscrito en el Registro Nacional de Prestadores (N.° 504978). Más de 7 años en terapia cognitivo-conductual, presencial y online. (159) | Gonzalo Pedrosa, psicólogo clínico |
| `/psicologo-ansiedad-chillan` | Psicólogo para la ansiedad en Chillán \| TCC y online (52) | Terapia cognitivo-conductual para ansiedad, pánico y preocupación constante. Presencial en Chillán u online, 50 min a $35.000 con boleta Isapre. (144) | Psicólogo para la ansiedad en Chillán |
| `/psicologo-depresion-chillan` | Psicólogo para la depresión en Chillán \| TCC y online (53) | Terapia cognitivo-conductual para la depresión: ánimo bajo, falta de energía o de interés. Presencial en Chillán u online. 50 min a $35.000, boleta Isapre. (155) | Psicólogo para la depresión en Chillán |
| `/tratamiento-toc-chillan` | Psicólogo para el TOC en Chillán \| Terapia ERP (46) | Tratamiento del TOC con exposición y prevención de respuesta (ERP), dentro de la TCC. Presencial en Chillán u online a todo Chile. 50 min a $35.000. (148) | Tratamiento del TOC con terapia ERP en Chillán y online |
| `/terapia-emdr-chillan` | Terapia EMDR en Chillán y online \| Trauma y TEPT (48) | Terapia EMDR para trauma y estrés postraumático, con evaluación y preparación antes de trabajar el recuerdo. Presencial en Chillán u online. 50 min, $35.000. (157) | Terapia EMDR en Chillán y online |
| `/psicologo-online-chillan` | Psicólogo online en Chillán \| Videollamada o sala (49) | Sesiones por videollamada con un psicólogo clínico de Chillán, o en la consulta del centro si lo prefieres. 50 minutos a $35.000 con boleta Isapre. (147) | Psicólogo online en Chillán (sin cambio) |
| `/terapia-online` | Terapia online en Chile con psicólogo clínico (45) | Psicoterapia online por videollamada para cualquier región de Chile: terapia cognitivo-conductual, sesiones de 50 min a $35.000 y boleta para reembolso Isapre. (159) | Terapia online en Chile |
| `/terapia-de-pareja-chillan` | Terapia de pareja en Chillán y online \| Psicólogo (49) | Terapia de pareja para discusiones que se repiten, distancia, celos o una crisis de confianza. Sin tomar bandos. Presencial en Chillán o por videollamada. (154) | Terapia de pareja en Chillán y online |
| `/consulta-psicologica-precio-chillan` | Precio consulta psicológica en Chillán: $35.000 (47) | La sesión cuesta $35.000 (50 min), igual presencial u online, incluida la primera. Boleta para reembolso Isapre, formas de pago y política de cancelación. (154) | Precio de la consulta psicológica en Chillán |
| `/psicologo-isapre-chillan` (tras QW7) | Psicólogo con reembolso Isapre en Chillán y online (50) | Boleta de honorarios electrónica tras cada sesión para pedir reembolso en tu Isapre. Cómo funciona, qué revisar en tu plan y valor de $35.000 por 50 min. (153) | Psicólogo con reembolso Isapre en Chillán |
| `/tratamiento-ludopatia-chillan` | Tratamiento de la ludopatía online \| Psicólogo (46) | Psicólogo para la adicción al juego y a las apuestas online, por videollamada a todo Chile o presencial en Chillán. Terapia cognitivo-conductual, 50 min. (153) | Tratamiento de la ludopatía, online y en Chillán |
| `/psicologo-obesidad-chillan` | Evaluación psicológica bariátrica \| Chillán y online (52) | Evaluación psicológica para cirugía bariátrica y apoyo psicológico en obesidad, en Chillán o por videollamada. Qué incluye, cómo se coordina y el informe. (154) | Evaluación psicológica bariátrica y psicólogo para la obesidad en Chillán |
| `/estres-postraumatico-chillan` | Psicólogo para estrés postraumático (TEPT) en Chillán (53) | Atención para el TEPT: recuerdos que vuelven, evitación y alerta constante. Evaluación y terapia centrada en el trauma, presencial en Chillán u online. (151) | Psicólogo para el estrés postraumático (TEPT) en Chillán |
| `/alcoholismo-chillan` (`src/lib/alcoholism-pages.ts`) | Psicólogo para el alcoholismo en Chillán \| Dejar de beber (57) | Terapia para reducir o dejar el alcohol: señales de alerta, primeros pasos y cuándo sumar a un médico. Presencial en Chillán u online. 50 min a $35.000. (152) | Alcoholismo: cómo empezar a dejar de beber, con apoyo en Chillán |

Verificaciones hechas: el valor de $35.000 por 50 min es igual presencial u online (página de precio y online). La ficha de obesidad menciona el informe para el equipo quirúrgico. La de ludopatía, apuestas online y casinos. La de alcoholismo, la evaluación médica. **No se encontró un precio explícito en la ficha de pareja**, por eso su title no lo incluye. Si el valor es el mismo, se puede sumar a la meta.

Para las 24 páginas legacy, el patrón es: title «Psicólogo para {tema} en Chillán \| Online y presencial» (ajustar a ≤ 60) y H1 «Psicólogo para {tema} en Chillán», con gramática correcta («para el duelo», «para la culpa», «para adicciones»).

---

## Anexo C: listas de soporte

### C.1 Metas con meta-lenguaje o descargos (14)
`/agendar` («…no promete un cupo»), `/perfil` («…el mismo nombre de la portada»), `/emdr-autoadministrado` («No reemplaza la terapia profesional»), `/psicologo-ansiedad-chillan` («Texto general: no diagnostica»), `/psicologo-baja-autoestima-chillan` («No es un test ni un plazo»), `/psicologo-online-chillan` («…está en otra página»), `/estres-postraumatico-chillan` («Esta ficha es la atención local»), `/guias` («No reemplazan una atención profesional»), `/guias/regulacion-emocional` («sin prometer milagros»), `/preguntas` («No reemplazan una consulta»), `/preguntas/emdr-autoadministrado-y-terapia`, `/preguntas/senales-de-depresion` («El duelo se distingue en otra pregunta»), `/preguntas/que-es-un-trauma-psicologico` («Esta página no diagnostica»), `/preguntas/senales-de-baja-autoestima` («Una lista de señales no te pone un nombre»).

Los descargos clínicos son necesarios **en el cuerpo** (bloque de seguridad), no en el snippet.

### C.2 Páginas que no son guías ni preguntas, con < 320 palabras totales (31)
`/perfil` 132 · `/emdr-autoadministrado/ejercicio` 156 · `/agendar` 196 · `/ayuda-psicologica-urgente-chillan` 225 · `/psicologo-adicciones-chillan` 225 · `/psicologo-identidad-genero-chillan` 243 · `/hora-psicologo-chillan-hoy` 245 · `/psicologo-sentimiento-culpa-chillan` 245 · `/informe-psicologico-chillan` 246 · `/psicologo-particular-chillan` 247 · `/psicologo-fibromialgia-chillan` 248 · `/psicologo-soledad-aislamiento-chillan` 255 · `/terapia-control-ira-chillan` 255 · `/psicologo-autolesiones-chillan` 260 · `/psicologo-manejo-frustracion-chillan` 265 · `/mejor-psicologo-chillan-opiniones` 268 · `/psicologo-falta-deseo-sexual-chillan` 272 · `/tratamiento-tlp-chillan` 272 · `/psicologo-reembolso-isapre-chillan` 277 · `/psicologo-bipolaridad-chillan` 278 · `/psicologo-tdah-adulto-chillan` 279 · `/psicologo-isapre-chillan` 280 · `/psicologo-toma-decisiones-chillan` 283 · `/orientacion-padres-chillan` 285 · `/psicologo-crisis-vital-chillan` 288 · `/tratamiento-insomnio-chillan` 292 · `/tratamiento-ludopatia-chillan` 292 · `/psicologo-procrastinacion-estudios-chillan` 294 · `/certificado-salud-mental-chillan` 297 · `/psicologo-acoso-laboral-chillan` 301 · `/consulta-psicologica-precio-chillan` 319.

### C.3 Páginas con 0 o 1 enlace entrante (sin contar portada ni hubs)
0: `/psicologo-toma-decisiones-chillan`, `/mejor-psicologo-chillan-opiniones`, `/psicologo-identidad-genero-chillan`, `/psicologo-falta-deseo-sexual-chillan`, `/psicologo-fibromialgia-chillan`.
1: `/alcoholismo-chillan`, `/preguntas/senales-de-baja-autoestima`, `/terapia-control-ira-chillan`, `/psicologo-bipolaridad-chillan`, `/psicologo-tdah-adulto-chillan`, `/psicologo-autolesiones-chillan`, `/psicologo-acoso-laboral-chillan`, `/psicologo-estudiantes-chillan`, `/psicologo-soledad-aislamiento-chillan`, `/certificado-salud-mental-chillan`.

### C.4 Cómo reproducir
El crawl se hizo con un script Python externo al repo: 108 URLs del sitemap de producción con `User-Agent` genérico y parseo con `html.parser`. Para repetirlo con las herramientas del repo: `node scripts/seo-navigation-audit.mjs` (canónicos, H1 y profundidad) y `npm run seo:audit`. No se ejecutaron en esta auditoría: el crawl propio cubrió lo mismo sin depender de scripts del repo.
