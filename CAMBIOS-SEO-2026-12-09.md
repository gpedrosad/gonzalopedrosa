# Cambios SEO 2026-12-09 (segunda pasada, listos para revisión)

Rama local `seo-audit-1209`. **Sin commit, push, deploy ni build.** No se instalaron dependencias ni se leyeron `.env*`. El worktree no tiene `node_modules`, así que tampoco se corrió `tsc` ni `eslint`: hay que hacerlo en la ThinkPad (ver §4).

Base: `REPORTE-SEO-2026-12-09.md`. Se aplicaron QW1, QW2, QW4, QW5 (solo código), QW6, QW7 y QW9. No se tocó `src/app/ads/**`, `CLINICAL_STATS`, datos clínicos ni números de crisis. Ningún title ni H1 cambió.

---

## 1. Cambios aplicados

### QW1: JSON-LD base válido y sin rating sin fuente

| Archivo | Qué | Por qué |
|---|---|---|
| `src/lib/schemas.ts` | `personSchema`: `["Person","Psychologist"]` → `Person` + `hasOccupation` (Psicólogo clínico, Chillán), `worksFor` → `#servicio`, `url` → `/perfil`, `knowsAbout` suma TOC y EMDR, `knowsLanguage`. Se quitaron `telephone` y `address` de la persona (quedan en el negocio) | `Psychologist` no existe en schema.org (E1) |
| `src/lib/schemas.ts` | `localBusinessSchema`: `["LocalBusiness","ProfessionalService"]` → `MedicalBusiness`. **Se eliminó `aggregateRating`**. Se quitó el `@context` interno y las propiedades que no son de LocalBusiness (`provider` → `founder`, `serviceType`). `areaServed` usa `sameAs` para Wikidata. Se agregaron `currenciesAccepted` y `paymentAccepted` (copiados de `/consulta-psicologica-precio-chillan`) | E2, E3, E8. Ningún dato nuevo: horario, precio, RNPI y dirección ya estaban |
| `src/lib/schemas.ts` + `src/app/layout.tsx` | Nuevo nodo `websiteSchema` (`#website`) en el `@graph` del layout | E9 |
| `src/app/components/OrganicSeoScripts.tsx` | Comentario actualizado (ya no menciona AggregateRating) | Coherencia |
| `src/app/page.tsx` | Se quitó la fila «★ 4.8 · 124 reseñas» (el margen pasa al subtítulo) | Rating visible sin fuente (E3, §5.3) |
| `src/app/agendar/page.tsx`, `psicologo-online-chillan`, `cuando-ir-al-psicologo-chillan`, `terapia-online-vs-presencial-chillan` | Se quitó «★ 4,8 ·» de la franja de confianza. El resto de la franja queda igual | Misma cifra sin fuente. El informe nombraba solo portada y agendar; se aplicó también a las otras 3 para no mostrar la cifra en unas páginas sí y en otras no |
| `public/llms.txt` | Se quitó «Valoración publicada: 4.8 / 124 reseñas» | Idem |

`CLINICAL_STATS.ratingValue` y `reviewCount` siguen en `site-config.ts` (Ads los importa). Restaurar el rating es trivial si el dueño confirma la fuente (ver §2).

### QW2: metas con meta-lenguaje o descargos (12 de 14)

| URL | Archivo | Meta nueva (largo) |
|---|---|---|
| `/agendar` | `src/app/agendar/page.tsx` | Pide tu hora por WhatsApp: presencial en el centro de Chillán o por videollamada. Sesión de 50 min a $35.000 con boleta Isapre. Respondo en 24 h hábiles. (153) |
| `/perfil` | `src/app/perfil/page.tsx` | Psicólogo clínico en Chillán, inscrito en el Registro Nacional de Prestadores (N.° 504978). Más de 7 años en terapia cognitivo-conductual, presencial y online. (159) |
| `/psicologo-ansiedad-chillan` | `page.tsx` | Qué es la ansiedad, qué síntomas se notan en el cuerpo y la mente, y cómo se trata con TCC en Chillán u online. Sesiones de 50 min a $35.000, boleta Isapre. (156) |
| `/psicologo-baja-autoestima-chillan` | `page.tsx` | …logros que se sienten prestados. Cómo se trabaja en terapia. (164) |
| `/psicologo-online-chillan` | `page.tsx` | Sesiones por videollamada con un psicólogo clínico de Chillán, o en la consulta del centro si lo prefieres. 50 minutos a $35.000 con boleta Isapre. (147). También se limpió la `description` del `Service` |
| `/estres-postraumatico-chillan` | `page.tsx` | Atención para el TEPT en Chillán: recuerdos que vuelven, evitación y alerta constante. Evaluación y terapia enfocada en el trauma, con EMDR, TCC o ambas. (153). Sin «online»: la ficha no lo menciona |
| `/guias` | `src/lib/informational-content.ts` (`GUIDE_HUB`) | …apego, burnout y sueño: qué es cada tema, cómo se nota y cuándo conviene pedir ayuda. (146) |
| `/guias/regulacion-emocional` | idem | …elegir una acción que no te deje peor. Tres palancas y cómo practicarlas en el día a día. (148) |
| `/preguntas` | idem (`QUESTION_HUB`) | Respuestas breves sobre la sesión online, ansiedad, autoestima, estrés, duelo, TEPT y EMDR: qué es cada cosa, cómo se nota y cuándo consultar. (142) |
| `/preguntas/senales-de-depresion` | idem | …ánimo, interés y energía bajos durante semanas, qué no alcanza para llamarlo así y cuándo consultar. (152) |
| `/preguntas/que-es-un-trauma-psicologico` | idem | …la alarma no archivó. En qué se diferencia del TEPT, cómo se reconoce y cuándo conviene consultar. (148) |
| `/preguntas/senales-de-baja-autoestima` | idem | …descartar un logro. Cómo se reconoce, de dónde suele venir, qué hacer esta semana y cuándo consultar. (152) |

Criterio: cada promesa de la meta existe en el cuerpo (se revisaron los H2 de cada pieza) y solo usa datos ya publicados ($35.000, 50 min, boleta Isapre, centro de Chillán, 24 h hábiles, RNPI). No se cambió el campo `updated` (es una edición de snippet, no de contenido). Los descargos clínicos siguen en el cuerpo de cada página.

### QW4: texto de ruteo visible (4 landings, sin tocar title ni H1)

