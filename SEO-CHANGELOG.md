# SEO Changelog — gonzalopedrosa.cl

## 2027-01-01 — Corrida combinada (Claude Opus 5.6 vía Orca, effort high)

GSC al 2026-12-30 (28d 2026-12-03..30). Modelo: claude-opus-5-6 (effort high, suscripción contacto, vía Orca). Aplicado y verificado por Grok Bot (build OK, render local OK).

### Bloque A — CTR (medir 2027-01-15)
- `/guias/que-es-el-tept` (28d 1/229, 0,44 %, p12,3; «que es tpt enfermedad» 0/6 p1): title → «Qué es el TEPT (o TPT): significado, señales y qué hacer»; meta con la sigla TPT. H1 igual.
- `/preguntas/cuanto-dura-un-duelo` (0/36, p10,5; diferida del 28/12): solo meta (sin siglas de manuales); title y H1 iguales.

### Bloque B — Contenido
- CREATE: omitido (candidatas con URL propia; «certificado psicológico» es servicio local).
- BOOST propuesto `/guias/familiar-con-problema-de-alcohol` (sección «cómo ayudar a alguien que está borracho» + 2 FAQs): NO aplicado; son indicaciones de seguridad sin fuente verificada y quedan para revisión clínica de Gonzalo.
- ADJUST: 3 enlaces internos al clúster de duelo hacia `/preguntas/cuanto-dura-un-duelo` (desde /guias/duelo-etapas-y-mitos y /guias/acompanar-a-alguien-en-duelo); enlace desde /preguntas/como-funciona-la-terapia-psicologica-online a /guias/como-elegir-psicologo-online; `/guias/como-elegir-psicologo-online` agregada a organic-routes.ts (lastModified 2026-12-25) para que el sitemap no use la fecha genérica.

### Mediciones
- `/guias/como-elegir-psicologo-online` (boost 16/12, 14 d): 0/36 p14,4 → 0/0 — sin impresiones del 17 al 30/12 (responde 200, index, canonical propia). Revisar en GSC (Inspección de URL) y decidir el 2027-01-08.
- `/preguntas/como-es-una-sesion-de-psicologia-online` (boost 02/12, 28 d): 1/40 p13,5 → 0/38 p21,9 — peor en posición; revisar el 2027-01-15.

## 2026-12-28 — Corrida combinada (Claude Opus 5.6 vía Orca, effort high)