| Archivo | Qué |
|---|---|
| `src/app/terapia-online/page.tsx` | Lead reescrito con el texto de §5.2 (videollamada a todo Chile, TCC, 50 min, $35.000, boleta Isapre, no es chat ni urgencia). Franja superior sin «Página de Chile…». **Se eliminaron los 3 H2 de sinónimos** («¿Terapias online y terapia psicológica online son lo mismo?», etc.) y la FAQ de ruteo «¿Dónde está el detalle…?». Nuevas H2/FAQ con datos ya publicados: «¿Cómo empiezo la terapia online?», «¿Qué necesito para la videollamada?», «¿Cuánto dura y cuánto cuesta una sesión online?», Isapre reescrita sin meta-lenguaje. «Tres preguntas, tres páginas» → «Antes de tu primera sesión» (mismos 3 enlaces). «La sala en Chillán es otra ficha» → «Cuándo conviene la consulta presencial». `Service.description` limpia. El precio $35.000 coincide con `/ads/terapia-online` y `/ads/psicologo-online` |
| `src/app/psicologo-online-chillan/page.tsx` | Lead de §5.2. Viñeta «La evidencia de si sirve está en otra página» → «Puedes alternar videollamada y sesiones presenciales». FAQ «¿Dónde se compara…?» → «¿En qué se diferencia la videollamada de la sesión presencial?» (datos del propio cuerpo). Frases «está en…» reescritas como enlaces con ancla descriptiva. Se mantienen todos los enlaces a las preguntas del clúster online |
| `src/app/tratamiento-toc-chillan/page.tsx` | Se borró «Esta página es la de Chillán» y la frase «Si la búsqueda es ERP TOC…». El H2 «ERP para el TOC» pasa a «Cómo trabajo la ERP en terapia» (conserva las 3 tarjetas y el texto clínico sin cambios). Un solo enlace a la pregunta ERP en el bloque de definición |
| `src/app/terapia-emdr-chillan/page.tsx` | **Alcance reducido a propósito** (ver §2): se quitaron solo las frases autorreferenciales («Esta página es la de atención…», «Esta página sigue siendo…», «Si la frase que escribiste es…», «Esta página no promete…» → «No puedo prometerte…»). El recuadro «Trauma y TEPT» conserva los mismos 6 enlaces con anclas descriptivas. H1, lead y H2 «Especialista en estrés postraumático» se mantienen |

### QW5: medición de WhatsApp orgánico y mensaje prellenado (solo código, GTM sin tocar)

| Archivo | Qué |
|---|---|
| `src/app/components/OrganicReadFooter.tsx` | `useEffect` declarado antes del `return null`, con listener delegado en `document` (fase de captura): si el clic cae en `a[href^="https://wa.me/"]` sin `data-wa-tracked`, hace `dataLayer.push({ event: "whatsapp_click_organico", page_path, label })`. Se desactiva en `/ads`, `/sitelink`, `/interno` y `/links` y se limpia al navegar |
| `src/app/components/WhatsAppButton.tsx` | Atributo `data-wa-tracked` para no contar doble (ese botón ya dispara `whatsapp_lead`). Lo usan también las landings de Ads: es un atributo HTML sin efecto visual ni de comportamiento; `whatsapp_lead` no cambia |
| `src/lib/site-config.ts` | `WHATSAPP_NUMBER` y helper `waHref(tema?)` → `https://wa.me/56968257817?text=Hola, vi tu página sobre {tema} y quiero agendar una hora` (sin tema: «Hola, quiero agendar una hora») |
| 45 `page.tsx` orgánicas | `href="https://wa.me/56968257817"` → `href={waHref("…")}` + import. Temas: ansiedad, depresión, TOC, terapia EMDR, terapia de pareja, ludopatía, obesidad, reembolso Isapre, etc. |
| `src/app/hora-psicologo-chillan-hoy/page.tsx` | Los 2 enlaces sin texto usan el mismo prellenado que ya tenía la página («necesito una hora para hoy o lo antes posible») |

Decisiones de privacidad: en **temas sensibles** el mensaje es neutro (`waHref()`), porque el texto queda en el historial de WhatsApp del paciente: abuso sexual, autolesiones, identidad de género, falta de deseo sexual y trauma en la infancia. También neutro en `/agendar` y `/mejor-psicologo-chillan-opiniones`. **No se tocó** `/ayuda-psicologica-urgente-chillan` (página de crisis): su clic igual queda medido por el listener. Tampoco `psicologo-especialista-ansiedad-chillan` (código muerto, la URL redirige).

### QW6: footer orientado a conversión

`src/app/components/OrganicReadFooter.tsx`: nueva fila «Consulta» con Agendar hora · Precio · Reembolso Isapre · Perfil profesional (RNPI 504978, desde `HEALTH_PROVIDER_REGISTRY`) y la línea «Consulta en el centro de Chillán y online a todo Chile». Se mantienen Guías y Preguntas y se quitó «Elegir psicólogo online» (la guía sigue enlazada desde `/terapia-online` y el índice de guías).

### QW7: 301 `/psicologo-reembolso-isapre-chillan` → `/psicologo-isapre-chillan`

| Archivo | Qué |
|---|---|
| `next.config.ts` | Redirect `permanent: true` (308 en Next, equivalente a 301 para Google, igual que los otros 30) |
| `src/app/psicologo-reembolso-isapre-chillan/page.tsx` | **Eliminado** |
| `src/app/psicologo-isapre-chillan/page.tsx` | Se trajo la única FAQ que no existía en destino: «¿Necesito orden médica?» (visible y en FAQPage). La lista de Isapres y los pasos ya estaban en destino. **No** se trajo «usualmente 50-80%» del paso 4 (choca con «el porcentaje lo define tu plan»; destino ya tiene su propia FAQ con el rango) |
| `src/lib/organic-routes.ts`, `src/lib/organic-service-directory.ts` | Fuera la entrada vieja (el sitemap además excluye los orígenes de redirect) |
| `page.tsx` (portada), `psicologo-online-chillan`, `psicologo-ansiedad-chillan`, `consulta-psicologica-precio-chillan` (2), `psicologo-estudiantes-chillan`, `mejor-psicologo-chillan-opiniones`, `primera-consulta-psicologo-chillan`, `psicologo-particular-chillan` (2) | Enlaces internos a la URL nueva. Se comprobó que ninguna lista quedó con el destino duplicado |
| `src/lib/informational-content.ts` (`/preguntas/reembolso-isapre-terapia-online`) | Enlace del cuerpo, `related` y `sources` apuntan a `/psicologo-isapre-chillan`; las 2 fuentes quedaron en 1 |

`scripts/apply-seo-improvements.js` sigue listando el slug viejo: es un script legacy que ya lista otras URLs borradas; no se tocó.

### QW9: lastmod real en el sitemap

`src/app/sitemap.ts`: arma un mapa ruta → `updated` desde `INFORMATIONAL_PAGES` y `src/app/preguntas/_content/guides.ts`, y usa la fecha más reciente entre ese campo y `lastModified` de `organic-routes.ts`. Simulado sobre el código actual, adelantan su lastmod 6 URLs:

| URL | Antes | Ahora |
|---|---|---|
| `/preguntas/emdr-autoadministrado-y-terapia` | 2026-10-17 | 2026-12-06 |
| `/preguntas/que-hace-un-especialista-en-estres-postraumatico` | 2026-10-30 | 2026-11-26 |
| `/preguntas/como-funciona-la-terapia-psicologica-online` | 2026-10-30 | 2026-11-23 |
| `/preguntas/pareja-con-adiccion-al-juego` | 2026-11-04 | 2026-11-23 |
| `/preguntas/cada-cuanto-ir-al-psicologo` | 2026-10-30 | 2026-11-21 |
| `/preguntas/sintomas-fisicos-de-la-ansiedad` | 2026-10-30 | 2026-11-07 |

Las otras 3 del informe (`la-ludopatia-es-una-enfermedad`, `como-poner-un-limite`, `cuanto-dura-una-terapia-psicologica`) no tienen `updated`, y según `SEO-CHANGELOG.md` y `docs/seo-lote-*.md` solo recibieron enlaces `related`. Eso no es una actualización significativa, así que no se les inventó fecha.

---

## 2. Pendiente: necesita confirmación humana

### Datos que solo puede confirmar el dueño
1. **Rating 4,8 / 124 reseñas y «281 experiencias»**: ¿de dónde salen? Si hay una ficha real (Google Business Profile, Doctoralia…), pasar la URL: se agrega `sameAs` al `MedicalBusiness` y se vuelve a mostrar la cifra **con enlace a la fuente**. `Perfil.tsx` sigue mostrando rating y 281 experiencias (QW8, no incluida en esta pasada).
2. **Horario** del `openingHoursSpecification` (L-V 09:00-19:00): ya estaba publicado; confirmar que sigue vigente.
3. **Testimonios con iniciales** (portada y opiniones): verificar o quitar (no se tocaron).
4. **Página de crisis `/ayuda-psicologica-urgente-chillan`**: decidir si su WhatsApp lleva mensaje prellenado (p. ej. el de «hora para hoy»).
5. **Temas sensibles** (§1 QW5): confirmar que se prefiere el mensaje neutro.

### Metas que quedaron sin cambiar (2 de 14)
| URL | Meta actual | Propuesta | Por qué no se aplicó |
|---|---|---|---|
| `/emdr-autoadministrado` | «…Guía para emociones leves. No reemplaza la terapia profesional.» | «Ejercicio gratuito de estimulación bilateral visual para emociones cotidianas y estrés leve: cómo usarlo, cuándo parar y cuándo conviene una terapia EMDR.» (≈150) | Es un descargo de seguridad sobre una herramienta clínica autoadministrada. Lo decide el profesional |
| `/preguntas/emdr-autoadministrado-y-terapia` | «…Mira para qué malestar leve puede servir y cuándo tienes que parar. Léelo antes.» | Sin cambio sugerido hasta medir | Medición de contenido abierta (2026-12-20 y 2027-01-03). Además, su meta no tiene un descargo meta-lingüístico fuerte |

### EMDR: reescritura completa después del 2026-12-24
`/terapia-emdr-chillan` compite por «especialista en tept» con `/preguntas/que-hace-un-especialista-en-estres-postraumatico`, cuyo refuerzo del 11-26 se mide el **2026-12-10 y el 2026-12-24**. Cambiar ahora el H1 y quitar el H2 de TEPT contaminaría esa medición. Después del 12-24, aplicar §5.2: H1 «Terapia EMDR en Chillán y online», lead nuevo y eliminar el H2 «Especialista en estrés postraumático» (o dejar 2 líneas con enlace a `/estres-postraumatico-chillan`).

### Propuesta de titles y H1 (estado actualizado en la tercera pasada)
Del anexo A del informe, con el estado de cada página. Antes de aplicar, revisar congelamientos en `SEO-CHANGELOG.md` / `docs/seo/ctr-tracking.md`. **Las filas marcadas ✅ se aplicaron en la §5** (con los ajustes que ahí se explican).