### Bloque A — CTR (propuestas diferidas por congelamiento)
- `/guias/familiar-con-ludopatia`: modificada el 2026-12-21 (#51, medición CTR 14 d abierta hasta 2027-01-04) → diferida.
- `/preguntas/cuanto-dura-un-duelo`: reforzada el 2026-12-22 (#52, congelada 7 d hasta 2026-12-29) → diferida al 2026-12-30.

### Bloque B — Contenido
- **CREATE:** omitido (todas las queries candidatas ya tienen URL propia).
- **BOOST `/preguntas/pareja-con-adiccion-al-juego`** (`src/app/preguntas/_content/guides.ts`): 28d 3/195 (1,54 %, p7,0; 7d 74 vs p7 41, +80 %). Se agregaron 2 secciones («Comportamiento de un ludópata con su pareja: qué se suele ver» y «Cuando el problema ya no es solo el juego») y 2 FAQs nuevas. Sin cambios en title/meta/H1. `updated: 2026-12-28`. Congelada hasta 2027-01-04; medir 2027-01-11.
- **ADJUST:** enlace interno desde `/preguntas/la-terapia-online-funciona` hacia `/preguntas/como-funciona-la-terapia-psicologica-online` para consolidar el clúster online.
- `/ads/*` y `/sitelink/*` sin tocar.

## 2026-12-25 — Lote CTR clúster online/informacional + boost frecuencia de sesiones

### Bloque A — CTR (snippet-only, sin cambios en H1 ni cuerpo)

- **`/guias/como-elegir-psicologo-online`** (`src/app/guias/como-elegir-psicologo-online/page.tsx`)
  - Title: «Cómo elegir psicólogo online en Chile: qué revisar» (50) → «Psicólogo online en Chile: cómo elegir y qué revisar» (52).
  - Description → «Guía para elegir psicólogo online en Chile: cómo verificar su registro en la Superintendencia de Salud y qué preguntar antes de la primera hora.» (144).
  - `updatedIso: "2026-12-25"`, `updatedLabel: "25 de diciembre de 2026"`.
  - Motivo: 0/63 impr, pos 14.1. Se pone la query `psicologo online` al inicio del title y se cubre `hora psicologo online` en la meta.
- **`/guias/comunicacion-en-pareja`** (`src/lib/informational-content.ts`)
  - Title: «Comunicación en pareja y ciclos de discusión» (44) → «Comunicación en pareja: cómo salir de la misma pelea» (52).
  - Description → «Por qué se repite la misma discusión en la pareja, qué la mantiene y cómo pausarla con frases y acuerdos concretos para volver a conversar sin escalar.» (151).
  - Se elimina el cierre negativo «Una guía para entender, no para reservar hora.» y se reemplaza por un beneficio concreto e informativo.
  - `updated: "2026-12-25"`.
  - Motivo: 0/33 impr, pos 7.8, 14d 8 → 25 (+212.5%).

### Bloque B — Content expansion

- **CREATE:** omitido. `psicologo tept` (0/20) ya tiene dueñas: `/preguntas/que-hace-un-especialista-en-estres-postraumatico` y `/guias/que-es-el-tept`.
- **BOOST `/preguntas/cada-cuanto-ir-al-psicologo`** (`src/app/preguntas/_content/guides.ts`)
  - Nuevas secciones: «Cómo varía la frecuencia según el motivo y la etapa» y «Si desde el inicio solo puedes ir cada dos semanas».
  - Nuevas FAQs: «¿Puedo ir al psicólogo solo cuando me siento mal?» y «¿Qué pasa con la frecuencia en vacaciones o feriados largos?».
  - Sin cambios en title, description ni h1. `updated: "2026-12-25"`.
  - Motivo: 2/149 impr, pos 11.1, 14d 38 → 111 (+192.1%). Queries principales en p21–p28.

### Verificaciones

- No se tocan `/ads/*` ni `/sitelink/*`.
- No se crean páginas locales de Chillán.
- Tono informacional, sin copy de venta ni llamados a agendar.
- Sin cifras clínicas, tasas de éxito, precios ni «barato».

## 2026-12-23 — Corrida SEO combinada (CTR + contenido)

**Modelo:** claude-opus-5-5 · **Datos:** GSC hasta 2026-12-22 (7 d: 4 clics / 682 impr / CTR 0,59 % / pos 33.1 vs 7 d previos: 10 / 740 / 1,35 % / 34.8).

### Bloque A — CTR (solo title/meta, H1 sin cambios)
- `/preguntas/que-es-la-erp-para-el-toc` — Title: «Terapia ERP para el TOC: qué es y cómo funciona» → «Terapia ERP: qué es en psicología y cómo se aplica al TOC». Meta nueva abre con «En psicología, ERP es exposición con prevención de respuesta…». Es la segunda iteración (la primera fue el 08/11). Sin tasas de éxito.
- `/guias/terapia-online-es-segura` — Title: «¿Es segura la terapia online? Confidencialidad y límites» → «Terapia online por videollamada: ¿es segura y confidencial?». Meta orientada a «¿es segura y confidencial la terapia psicológica por videollamada?». El H1 se fija como literal (antes heredaba de `title`) para mantenerlo igual.

### Bloque B1 — Página nueva
- Skip: las consultas con demanda ya tienen URL dueña y el cluster online tiene canibalización activa.

### Bloque B2 — Refuerzo `/guias/que-es-el-tept`
- Sección nueva «TEPT, TPT y PTSD: qué significa cada sigla» (antes de «Cómo se reconoce»).
- Sección nueva «Si acompañas a alguien con TEPT» (antes de «Cuándo consultar»), con enlaces a higiene del sueño, a «si un cercano habla de hacerse daño» y mención de la línea *4141.
- 3 FAQs nuevas: TPT en psicología, TEPT vs trauma, tratamiento según OMS 2013.
- related: +2 enlaces. `updated` → 2026-12-23. Title/meta/H1 sin cambios.

### Bloque B3 — Ajustes
- El hub /guias ya enlaza TEPT; sitemap automático.
- Revisar o añadir enlaces entrantes desde /preguntas/que-hace-un-especialista-en-estres-postraumatico, /preguntas/que-es-un-trauma-psicologico y /guias/que-es-el-emdr.

### Congelamientos nuevos
- `/preguntas/que-es-la-erp-para-el-toc` y `/guias/terapia-online-es-segura`: hasta 2026-12-30 (medir CTR 2027-01-06).
- `/guias/que-es-el-tept`: hasta 2026-12-30 (contenido).

### No tocado
- /ads, /sitelink, páginas locales de Chillán, URLs congeladas (/preguntas/cuanto-dura-un-duelo, /preguntas/pareja-con-adiccion-al-juego, /guias/familiar-con-ludopatia, /guias/familiar-con-problema-de-alcohol, /guias/terapia-online-o-presencial, /terapia-online, /guias/como-elegir-psicologo-online).

_Aplicación: ejecutor Fase 2B. PR en rama seo/2026-12-23-combinado. En /guias/terapia-online-es-segura el H1 se fijó como literal (antes heredaba del title) para que no cambie con el title. Enlaces entrantes a TEPT: las páginas relacionadas ya lo enlazan (especialista 3, trauma 2, EMDR 3 enlaces), sin cambios. Sin página nueva._

## 2026-12-22 — SEO contenido nuevo (refuerzo /preguntas/cuanto-dura-un-duelo)
- **Página nueva**: ninguna (sin huecos reales sin canibalización).
- **Refuerzo**: `/preguntas/cuanto-dura-un-duelo` (28d: 45 impr, pos 9,9, x1,81). Se agregaron 3 secciones puramente informativas (factores que cambian el ritmo con enlace a `/guias/duelo-etapas-y-mitos`, duelo habitual vs. duelo prolongado según referencias informativas del DSM-5-TR y CIE-11 con enlace a `/preguntas/duelo-o-depresion`, cómo transitar el duelo sin apurarlo) y 3 FAQs nuevas. `updated` actualizado a `2026-12-22`. Sin cambios en title/meta/H1 ni `/ads`/`/sitelink`.

Historial anterior de lotes CTR en docs/seo/ctr-tracking.md.

## 2026-12-21 — Lote CTR y descanibalización 2026-12-21: familiar con ludopatía, online vs presencial y /terapia-online

Copy: claude-opus-5-5. Aplicado 2026-12-21. Medir 2027-01-04 (14 d). No se tocaron `/ads/*` ni `/sitelink/*`. Solo title, meta (y fechas `updated` de las dos guías). Sin cambios de cuerpo, FAQ, H1 de `/terapia-online`, `published-guides.ts` ni `organic-routes.ts`.

Métricas 28 d más recientes ya registradas en este changelog (GSC `sc-domain:gonzalopedrosa.cl`; no hay corte vivo 2026-12-21 en el repo). Diferenciación de intención: la guía de familiar cubre «cómo ayudar a un ludópata» sin desgastarte; la guía compara formatos; el hub define qué es la psicoterapia online por videollamada y deja de pelear por «psicólogo online».

### `/guias/familiar-con-ludopatia`

Antes (28 d al 2026-12-04): 0 clics / 65 impr / CTR 0,00 % / pos 14,3. Queries 90 d: «ludopatia» 6 impr p89,7; «como ayudar a un ludopata» 5 impr p95; «ayuda a ludopatía» 4 impr p95; «ayuda a ludopatas» 1 impr p98; «psiquiatra ludopatia» 1 impr p94.
Consulta objetivo: «cómo ayudar a un familiar ludópata / como ayudar a un ludopata». Title `Ayudar a un familiar con adicción al juego` → `Cómo ayudar a un familiar ludópata sin desgastarte` (50). Meta → «Señales de ludopatía en un familiar, cómo hablarle sin pelear, por qué no pagar sus deudas de juego y cómo cuidar la plata de la casa y tu desgaste.» (148). H1: igual a title (misma constante). Motivo: el title anterior no copiaba la consulta «cómo ayudar»; la meta nombra familiar, pelear, deudas de juego y desgaste, distinto de `/preguntas/pareja-con-adiccion-al-juego` (pareja) y de `/tratamiento-ludopatia-chillan` (atención).
Modelo: claude-opus-5-5. Aplicado 2026-12-21. Medir 2027-01-04 (14 d).

### `/guias/terapia-online-o-presencial`

Antes (28 d al 2026-11-14): 0 clics / 101 impr / CTR 0,00 % / pos 38,5. Queries: «psicólogo online o presencial» 0/13 p40,2; «terapia presencial vs online» 0/11 p39,9; «¿es mejor la terapia online o presencial?» 0/11 p32,3; «diferencias entre terapia online y presencial» 0/10 p30,3.
Consulta objetivo: diferencias / online vs presencial / cuál elegir. Title `Terapia online o presencial: ¿cuál es mejor?` → `Terapia online o presencial: diferencias y cuál elegir` (54). Meta → «Terapia online vs presencial: qué cambia, cuándo conviene cada formato y cómo elegir psicólogo online o presencial según tu privacidad y tus horarios.» (150). H1: igual a title (misma constante). Motivo: el snippet compara formatos (diferencias y elección) y no afirma «cuál es mejor», para no solaparse con `/preguntas/la-terapia-online-funciona` ni con el hub `/terapia-online`.
Modelo: claude-opus-5-5. Aplicado 2026-12-21. Medir 2027-01-04 (14 d).

### `/terapia-online`

Antes (28 d al 2026-11-16): 0 clics / 52 impr / CTR 0,00 % / pos 53,5. Queries: «¿cómo es una sesión de psicología online?» 0/20 p65,7; «¿cómo funciona la terapia psicológica online?» 0/16 p64,2; «psicólogo online o presencial» 0/8 p37,9. El 2026-12-02 la query de sesión seguía partida con esta URL en pos ~66. Title `Terapia online en Chile: psicólogo online` → `Terapia online en Chile: psicoterapia por videollamada` (54) en `metadata.title`, `openGraph.title` y `twitter.title`. Meta → «Qué es la psicoterapia online en Chile: sesiones por videollamada con psicólogo clínico desde cualquier región, cómo se cuida la privacidad y qué esperar.» (154). H1: sin cambio (`Terapia online y psicoterapia online en Chile`). Motivo: el hub define el formato (qué es, videollamada, privacidad) y deja «psicólogo online» a `/psicologo-online-chillan` y el proceso a `/preguntas/como-funciona-la-terapia-psicologica-online`.
Modelo: claude-opus-5-5. Aplicado 2026-12-21. Medir 2027-01-04 (14 d).

## 2026-12-20 — Contenido nuevo: alcohol + depresión y pasos concretos en guía de familiar con problema de alcohol

### `/guias/familiar-con-problema-de-alcohol`
- Contexto GSC: 28d 67 impresiones, 0 clics, posición 11,5 (90d 115 impresiones, 0 clics, posición 9,6). Crecimiento de impresiones x3,09.
- Queries reales detectadas:
  - "como ayudar a un alcoholico depresivo" — 2 impresiones, posición 83,5.
  - "cómo ayudar a una persona alcohólica" — 1 impresión, posición 73.
- Cambios:
  - Nueva sección "Cuando el consumo de alcohol va junto con depresión": cómo se retroalimentan el trago y el ánimo bajo (sueño, culpa, desánimo), qué señales observar (enlace a `/preguntas/senales-de-depresion`), por qué conviene una evaluación profesional integral y qué hacer si aparecen ideas de hacerse daño (enlace a `/guias/si-un-cercano-habla-de-hacerse-dano`, *4141 y 131 ya presentes en `safety`).
  - Nueva sección "Pasos concretos para ayudar sin desgastarte": cinco pasos ordenados para el familiar (momento en sobrio, hechos concretos, ofrecer evaluación sin forzar, límites con plata y convivencia, cuidado propio), con enlaces a `/preguntas/como-poner-un-limite` y `/guias/regulacion-emocional`.
  - 2 FAQs nuevas: "¿Cómo ayudar a una persona alcohólica?" y "¿Cómo ayudar a un familiar con problema de alcohol que además está deprimido?".
  - `updated` → 2026-12-20. Sin cambios en title, h1, description, answer, related, product, safety ni sources.
- Sin cifras, estadísticas ni fuentes nuevas. Sin enlaces a `/agendar` ni a páginas locales.
- Medir: 2027-01-03 (14 d) y 2027-01-17 (28 d)

## 2026-12-18 — Contenido nuevo: profundización de /preguntas/pareja-con-adiccion-al-juego

### `/preguntas/pareja-con-adiccion-al-juego`
- Datos de partida: 28 d → 151 impresiones, 2 clics, posición media 7,5 (impresiones x1,96); 90 d → 322 impresiones, 6 clics, posición 7,5. Casi todas las impresiones vienen de queries anonimizadas.
- Queries visibles (28 d y 90 d): «mi marido es ludopata que hago» (1 impr, pos 27), «para mi esposo» (1 impr, pos 7), «explícame más sobre esto» (1 impr, pos 2). La intención dominante es la de la pareja que pregunta qué hacer.
- `updated` pasa a "2026-12-18".
- Nueva sección «Si tu marido o esposa no reconoce el problema con el juego»: negación y minimización, hablar con hechos y no con etiquetas, anotar lo ocurrido para uno mismo, posponer la conversación en el peor momento, límites sobre la plata que no dependen de que el otro reconozca nada, y apoyo propio frente a la duda que genera la negación. Enlace interno a /guias/familiar-con-ludopatia.
- Nueva sección «Cómo hablar con tu pareja de su adicción al juego sin que termine en pelea»: elegir el momento, frases en primera persona sobre hechos (con bullets de ejemplo), pedir sin exigir una evaluación, ofrecer compañía y cortar a tiempo. Enlace interno a /preguntas/como-poner-un-limite.
- 3 FAQs nuevas (alimentan el FAQPage automático): «Mi marido es ludópata, ¿qué hago?», «¿Qué hago si mi pareja no reconoce que tiene un problema con el juego?» y «¿Y si mi pareja promete que no va a volver a apostar?».
- Sin cambios en title, description, h1, lead, related ni en el texto existente. No se agregaron cifras, fuentes ni enlaces locales de Chillán en el texto nuevo.

Medir: 2027-01-01 (14 d) y 2027-01-15 (28 d)

## 2026-12-16 — Contenido nuevo: boost de /guias/como-elegir-psicologo-online (valor y proceso de pedir hora)

### `/guias/como-elegir-psicologo-online`
- Sin página nueva hoy; solo expansión de contenido. No se tocaron title, h1, description, path ni breadcrumbLabel.
- `updatedIso` → `2026-12-16`, `updatedLabel` → "16 de diciembre de 2026".
- Nueva sección h2 **«De qué depende el valor de una sesión online»** (antes de la última sección): factores generales (duración de la sesión, formación y experiencia en el motivo de consulta, frecuencia, boleta para reembolso), sin cifras ni montos. Recomendación neutra de preguntar el valor y la política de cancelación antes de la primera hora. Enlace a `/preguntas/reembolso-isapre-terapia-online`. Apunta a: «valor psicologo online» (10 impr, pos 14,1) y «psicologo online precio» (6 impr, pos 14,7).
- Nueva sección h2 **«Qué pasa cuando pides hora con un psicólogo online»**: proceso genérico (primer contacto, preguntas previas, acuerdo de horario, plataforma de videollamada, lugar privado y conexión), sin CTA ni enlaces a agendar. Enlaces a `/preguntas/como-funciona-la-terapia-psicologica-online` y `/guias/terapia-online-es-segura`. Apunta a: «agendar psicologo online» (11 impr, pos 13,9), «hora psicologo online» (8 impr, pos 10,4) y «psicologo adultos online» (3 impr, pos 9,3).
- 2 FAQs nuevas al final: «¿De qué depende el valor de un psicólogo online?» y «¿Es segura una sesión de psicoterapia online?» (breve, remite a la guía de seguridad). Esta última apunta a «sesión de psicoterapia online segura» (4 impr, pos 11,8).
- Contexto de la página (28 d): 143 impr, 0 clics, pos 18,9. Query principal: «psicologo online» (40 impr, pos 19,9) y «psicólogo online» (14 impr, pos 13,4).

Medir: 2026-12-30 (14 d) y 2027-01-13 (28 d)

## 2026-12-15 — (corrida CTR día por medio, copiado de ctr-tracking) Revisión: sin cambios

- Sin medición pendiente hoy. Todo el sitio congelado para CTR hasta 20/12 (auditoría Neon gonzalopedrosa#46, 13/12); /preguntas/cada-cuanto-ir-al-psicologo hasta 21/12 (contenido 12-14). Sin modelo ni PR.

## 2026-12-14 — Contenido nuevo: profundización de la pregunta sobre frecuencia de sesiones

### `/preguntas/cada-cuanto-ir-al-psicologo`
- Contexto (28 d hasta 2026-12-12): 93 impresiones, 1 clic, posición media 10,0, impresiones creciendo x2,3.
- Queries reales (90 d) que motivan la ampliación:
  - «cada cuanto ir al psicologo»: 23 impr, pos 21,3
  - «cada cuanto son las citas con el psicologo»: 3 impr, pos 12,0
  - «cada cuánto se va al psicólogo»: 3 impr, pos 16,7
  - «cuando ir al psicologo»: 2 impr, pos 23,0
  - «cuantas veces se va al psicologo»: 2 impr, pos 9,0
  - «cada cuanto es recomendable ir al psicologo»: 1 impr, pos 11,0
- `updated` pasa de 2026-11-21 a 2026-12-14. Sin cambios en slug, path, title, description, breadcrumbLabel, h1, lead ni textos existentes.
- Nueva sección «Cuántas veces se va al psicólogo al mes»: traduce el ritmo que ya describe la página (semanal al inicio, cada dos semanas después, más seguido en una crisis corta, mensual como seguimiento) a cómo se ve en un mes, con bullets. Aclara que la cantidad total de sesiones no se puede adelantar y enlaza a `/preguntas/cuanto-dura-una-terapia-psicologica` (un solo enlace dentro de la sección). Apunta a «cuantas veces se va al psicologo» y «cada cuánto se va al psicólogo».
- Nueva sección «Señales para conversar un cambio de frecuencia»: bullets con señales para pedir sesiones más seguido o para espaciar, acuerdo con quien te atiende y aviso de que el riesgo para la vida propia o ajena no espera a la próxima sesión (ayuda urgente, sin números).
- 3 FAQs nuevas: «¿Cada cuánto son las citas con el psicólogo?» (query real, 3 impr, pos 12,0), «¿Cuántas veces se va al psicólogo?» (2 impr, pos 9,0) y «¿La terapia online cambia la frecuencia?».
- Related nuevo (informativo): `/preguntas/como-funciona-la-terapia-psicologica-online`. Sin páginas nuevas de Chillán ni copy comercial.

Medir: 2026-12-28 (14 d) y 2027-01-11 (28 d)

## 2026-12-06 — Contenido nuevo: bloque de definición de EMDR en la ficha del ejercicio autoadministrado (sin página nueva)

### Tarea 1 — Nueva página: SKIP
Opus propuso `/preguntas/cuanto-dura-una-sesion-de-psicologia` (19 impr en 90 d, pos 56–74). Rechazada: demanda demasiado baja, el 04/12 ya se había descartado, y se solapa con `/preguntas/cuanto-dura-una-terapia-psicologica` y `/preguntas/como-es-una-sesion-de-psicologia-online`.

### `/preguntas/emdr-autoadministrado-y-terapia`
- Demanda real GSC: la consulta «emdr» rankea en esta ficha con 25 impresiones en 90 días (pos 21,8, 0 clics) y 14 impresiones en 28 días (pos 21,6, 0 clics). La guía `/guias/que-es-el-emdr` está más abajo para esa misma query (pos 46,7).
- Se agregó la sección «EMDR en pocas palabras» antes de «Qué incluye el recurso y qué le falta». Define el EMDR como procedimiento profesional por fases, usando solo hechos ya publicados en la guía. Aclara que esta ficha trata solo del ejercicio digital y remite a «La guía de EMDR».
- Se agregaron 3 FAQs al final:
  - «¿Qué es el EMDR?»
  - «¿El EMDR autoadministrado es lo mismo que una terapia EMDR?»
  - «¿Puedo hacer EMDR solo?», con derivación a evaluación en trauma y al *4141, que ya estaba publicado.
- Se agregó en `related` el enlace a `/guias/que-es-el-tept`. Esa ruta ya está enlazada desde la guía de EMDR.
- Se agregó `updated: "2026-12-06"`.
- No se tocaron title, h1, description, answer, las secciones existentes, safety ni sources.
- Objetivo: que quien busca «emdr» entienda el concepto en segundos y pase a la guía, sin duplicarla.

Medir: 2026-12-20 (14 d) y 2027-01-03 (28 d)

## 2026-12-04 — Contenido nuevo: refuerzo de /guias/familiar-con-ludopatia (sin página nueva)

### Tarea 1 — Nueva página: SKIP
No se creó ninguna página. Lo que tiene demanda ya tiene URL o rompe las reglas del sitio informativo:
- «certificado psicológico» (43 impr) → corresponde al servicio local de Chillán, no a una guía informativa.
- «desventajas de la terapia online» (30 impr) y variantes → ya cubierto por `/guias/terapia-online-o-presencial` (congelada).
- «psiquiatra terapia» → ya cubierto por `/guias/psicologo-o-psiquiatra` (congelada).
- «cuánto dura una sesión» (16 impr) → se resuelve dentro de páginas existentes.

### `src/app/guias/familiar-con-ludopatia/page.tsx`
GSC 28 d: 65 impr, 0 clics, posición media 14,3 (x4 vs ritmo previo). Queries visibles (90 d): «ludopatia» 6 impr p89,7; «como ayudar a un ludopata» 5 impr p95; «ayuda a ludopatía» 4 impr p95; «ayuda a ludopatas» 1 impr p98; «psiquiatra ludopatia» 1 impr p94.
- Nueva sección `<h2>Cómo ayudar a un ludópata: lo que sí puedes hacer</h2>` antes de «Qué no depende de ti»: párrafo + lista de 6 acciones que resumen la guía (conversar con hechos, no pagar deudas ni prestar plata, proteger la economía del hogar, acompañar a buscar ayuda, cuidar el desgaste propio, buscar apoyo para sí). Apunta a «como ayudar a un ludopata», «ayuda a ludopatía», «ayuda a ludopatas».
- Nueva sección `<h2>Si no quiere ayuda</h2>`: límites que se sostienen aunque no acepte tratarse y orientación para el familiar sin culpa; enlace interno a `/preguntas/la-ludopatia-es-una-enfermedad`.
- `faqs` con 5 preguntas (schema FAQPage vía GuiaArticle): cómo ayudar, si no reconoce el problema, pagar deudas de juego, psicólogo o psiquiatra (apunta a «psiquiatra ludopatia»), riesgo de hacerse daño (*4141 y urgencias).
- `updatedIso="2026-12-04"` / `updatedLabel="4 de diciembre de 2026"`.
- `relatedGuides`: + `/preguntas/la-ludopatia-es-una-enfermedad` y `/preguntas/pareja-con-adiccion-al-juego`.
- Sin cambios en title, description, path, breadcrumbLabel, relatedSite ni párrafos existentes. Sin CTA ni enlaces nuevos a páginas locales.
- `src/lib/organic-routes.ts`: `lastModified` de `/guias/familiar-con-ludopatia` 2026-10-23 → 2026-12-04 (sitemap).

Medir: 2026-12-18 (14 d) y 2027-01-01 (28 d)

## 2026-12-03 — CTR 2026-12-03: familiar con problema de alcohol y cuánto dura un duelo

Search Console (último día completo 2026-12-02). 90d: 81 clics / 4.614 impr / CTR 1.76 % / pos 30.8. 7d (2026-11-26..2026-12-02): 6 clics / 681 impr / CTR 0.88 % / pos 36.8 vs prev7 (2026-11-19..2026-11-25): 7 clics / 569 impr / CTR 1.23 % / pos 35.9. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. No se tocaron páginas editadas en los últimos 7 días ni las del test Opus 11-08 (medición 28 d el 2026-12-06). Medir 2026-12-17 (14 d).

### `/guias/familiar-con-problema-de-alcohol`

Antes: 28d (2026-11-05..2026-12-02): 0 clics / 55 impr / CTR 0.00 % / pos 9.0; 7d 0/21 vs prev7 0/9. Consultas: (anonimizadas).
Consulta objetivo: «cómo ayudar a un familiar con problema de alcohol (sin consultas visibles; según tema)». Title `Familiar con problema de alcohol: qué hacer y qué no` → `Cómo ayudar a un familiar con problema de alcohol`. Meta → «Cómo ayudar a un familiar que bebe de más: señales desde afuera, cómo hablarle en sobrio y por qué pagar, esconder o vigilar no ayuda.». H1: igual. Motivo: Sin consultas visibles: se orienta el title a la intención más buscada («cómo ayudar») y la meta cierra con un gancho concreto en vez de «No diagnostica».
Modelo: claude-opus-5-5. Aplicado 2026-12-03. Medir 2026-12-17 (14 d).

### `/preguntas/cuanto-dura-un-duelo`

Antes: 28d (2026-11-05..2026-12-02): 0 clics / 41 impr / CTR 0.00 % / pos 10.5; 7d 0/11 vs prev7 0/13. Consultas: «cuanto dura un duelo» 0 clics/2 impr, pos 78.0; «cuanto dura?» 0 clics/1 impr, pos 5.0.
Consulta objetivo: «cuanto dura un duelo». Title `¿Cuánto dura un duelo? No hay un plazo único` → `¿Cuánto dura un duelo? Lo normal y cuándo consultar`. Meta → «No hay un plazo único: el dolor vuelve en olas. Para hablar de duelo prolongado, el DSM-5-TR usa cerca de doce meses en adultos y la CIE-11, seis meses.». H1: igual. Motivo: La meta muestra en el snippet los plazos concretos que ya están en el lead (doce meses DSM-5-TR, seis CIE-11). El title promete qué es normal y cuándo consultar, en vez de solo negar un plazo.
Modelo: claude-opus-5-5. Aplicado 2026-12-03. Medir 2026-12-17 (14 d).

### Mediciones (sin control, no causal)

- L21 (11-21, parcial 12d) `/preguntas/cada-cuanto-ir-al-psicologo`: 2026-11-09..2026-11-20 0/48 (CTR 0.0 %, pos 11.3) → 2026-11-21..2026-12-02 1/13 (CTR 7.69 %, pos 7.5)

Lectura: L21 sigue parcial (12 d); la medición completa es el 2026-12-05. L42 (medidas-mesa-comedor) empeoró en los 7 d previos al re-cambio del 27/11; el reintento se mide el 2026-12-11.


## 2026-12-02 — Contenido nuevo: refuerzo de «¿Cómo es una sesión de psicología online?» (sin página nueva)

### Página nueva: SKIP
No se creó ninguna URL. Lo que tiene demanda ya tiene página o sería de venta/local: «certificado psicológico» corresponde a un servicio local; «desventajas de la terapia online» pertenece al cluster online vs presencial congelado (`/guias/terapia-online-o-presencial`, `/guias/terapia-online-es-segura`).

### `/preguntas/como-es-una-sesion-de-psicologia-online`
- Query exacta «¿cómo es una sesión de psicología online?»: 85 impr en 90 d repartidas entre `/terapia-online` (p66), `/preguntas/como-funciona-la-terapia-psicologica-online` (p37,5) y esta página (18 impr, p38,2; 13 impr en 28 d, p26,5). A nivel página: 39 impr en 28 d, p13,3 (x7,9).
- Otras queries de la página: «sesiones online» 2 impr p69,5; «psicologo por videollamada» 1 impr p17; «cuanto dura una sesion de terapia psicologica» 12 impr p73 (su intención de proceso se deriva por enlace a `/preguntas/cuanto-dura-una-terapia-psicologica`, sin duplicar contenido).
- Nuevas secciones al final: «6. Si se corta la conexión o te interrumpen» (reconectar con el mismo enlace, conviene acordar antes qué se hace si pasa, se retoma o reprograma sin cobro extra por el corte según lo ya publicado, avisar y pausar si alguien entra; enlace a `/guias/terapia-online-es-segura` para privacidad) y «7. Primera hora y horas siguientes» (motivo de consulta y forma de trabajo en la primera hora; las siguientes retoman el hilo; sin estructura fija ni plazos; enlaces a `/preguntas/como-funciona-la-terapia-psicologica-online` y `/preguntas/cuanto-dura-una-terapia-psicologica`).
- 3 FAQs nuevas: duración de la sesión (50 minutos, sin cambios; ficha de duración del proceso mencionada sin enlace en la FAQ), qué se necesita para la videollamada y qué pasa si se corta internet.
- `related`: se agregan `/guias/terapia-online-es-segura` y `/preguntas/cuanto-dura-una-terapia-psicologica`.
- `updated` y `lastModified` en `src/lib/organic-routes.ts`: 2026-10-30 → 2026-12-02.
- Sin cambios en title, description, h1 ni answer. Sin CTA de agenda.

Medir: 2026-12-16 (14 d) y 2026-12-30 (28 d)

## 2026-11-30 — Contenido nuevo: ansiedad generalizada (TAG) y refuerzo de terapia online segura

### `/preguntas/que-es-la-ansiedad-generalizada` (nueva)
- Nueva ficha informativa en `QUESTION_PAGES` (primer elemento). Ninguna URL del sitio trataba el trastorno de ansiedad generalizada; las queries caían en `/preguntas/sintomas-fisicos-de-la-ansiedad`, que no responde esa intención.
- Queries objetivo (GSC 90 d al 28/11/2026): "trastorno de ansiedad generalizada síntomas" (6 impr, pos 25,7); "ataque de ansiedad generalizada" (5 impr, pos 20,2); "ansiedad generalizada con ataques de panico" (3 impr, pos 26,0).
- No se disputa "ansiedad generalizada síntomas físicos" (6 impr, pos 9,5): queda en síntomas físicos; acá solo un párrafo de resumen con enlace.
- Secciones: qué es, síntomas frecuentes (bullets), "¿Existe el ataque de ansiedad generalizada?", TAG y pánico (breve, enlaza a ataque de ansiedad o de pánico), diferencia con estrés y preocupación normal, cómo se trata en general (TCC según NICE, evaluación médica para medicación, sin prometer resultados). 5 FAQs basadas en las queries. Fuentes: NICE CG113 y DIPRECE.
- Enlaces entrantes: agregado en `related` de `sintomas-fisicos-de-la-ansiedad` y de `ataque-de-ansiedad-o-ataque-de-panico`.
- `organic-routes.ts`: nueva ruta (lastModified 2026-11-30, priority 0.72).

### `/guias/terapia-online-es-segura` (refuerzo)
- GSC 28 d al 28/11: 30 impr, 0 clics, pos 14,4. Queries 90 d: "¿es segura y confidencial la terapia psicológica por videollamada?" (11 impr, pos 10,0); "desventajas de la terapia online" (10 impr, pos 25,0).
- Sin cambios en title, description, h1 ni breadcrumbLabel.
- Nueva sección H2 "¿Es segura y confidencial la terapia por videollamada?" (respuesta directa) tras "Qué significa que la terapia online sea segura".
- Nueva sección H2 con lista de verificación de 7 ítems antes de "Crisis o riesgo durante una videollamada", con enlace a `/guias/como-elegir-psicologo-online` para la habilitación.
- Párrafo-resumen de desventajas al final de "Riesgos reales y desventajas" con enlace a `/guias/terapia-online-o-presencial`.
- 2 FAQs nuevas: confidencialidad por videollamada y corte de conexión.
- `updatedIso`/`updatedLabel` ya existían: se actualizaron a 2026-11-30 en lugar de duplicar props (evita error TS de atributo JSX repetido).
- `organic-routes.ts`: ruta agregada tras `/guias/regulacion-emocional` (lastModified 2026-11-30, priority 0.72).

Medir: 2026-12-14 (14 d) y 2026-12-28 (28 d)

## 2026-11-28 — Contenido nuevo: ataque de ansiedad vs. ataque de pánico + refuerzo de ERP para el TOC

### `/preguntas/ataque-de-ansiedad-o-ataque-de-panico` (nueva)
- Ficha informativa que responde la comparación que hoy ninguna URL cubre. Las queries caían en `/preguntas/sintomas-fisicos-de-la-ansiedad`, que no la responde (GSC, 90 d al 26/11/2026):
  - "ataque de ansiedad es lo mismo que ataque de panico": 4 impr, pos 28,2
  - "ataque de panico y ansiedad es lo mismo": 3 impr, pos 24,3
  - "ataque de panico y ataque de ansiedad es lo mismo": 3 impr, pos 26,0
  - "ataque de ansiedad y panico es lo mismo": 2 impr, pos 25,5
  - "ataque de panico ataque de ansiedad": 1 impr, pos 23,0
  - "ansiedad generalizada con ataques de panico": 3 impr, pos 26,0
  - "ataque de panico por ansiedad": 1 impr, pos 16,0
- Estructura: answer directa (término clínico vs. expresión de uso común), 6 secciones (qué es un ataque de pánico, qué suele querer decir "ataque de ansiedad", diferencias en bullets, síntomas en común, ansiedad generalizada y pánico, qué hacer en el momento), 5 FAQs alineadas con las queries, safety (131 / urgencia / *4141) y fuentes NICE CG113 + DIPRECE.
- Anticanibalización: no repite la definición extensa de `/preguntas/que-es-un-ataque-de-panico`, ni el listado de `/preguntas/sintomas-fisicos-de-la-ansiedad`, ni el paso a paso de `/guias/ataque-de-panico-que-hacer`; enlaza a las tres y a `/preguntas/ansiedad-o-estres`. Sin enlaces a páginas locales.
- Agregada a `src/lib/organic-routes.ts` (priority 0.72, lastModified 2026-11-28).
- Enlaces entrantes: related de `/preguntas/sintomas-fisicos-de-la-ansiedad` y de `/preguntas/que-es-un-ataque-de-panico`.

### `/preguntas/que-es-la-erp-para-el-toc` (refuerzo)
- GSC 28 d: 56 impr, pos 11,9 (crecimiento x5,6). Queries 90 d: "terapia erp toc" 8 impr pos 33,2; "erp toc" 3 pos 14,0; "erp psicologia" 2 pos 35,0; "terapia erp" 2 pos 6,0; "terapia para toc" 1 pos 30,0; "what does erp stand for therapy" 1 pos 6,0.
- Sin cambios en title, h1, description ni answer (rutina CTR aparte).
- 2 secciones nuevas: "ERP en distintos tipos de TOC" (contaminación, comprobación, simetría/orden, obsesiones de pensamiento puro con exposición imaginada o escrita y rituales mentales) y "ERP y terapia cognitivo-conductual" (ERP como forma de TCC, coherente con NICE CG31; enlaces a TCC y a obsesiones y compulsiones).
- 3 FAQs nuevas: significado de ERP en psicología (Exposure and Response Prevention), ERP vs. TCC, ERP cuando las obsesiones son solo pensamientos.
- updated y lastModified: 2026-10-30 → 2026-11-28.

Medir: 2026-12-12 (14 d) y 2026-12-26 (28 d)

## 2026-11-26 — Contenido nuevo: boost de /preguntas/que-hace-un-especialista-en-estres-postraumatico

Hoy no se crea página nueva: todas las intenciones con demanda real en GSC ya tienen URL.

### `src/lib/informational-content.ts` → `/preguntas/que-hace-un-especialista-en-estres-postraumatico`

- GSC 28 d: 70 impresiones, posición 17,2, con un ritmo ~7x mayor que el previo.
- Queries 90 d de esta URL: "especialista en estres postraumatico" (36 impr, pos 15,0), "especialista en tept" (22 impr, pos 12,4), "psicologo estres postraumatico" (15 impr, pos 26,4), "psicologo tept" (10 impr, pos 19,5).
- A nivel sitio: "especialista en tept" suma 65 impr, pos 15,4, y a veces la toma /terapia-emdr-chillan (página local). "psicologo tept" suma 32 impr, pos 36. El boost da a la ficha informativa cobertura explícita de la variante "psicólogo".
- Nueva sección "Psicólogo o psiquiatra para el estrés postraumático": diferencia general de roles (el psiquiatra es médico y puede indicar fármacos; el psicólogo evalúa y hace psicoterapia; a veces trabajan en conjunto). Enlaza a /guias/psicologo-o-psiquiatra. Sin cifras.
- Nueva sección "Qué preguntar al buscar un psicólogo para estrés postraumático": preguntas informativas para cualquier profesional (formación en terapias centradas en el trauma, evaluación, preparación antes de trabajar el recuerdo, qué pasa si hay desborde, videollamada con lugar privado). No recomienda a nadie ni al sitio.
- 3 FAQs nuevas: «¿Un psicólogo puede tratar el estrés postraumático?», «¿Psicólogo o psiquiatra para el TEPT?», «¿Cómo sé si un psicólogo trabaja con trauma?».
- Related: se suman /guias/psicologo-o-psiquiatra y /preguntas/como-ayuda-la-terapia-tras-abuso-en-la-infancia.
- `updated` pasa a "2026-11-26". No se tocan title, h1, description ni answer (rutina CTR). No se tocan /ads ni /sitelink.

Medir: 2026-12-10 (14 d) y 2026-12-24 (28 d). Revisar la posición de "psicologo estres postraumatico" y "psicologo tept" en esta URL, y si "especialista en tept" se consolida aquí en vez de /terapia-emdr-chillan.

### `/guias/psicologo-o-psiquiatra`
- Enlace nuevo en relatedGuides hacia /preguntas/que-hace-un-especialista-en-estres-postraumatico (enlace interno al boost; sin cambios de texto ni fecha).