| URL | Title actual → propuesto | H1 actual → propuesto | Estado / cuándo |
|---|---|---|---|
| `/` | «Gonzalo Pedrosa \| Psicólogo clínico en Chillán, Chile» → «Psicólogo en Chillán y online \| Gonzalo Pedrosa» | sin cambio | **Prueba**: medir clics de marca a 28 d y revertir si caen. Decisión del dueño |
| `/agendar` | «Agendar con un psicólogo en Chillán: qué se coordina» → «Agendar hora con psicólogo en Chillán u online» | «Agenda tu sesión» → «Agenda tu hora» | ✅ §5 |
| `/perfil` | «Gonzalo Pedrosa \| Perfil de psicólogo clínico en Chillán» → «Gonzalo Pedrosa, psicólogo clínico \| Perfil» | «Perfil de Gonzalo Pedrosa» → «Gonzalo Pedrosa, psicólogo clínico» | Junto con QW8 |
| `/psicologo-ansiedad-chillan` | «Ansiedad en Chillán: qué es, síntomas y tratamiento» → «Psicólogo para la ansiedad en Chillán \| TCC y online» | → «Psicólogo para la ansiedad en Chillán» | ✅ §5 (meta del anexo A incluida) |
| `/psicologo-depresion-chillan` | «Depresión en Chillán: qué es, síntomas y tratamiento» → «Psicólogo para la depresión en Chillán \| TCC y online» | → «Psicólogo para la depresión en Chillán» | ✅ §5 |
| `/tratamiento-toc-chillan` | «Terapia ERP para el TOC: qué es y cómo se practica» → «Psicólogo para el TOC en Chillán \| Terapia ERP» | «Terapia ERP para el TOC» → «Tratamiento del TOC con terapia ERP en Chillán y online» | Esperar la medición de `/preguntas/que-es-la-erp-para-el-toc` (2026-12-12 y 12-26) |
| `/terapia-emdr-chillan` | «Terapia EMDR en Chillán: especialista en TEPT, qué es» → «Terapia EMDR en Chillán y online \| Trauma y TEPT» | «Qué mirar si buscas un especialista en TEPT» → «Terapia EMDR en Chillán y online» | Después del 2026-12-24 |
| `/psicologo-online-chillan` | «Psicólogo online en Chillán: consulta y videollamada» → «Psicólogo online en Chillán \| Videollamada o sala» | sin cambio | ✅ §5 |
| `/terapia-online` | «Terapia online en Chile: psicólogo online» → «Terapia online en Chile con psicólogo clínico» | «Terapia online y psicoterapia online en Chile» → «Terapia online en Chile» | Lote CTR 11-17 ya medido. Conviene esperar 14 d tras desplegar el nuevo cuerpo (QW4) para separar efectos |
| `/terapia-de-pareja-chillan` | «…qué es y cómo funciona» → «Terapia de pareja en Chillán y online \| Psicólogo» | → «Terapia de pareja en Chillán y online» | ✅ §5 |
| `/consulta-psicologica-precio-chillan` | → «Precio consulta psicológica en Chillán: $35.000» | «Consulta psicológica precio en Chillán» → «Precio de la consulta psicológica en Chillán» | ✅ §5 |
| `/psicologo-isapre-chillan` | → «Psicólogo con reembolso Isapre en Chillán y online» | «Psicólogo Isapre en Chillán» → «Psicólogo con reembolso Isapre en Chillán» | ✅ §5 (meta sin precio: ver §5) |
| `/tratamiento-ludopatia-chillan` | → «Tratamiento de la ludopatía online \| Psicólogo» | → «Tratamiento de la ludopatía, online y en Chillán» | ✅ §5 |
| `/psicologo-obesidad-chillan` | → «Evaluación psicológica bariátrica \| Chillán y online» | → «Evaluación psicológica bariátrica y psicólogo para la obesidad en Chillán» | ✅ §5 con otro texto (conserva «especialista en obesidad», sin «online»: ver §5) |
| `/estres-postraumatico-chillan` | → «Psicólogo para estrés postraumático (TEPT) en Chillán» | → «Psicólogo para el estrés postraumático (TEPT) en Chillán» | Después del 2026-12-24 (mismo clúster TEPT) |

### Fuera de alcance en esta pasada
*(Actualizado: casi todo esto se resolvió en la §5; lo que sigue abierto está en la tabla de pendientes de la §5.)*

QW1 B-D (`Service` con `@id`/`name`/`provider` al negocio, `Article` unificado con `published`, BreadcrumbList de 1 elemento en la portada), QW3, QW8 (`/perfil`, incluido quitar `force-dynamic`), QW10, el header `Link: canonical` en 404 y el código muerto (`baseFAQs`, `getFAQSchema`, `psicologo-especialista-ansiedad-chillan/page.tsx`).

### Al desplegar
- Subir `lastModified` en `src/lib/organic-routes.ts` a la fecha del deploy para las páginas con cambio de cuerpo: `/terapia-online`, `/psicologo-online-chillan`, `/tratamiento-toc-chillan`, `/terapia-emdr-chillan`, `/psicologo-isapre-chillan`. No se puso una fecha ahora porque el deploy no tiene fecha.
- Registrar la entrada en `SEO-CHANGELOG.md`, con fechas de medición a 14 y 28 días.
- **GTM (manual):** crear un trigger de evento personalizado `whatsapp_click_organico` y un tag de evento GA4 con `page_path` y `label` como parámetros. No reutilizar `whatsapp_lead`: es la conversión de Ads.

---

## 3. Riesgos conocidos

- `/terapia-online` pierde los H2 de sinónimos («terapias online», «terapia psicológica online», «terapia con psicólogo online»). Puede moverse la posición de esas variantes. Se mantienen en el H1 y el cuerpo «terapia psicológica», «psicoterapia» y «terapia online».
- El 301 de reembolso puede perder las impresiones propias de «reembolso isapre psicólogo chillán» durante la reindexación. Revisar en GSC (§4).
- Quitar el rating visible puede bajar la conversión si la cifra era real. Se restaura en minutos si el dueño da la fuente.

---

## 4. Cómo verificar (ThinkPad)

```bash
git switch seo-audit-1209
npm ci
npx tsc --noEmit          # tipos: imports de waHref, sitemap, schemas
npm run lint
npm run build             # SSG de todas las rutas; falla si hay JSX roto
npm run seo:audit
node scripts/seo-navigation-audit.mjs
npm run start             # y revisar en http://localhost:3000:
```

Checklist manual (con `npm run start`):
1. `curl -sI localhost:3000/psicologo-reembolso-isapre-chillan` → `308` con `location: /psicologo-isapre-chillan`.
2. `curl -s localhost:3000/sitemap.xml | grep -c "<url>"`: debe dar **una URL menos** que hoy (107). La URL de reembolso no aparece, y las 6 de §1 QW9 muestran el lastmod nuevo.
3. `view-source:` de la portada: el `<script id="ld-professional">` trae `WebSite`, `Person` con `hasOccupation` y `MedicalBusiness` sin `aggregateRating`. Pegar el HTML en el **Rich Results Test** y en `validator.schema.org`: cero errores. Repetir con `/psicologo-isapre-chillan` (FAQPage con 4 preguntas).
4. Portada, `/agendar`, `/psicologo-online-chillan`, `/cuando-ir-al-psicologo-chillan`, `/terapia-online-vs-presencial-chillan`: sin «★ 4,8».
5. En `/psicologo-ansiedad-chillan`, abrir la consola y ejecutar `window.dataLayer = []`, clic en el botón de WhatsApp y luego `dataLayer` → `{event: "whatsapp_click_organico", page_path: "/psicologo-ansiedad-chillan", …}`. El enlace abre WhatsApp con «Hola, vi tu página sobre ansiedad…». En una landing `/ads/*` con `WhatsAppButton`: solo `whatsapp_lead`, **sin** el evento orgánico.
6. Footer: fila «Consulta» visible en páginas orgánicas y ausente en `/ads`, `/sitelink`, `/links` e `/interno`.
7. Leer `/terapia-online`, `/psicologo-online-chillan`, `/tratamiento-toc-chillan` y `/terapia-emdr-chillan`. Buscar «esta página», «está en», «otra página»: no debería quedar ninguna frase de ruteo.

En Search Console, después del deploy:
- **Sitemaps:** reenviar `sitemap.xml`.
- **Inspección de URL:** pedir indexación de `/psicologo-isapre-chillan`, `/terapia-online` y `/psicologo-online-chillan`. Inspeccionar `/psicologo-reembolso-isapre-chillan` y confirmar «Página con redirección».
- **Mejoras → Datos estructurados / Fragmentos de reseñas:** que no aparezcan errores nuevos. Desaparecerán los elementos de reseña del negocio, y es lo esperado.
- **Rendimiento, a 14 y 28 días:** filtrar por las páginas de QW2 y QW4 (CTR y posición) y la consulta «isapre» (que `/psicologo-isapre-chillan` absorba las impresiones de la URL vieja).
- **GA4** (tras crear el tag en GTM): evento `whatsapp_click_organico` por `page_path`.

---

## 5. Tercera pasada (2026-12-09 noche)

Mismas reglas: **sin commit, push, deploy, `npm install` ni build**. No se leyeron `.env*` ni `data/`. No se tocó `src/app/ads/**`, `CLINICAL_STATS`, datos clínicos ni números de crisis. No cambió el title de la portada. No se agregó ningún dato nuevo: todo sale del repo (cuerpo de cada página, `site-config.ts` o `git log`). La pasada no deshizo nada de las §1-§4.

### 5.1 Congelamientos revisados antes de tocar titles

Se buscó cada URL en `SEO-CHANGELOG.md` y `docs/seo/ctr-tracking.md`:

| URL | Ventana propia | Mediciones del mismo clúster | Decisión |
|---|---|---|---|
| `/agendar`, `/psicologo-depresion-chillan`, `/consulta-psicologica-precio-chillan`, `/psicologo-isapre-chillan`, `/psicologo-obesidad-chillan` | Ninguna | Ninguna | Aplicado |
| `/terapia-de-pareja-chillan` | Lote CTR 2026-11-10 (solo meta): 14 d el 11-24 y 28 d el 12-08. **Cerrada** | Ninguna | Aplicado |
| `/psicologo-ansiedad-chillan` | Ninguna | `/preguntas/ataque-de-ansiedad-o-ataque-de-panico` (12-12 / 12-26) y `/preguntas/que-es-la-ansiedad-generalizada` (12-14 / 12-28) | Aplicado. Las preguntas apuntan a consultas informativas («qué es», «síntomas»); el title nuevo deja de pelearlas y se va a «psicólogo para la ansiedad». Al leer esas mediciones, tener en cuenta este cambio |
| `/psicologo-online-chillan` | Ninguna | `/preguntas/como-es-una-sesion-de-psicologia-online` (12-16 / 12-30) | Aplicado. El title nuevo no apunta a «cómo es una sesión» |
| `/tratamiento-ludopatia-chillan` | Ninguna | `/guias/familiar-con-ludopatia` (12-18 / 01-01) | Aplicado. La guía apunta a «cómo ayudar a un ludópata»; la ficha, a tratamiento |

La regla de los lotes automáticos «en Chillán, solo snippet / no tocar páginas locales» (`ctr-tracking.md`, `self-learn/seo/RULES.md`) se saltó **por instrucción explícita** de esta tarea; el informe (§6, S5) recomienda revisarla. `RULES.md` sí se respetó: query al inicio del title, `/psicologo-online-chillan` anclado en Chillán, meta en 140-165.

**No tocados (por instrucción):** `/tratamiento-toc-chillan`, `/terapia-emdr-chillan`, `/estres-postraumatico-chillan`, `/terapia-online` y el title de la portada. Esas páginas sí reciben el cambio de schema `Service` de la §5.3 (es el mismo helper para todo el sitio, es invisible en el SERP y no cambia title, meta, H1 ni cuerpo).

### 5.2 QW3 + QW10: titles, metas y H1 (9 páginas)

Title, `openGraph.title` y `twitter.title` quedan iguales en cada página (antes había 3 páginas con OG/Twitter distintos). Donde la meta era un string repetido, se pasó a `const description` y OG/Twitter la reutilizan.

| URL | Title antes → después (largo) | Meta antes → después (largo) | H1 antes → después |
|---|---|---|---|
| `/agendar` | «Agendar con un psicólogo en Chillán: qué se coordina» → **«Agendar hora con psicólogo en Chillán u online»** (46) | Sin cambio: la de QW2 (153) | «Agenda tu sesión» → **«Agenda tu hora»** |
| `/psicologo-ansiedad-chillan` | «Ansiedad en Chillán: qué es, síntomas y tratamiento» → **«Psicólogo para la ansiedad en Chillán \| TCC y online»** (52) | La de QW2 (156, pasaba de 155) → **«Terapia cognitivo-conductual para ansiedad, pánico y preocupación constante. Presencial en Chillán u online, 50 min a $35.000 con boleta Isapre.»** (144) | «Ansiedad en Chillán: qué es, síntomas y cómo se trata» → **«Psicólogo para la ansiedad en Chillán»** |
| `/psicologo-depresion-chillan` | «Depresión en Chillán: qué es, síntomas y tratamiento» → **«Psicólogo para la depresión en Chillán \| TCC y online»** (53) | «Qué es la depresión… Información general. Si hay ideas de hacerte daño, hay teléfonos en la página.» (155) → **«Terapia cognitivo-conductual para la depresión: ánimo bajo, falta de energía o de interés. Presencial en Chillán u online. 50 min a $35.000, boleta Isapre.»** (155) | «Depresión en Chillán: qué es, síntomas y tratamiento» → **«Psicólogo para la depresión en Chillán»** |
| `/terapia-de-pareja-chillan` | «Terapia de pareja en Chillán: qué es y cómo funciona» → **«Terapia de pareja en Chillán y online \| Psicólogo»** (49). También el `name` del `WebPage` | «Terapia de pareja en Chillán: espacio para los dos, sin tomar bandos…» (151) → **«Terapia de pareja para discusiones que se repiten, distancia, celos o una crisis de confianza. Sin tomar bandos. Presencial en Chillán o por videollamada.»** (154) | «Terapia de pareja en Chillán: qué es y cómo funciona» → **«Terapia de pareja en Chillán y online»** |
| `/psicologo-online-chillan` | «Psicólogo online en Chillán: consulta y videollamada» → **«Psicólogo online en Chillán \| Videollamada o sala»** (49) | Sin cambio: la de QW2 (147) | Sin cambio («Psicólogo online en Chillán») |
| `/consulta-psicologica-precio-chillan` | «Precio de la consulta psicológica en Chillán \| $35.000» (OG «Consulta psicológica precio Chillán \| Gonzalo Pedrosa», Twitter «Consulta psicológica precio Chillán») → **«Precio consulta psicológica en Chillán: $35.000»** (47) en los 3 | «Consulta psicológica en Chillán: $35.000 por 50 min… Agenda sin compromiso.» (131, bajo el mínimo) → **«La sesión cuesta $35.000 (50 min), igual presencial u online, incluida la primera. Boleta para reembolso Isapre, formas de pago y política de cancelación.»** (154). Twitter usaba otro texto; ahora usa la misma meta | «Consulta psicológica precio en Chillán» → **«Precio de la consulta psicológica en Chillán»** |
| `/psicologo-isapre-chillan` | «Psicólogo con Isapre en Chillán \| Reembolso y boleta» → **«Psicólogo con reembolso Isapre en Chillán y online»** (50) | «Psicólogo en Chillán con boleta para reembolso Isapre… Ansiedad, depresión, estrés.» (154) → **«Emito boleta electrónica después de cada sesión para que pidas reembolso en tu Isapre: cómo funciona, qué revisar en tu plan y si la terapia online aplica.»** (155) | «Psicólogo Isapre en Chillán» → **«Psicólogo con reembolso Isapre en Chillán»** |
| `/tratamiento-ludopatia-chillan` | «Tratamiento Ludopatía en Chillán \| Psicólogo Gonzalo Pedrosa» → **«Tratamiento de la ludopatía online \| Psicólogo»** (46) | «Tratamiento para ludopatía y adicción al juego en Chillán. Terapia especializada…» (122, bajo el mínimo) → **«Psicólogo para la adicción al juego y a las apuestas online, por videollamada a todo Chile o presencial en Chillán. Terapia cognitivo-conductual, 50 min.»** (153) | «Tratamiento Ludopatía en Chillán» → **«Tratamiento de la ludopatía, online y en Chillán»** |
| `/psicologo-obesidad-chillan` | «Psicólogo especialista en obesidad \| Chillán» (Twitter «Psicólogo Obesidad Chillán») → **«Psicólogo especialista en obesidad y evaluación bariátrica»** (58) en los 3 | «…La evaluación para manga o bypass, con el informe, está en esta misma página.» (158, meta-lenguaje) → **«Evaluación psicológica para manga gástrica o bypass, con informe para el equipo quirúrgico, y apoyo en obesidad y alimentación emocional. En Chillán.»** (149) | «Psicólogo especialista en obesidad en Chillán» → **«Psicólogo especialista en obesidad y evaluación bariátrica en Chillán»** |

**Desvíos del anexo A (y por qué):**
- **Obesidad: title y H1 distintos del anexo, y sin «online».** (1) `docs/seo-lote-2026-10-22.md` y `-10-24b.md` registran que la ficha **ya rankea y tiene clics** por «psicóloga especialista en obesidad»; el title del anexo («Evaluación psicológica bariátrica \| Chillán y online») borraba esa frase. El nuevo conserva «Psicólogo especialista en obesidad» al inicio y suma «evaluación bariátrica». (2) La ficha orgánica **no menciona atención online** en ningún lado, y lo que dice de la evaluación («una o dos sesiones, informe dentro de la semana siguiente») no coincide con la landing de Ads (`/ads/evaluacion-bariatrica`: 1 sesión online + informe el mismo día, $50.000, campaña **PAUSED «hasta confirmación»**). Poner «online» en el snippet prometería algo que la página no dice. Pendiente de Gonzalo (§5.6).
- **Isapre: meta sin «$35.000 por 50 min».** El cuerpo de `/psicologo-isapre-chillan` no publica el valor ni la duración. La meta nueva solo promete lo que está en la página (boleta electrónica después de cada sesión, pasos, «Consulta tu plan», FAQ de terapia online).
- **Precio:** se aplicó el title del anexo aunque el actual ya era bueno; la diferencia es que la consulta exacta («precio consulta psicológica») queda al inicio.
- **Ludopatía:** la meta dice «por videollamada… o presencial en Chillán» y el cuerpo no tenía una línea de modalidad; ahora el H1 nuevo («online y en Chillán») lo dice en la página. La atención online a todo Chile con el mismo valor ya está publicada en el sitio (`/terapia-online`, `/consulta-psicologica-precio-chillan`). Si se enriquece la ficha (S4), sumar un párrafo de modalidad.

**Verificación (script sobre los archivos):** 9/9 titles ≤ 60 (46-58). 9/9 metas en 140-155 (144-155). Sin titles ni H1 duplicados en 103 titles y 98 H1 del sitio (páginas, `informational-content.ts` y `guides.ts`; sin `/ads`, `/sitelink`, `/interno`). Las 7 metas nuevas aparecen en un solo archivo. Cada promesa de cada meta se buscó en el cuerpo de su página (precio, Isapre, «primera», cancelación, pago, celos, confianza, bandos, energía, interés, pánico…). Las metas de depresión y ansiedad ya no mencionan teléfonos ni descargos; **los avisos de seguridad y números de crisis del cuerpo no se tocaron**.

**No se tocó:** el ancla «Ansiedad en Chillán: qué es y cómo se trabaja» en `src/app/preguntas/_content/guides.ts:552` (enlace desde una pregunta hacia la ficha). Sigue siendo correcta; cambiarla edita una página informativa.

### 5.3 QW1 B-D: JSON-LD

| Archivo | Antes → después |
|---|---|
| `src/lib/schemas.ts` (`getServiceSchema`) | `provider` → `/#persona` y sin `name`/`@id` → **`provider: { "@id": "/#servicio" }`** (el `MedicalBusiness` del layout), **`name`** (por defecto = `serviceType`), y con `path`: **`url`** y **`@id: <url>#service`** (`#service` y no `#servicio`, para que en la portada no colisione con el `@id` del negocio). `offers.url` → `/agendar`. Nuevo `online?: boolean`: `areaServed` = `[City Chillán, Country Chile]`; sin `online` queda solo la ciudad, como antes. `areaServed: "Chile"` ahora genera `Country` (antes salía `{"@type":"City","name":"Chile"}`: lo usaba `/emdr-autoadministrado`). `url` absoluta se mantiene por compatibilidad |
| `src/app/components/OrganicSeoScripts.tsx` | Props nuevas `path`, `online` y `serviceName`, pasadas al helper |
| 41 `page.tsx` con `OrganicSeoScripts` | `path="/<slug>"` (igual al `alternates.canonical`, verificado por script en las 41). `online` solo en las 13 cuyo texto ofrece atención online o por videollamada: ayuda urgente, hora hoy, adicciones, adulto, cognitivo-conductual, crisis de pánico, duelo, estrés laboral, fobia social, Isapre, particular, ludopatía y TOC. **Sin** `online`: las que no lo dicen (p. ej. obesidad, TEPT, bipolaridad), y baja autoestima y estudiantes, que solo enlazan a la página online, e informe psicológico («algunas evaluaciones sí, otras requieren presencialidad») |
| 14 `page.tsx` con `getServiceSchema` directo + `AlcoholismLandingPage.tsx` | `path` + `online: true` (todas dicen «presencial y online» o «videollamada» en su descripción). En `psicologo-online-chillan` y `terapia-de-pareja-chillan` el `url: \`${SITE_URL}/…\`` pasó a `path`; `SITE_URL` sigue usado en ambas, sin imports huérfanos |
| `src/lib/schemas.ts` (`getArticleSchema`) | **Función única** para las 3 plantillas. Agrega `@id: <url>#article`, `isPartOf: /#website`, `author` = Person `/#persona` (con `name` y `url` `/perfil`) y `publisher` = MedicalBusiness `/#servicio` (con `name` y `url`). **`datePublished` fijo** = primera publicación (`CONTENT_PUBLISHED`); `dateModified` = `updated`, y nunca queda antes de `datePublished`. Si una ruta no está en el mapa, usa `updated` para ambas (comportamiento anterior) |
| `src/lib/content-published.ts` (**nuevo**) | Mapa ruta → fecha de primera publicación de las **48** guías y preguntas, sacada de `git log`: `--follow --diff-filter=A` para `src/app/guias/<slug>/page.tsx` y `--reverse -S 'slug: "…"'` / `-S 'path: "…"'` para `informational-content.ts` y `guides.ts`. Se comprobó que antes de esos commits no había páginas en `src/app/guias` ni `src/app/preguntas` (el primer commit de contenido es del 2026-10-16). Ej.: `/preguntas/emdr-autoadministrado-y-terapia` pasa de `datePublished = dateModified = 2026-12-06` a `2026-10-17` / `2026-12-06` |
| `src/app/guias/guia-article.tsx` | Se borró su `articleSchema` local (publisher `Organization` con logo `og.png`, `datePublished = updatedIso`, `image` como array). Usa `getArticleSchema` |
| `src/app/preguntas/_components/QuestionGuide.tsx` | Usa `getArticleSchema` sin `datePublished`. Ahora emite `Article` **siempre**: antes lo omitía en las preguntas sin `updated` (`cuanto-dura-una-terapia-psicologica`, `ansiedad-o-estres`, `la-ludopatia-es-una-enfermedad`, `que-es-la-terapia-cognitivo-conductual`…) |
| `src/app/components/InformationalArticle.tsx` | Ya usaba `getArticleSchema`; se quitó `datePublished: updated` |
| `src/lib/schemas.ts` (`getWebPageSchema`) | `isPartOf` → `/#servicio` (el negocio) → **`/#website`** (el nodo `WebSite` de QW1) |
| `src/app/page.tsx` | **Fuera el `BreadcrumbList` de un elemento** («Inicio») y el import `getBreadcrumbSchema` que quedaba sin uso. El title de la portada no cambió |

Se ejecutó `schemas.ts` real (tipos quitados con `stripTypeScriptTypes`, alias reescritos, en el scratchpad) y la salida es la esperada: `Service` de ansiedad con `@id`, `provider` → `/#servicio` y Chillán + Chile; obesidad solo Chillán; `/emdr-autoadministrado` con `Country`; `Article` de `emdr-autoadministrado-y-terapia` con 2026-10-17 / 2026-12-06; pregunta sin `updated` con ambas fechas en 2026-10-16; ruta fuera del mapa con la fecha `updated`.

### 5.4 QW8 (solo técnico y texto sin cifras)

| Archivo | Antes → después |
|---|---|
| `src/app/perfil/page.tsx` | **Fuera `export const dynamic = "force-dynamic"`.** Se agregó en `394e1a4` (2025-10-07, «cambios para meta») porque `generateMetadata` leía el user-agent con `headers()` para mostrar otros metadatos a los bots de Meta. Ese código ya no existe: hoy `generateMetadata` devuelve datos estáticos y `Perfil.tsx` es un componente cliente con datos fijos (`Date.now()`/`Math.random()` solo en handlers y efectos del navegador, `Feed` con `ssr: false`, el envío a `/api/meta/track` es un `fetch` del cliente). Nada usa cookies, headers ni `searchParams`, así que la página pasa a SSG. Los únicos `force-dynamic` restantes son `/interno` y `/interno/gsc` |
| `src/app/perfil/page.tsx` (`Service.description`) | «…principalmente en formato online.» → «…presencial en Chillán y online.» |
| `src/app/components/Perfil.tsx` | Texto «Sobre mí»: «Acompañamiento para organizar ideas y tomar decisiones con claridad. Espacio cercano, privado y en formato online.» → «Acompañamiento para organizar ideas y tomar decisiones con claridad, en un espacio cercano y privado. Atiendo presencial en Chillán y online.» Nombre del servicio visible «Sesión online» → «Sesión presencial u online» (el tracking usa `service.id`, que no cambió) |
| `src/app/components/SobreMi.tsx` | **Frase cortada:** el prefijo terminaba en «…tengo más de 7 años de experiencia con» y seguía «Acompañamiento para…» («experiencia con Acompañamiento»). → «Hola, mi nombre es Gonzalo Pedrosa y tengo más de 7 años de experiencia en terapia cognitivo-conductual.» (la cifra sale de `CLINICAL_STATS.yearsExperience`, igual que antes; «terapia cognitivo-conductual» ya estaba en el schema `Person` y en la meta de `/perfil`) |

**No se tocó (pendiente de Gonzalo):** rating 4,8 y «281 experiencias» (`CLINICAL_STATS`), el badge «Valorados por quienes reservaron», las «Áreas de enfoque» (`topics`: «Hábitos y organización», «Límites»), el title, la meta (159, pasa de 155) y el H1 de `/perfil`. `selected_slots` (bloques de 45 min) está definido pero **no se renderiza**: no se ve en la página.

### 5.5 Header `Link: canonical` y código muerto

| Archivo | Antes → después |
|---|---|
| `src/middleware.ts` | Se borró el bloque que agregaba `Link: <…>; rel="canonical"` a todo documento (y el set `redirectedPaths` que solo servía para eso). El middleware no conoce el status final de la respuesta, así que no puede limitarlo a 200; y la lista de rutas a mano de `organic-routes.ts` no cubre todo lo que descubre el sitemap. Cada página indexable ya trae su canonical en el HTML (108/108 según el informe). Se quitó el import `toCanonicalUrl`. Queda el `Link` del redirect apex → www (es un 301, inocuo). La CSP no cambió |
| `src/lib/schemas.ts` | **Borrados `baseFAQs` y `getFAQSchema`.** `grep` en todo el repo (src, scripts, `next.config.ts`, docs): solo aparecían en su propia definición y en los informes. Contenían «algunos sábados», «50-80 %», «misma efectividad que presencial» y «especialización en TCC» |
| `src/app/psicologo-especialista-ansiedad-chillan/page.tsx` | **Eliminado** (sin stage, igual que el de reembolso). La URL sigue con 301 a `/psicologo-ansiedad-chillan` en `next.config.ts`. No lo importa nadie; `discover-organic-routes.mjs` ya lo excluía por ser origen de redirect. `scripts/apply-seo-improvements.js` (legacy) lo lista, pero hace `existsSync` y lo salta |

### 5.6 Pendientes (tabla consolidada)

| Pendiente | Quién / cuándo | Detalle |
|---|---|---|
| Rating 4,8 / 124 y «281 experiencias» | Gonzalo | Fuente real (GBP u otra) → `sameAs` en `MedicalBusiness` y volver a mostrarlo con enlace. Sin fuente: quitarlo también de `/perfil` |
| Title de la portada | Gonzalo (prueba) | Sin cambio. Si se prueba, medir clics de marca a 28 d |
| `/perfil`: title, meta (159) y H1 del anexo A, áreas de enfoque reales, badge «Valorados…» | Gonzalo | Fuera del alcance de esta pasada (QW8 sin cifras) |
| Bariátrica online en `/psicologo-obesidad-chillan` | Gonzalo | Confirmar si la evaluación se hace online y en qué condiciones (la ficha dice 1-2 sesiones e informe en la semana; Ads, 1 sesión e informe el mismo día por $50.000). Si se confirma: sumarlo al cuerpo y luego al title/meta |
| Precio en `/psicologo-isapre-chillan` | Opcional | Si se agrega «$35.000 por 50 min» al cuerpo, se puede volver a la meta del anexo A |
| `/tratamiento-toc-chillan` (title/H1) | Después del **2026-12-26** | Medición de `/preguntas/que-es-la-erp-para-el-toc` (12-12 y 12-26) |
| `/terapia-emdr-chillan` y `/estres-postraumatico-chillan` (title/H1, §5.2 del informe) | Después del **2026-12-24** | Medición de `/preguntas/que-hace-un-especialista-en-estres-postraumatico` |
| `/terapia-online` (title/H1) | 14 d después de desplegar QW4 | Para separar el efecto del cuerpo nuevo |
| 24 páginas de plantilla legacy (title/H1 agramatical) | Próxima pasada | Patrón del anexo A, revisando congelamientos |
| `Service` de `/emdr-autoadministrado` con `offers` $35.000 | Revisar | Es un ejercicio gratuito; el helper siempre agrega la oferta de sesión. Pre-existente, no se tocó |
| Métricas de los clústeres ansiedad, online y ludopatía | Al medir (12-12 → 01-01) | Recordar que las fichas transaccionales cambiaron de title en este deploy |
| GTM `whatsapp_click_organico`, horario, testimonios, crisis WhatsApp, temas sensibles, metas de `/emdr-autoadministrado` | Gonzalo | Sin cambios respecto de la §2 |

### 5.7 Validación sin build

- **Sintaxis:** los 76 `.ts`/`.tsx` modificados o nuevos + `next.config.ts` parsean sin errores con el swc que trae Node 26 (`node --expose-internals`, `internal/deps/amaro`, `tsx: true` en los `.tsx`, solo parseo). Antes se comprobó que detecta un JSX roto. Script: `/private/tmp/claude-501/s/682896660077/scratchpad/check-tsx.js` (scratchpad, no queda en el repo).
- **Ejecución:** `schemas.ts` + `site-config.ts` + `content-published.ts` corridos con tipos quitados (ver §5.3).
- **Revisión manual del diff:** imports (sin `getBreadcrumbSchema` sobrante en la portada, `toCanonicalUrl` fuera del middleware, `getArticleSchema` agregado en `guia-article.tsx`, `CANONICAL_ORIGIN` sigue en uso ahí), props JSX (`online` booleano corto, `path` string) y tipos (`dateModified?`, `datePublished?`; `JsonLd` recibe `Record<string, unknown>` como antes). **Falta `tsc`, `eslint` y `build` en la ThinkPad** (§4). Además de lo de §4, revisar:
  1. `view-source:` de `/psicologo-ansiedad-chillan`: `Service` con `@id …#service`, `name`, `provider: {"@id":"https://www.gonzalopedrosa.cl/#servicio"}` y `areaServed` Chillán + Chile.
  2. `/guias/psicologo-o-psiquiatra` y `/preguntas/ansiedad-o-estres`: `Article` con `@id`, `isPartOf`, `datePublished` 2026-10-16 y `dateModified` igual o posterior.
  3. Portada: sin `<script id="breadcrumb">`.
  4. `curl -sI localhost:3000/no-existe-xyz` → 404 **sin** `link: …rel="canonical"`; `curl -sI localhost:3000/` → sin `link` canonical (el canonical va en el HTML).
  5. `/perfil` sale como estática (`○` en la salida de `npm run build`) y se lee «…experiencia en terapia cognitivo-conductual. Acompañamiento para…».
  6. Rich Results Test / validator.schema.org sobre portada, una ficha, una guía y una pregunta: cero errores.

**Al desplegar:** además de las 5 rutas de la §2, subir `lastModified` en `organic-routes.ts` para las 9 páginas de la §5.2 y `/perfil`, y registrar en `SEO-CHANGELOG.md` los cambios de title con medición a 14 y 28 días.
