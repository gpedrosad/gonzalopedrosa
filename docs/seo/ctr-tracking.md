# Seguimiento de CTR (clics bajos): gonzalopedrosa.cl

Cada entrada registra la URL, la consulta, las métricas de antes (Search Console, `sc-domain:gonzalopedrosa.cl`), el cambio, la fecha y la fecha de medición (+14 días). No se tocan `/ads`, `/sitelink` ni las páginas locales de Chillán.

## 2027-01-01 — CTR TEPT y cuánto dura un duelo (medir 2027-01-15)

Modelo: claude-opus-5-6 vía Orca. Baseline GSC 28d 2026-12-03..30.

| URL | Query | Impr | Clics | CTR | Pos | Cambio |
|---|---|---|---|---|---|---|
| /guias/que-es-el-tept | que es tpt enfermedad (0/6 p1) | 229 | 1 | 0,44 % | 12,3 | title + meta |
| /preguntas/cuanto-dura-un-duelo | cuanto dura un duelo (0/1 p72) | 36 | 0 | 0 % | 10,5 | meta |

## 2026-12-25 — Seguimiento CTR (baseline GSC 28d: 2026-11-26..2026-12-23)

| URL | Cambio | Clics | Impr | CTR | Pos | Revisión |
|---|---|---|---|---|---|---|
| `/guias/como-elegir-psicologo-online` | title + description | 0 | 63 | 0.0% | 14.1 | 2027-01-22 |
| `/guias/comunicacion-en-pareja` | title + description | 0 | 33 | 0.0% | 7.8 | 2027-01-22 |
| `/preguntas/cada-cuanto-ir-al-psicologo` | +2 secciones, +2 FAQs (sin cambio de snippet) | 2 | 149 | 1.3% | 11.1 | 2027-01-22 |

### Detalle

- **`/guias/como-elegir-psicologo-online`**
  - Title nuevo: «Psicólogo online en Chile: cómo elegir y qué revisar» (52).
  - Description nueva: 144 caracteres.
  - Queries a vigilar: `psicologo online` (0/18, p19.4) y `hora psicologo online` (0/8, p10.4).
  - Éxito esperado: primeros clics y CTR > 0% con posición estable o mejor.
- **`/guias/comunicacion-en-pareja`**
  - Title nuevo: «Comunicación en pareja: cómo salir de la misma pelea» (52).
  - Description nueva: 151 caracteres, sin el cierre «no para reservar hora».
  - Tendencia 14d: 8 → 25 impr.
  - Éxito esperado: CTR > 0% manteniendo posición en el top 10.
- **`/preguntas/cada-cuanto-ir-al-psicologo`**
  - Boost de contenido, no prueba de snippet.
  - Queries a vigilar: `cada cuánto se va al psicólogo` (p28.5), `cada cuanto ir al psicologo` (p21.5) y `cada cuanto es recomendable ir al psicologo` (p11.0).
  - Éxito esperado: mejora de posición media en estas variantes.

### Notas

- Las fechas de fin de año (24-31 dic) pueden bajar las impresiones. Compara contra el mismo número de días y no saques conclusiones antes de la revisión de 28 días.

## 2026-12-23 — Lote CTR (title/meta) · modelo claude-opus-5-5

**Fecha del cambio:** 2026-12-23 · **Medir:** 2027-01-06 (14 d) · **Ventana base:** 28 d (2026-11-25..2026-12-22)

| URL | Consulta objetivo | Impr | Clics | CTR | Pos antes | Cambio |
|---|---|---:|---:|---:|---:|---|
| /preguntas/que-es-la-erp-para-el-toc | «terapia erp» (0/7, p8.9) · «erp psicologia» (0/8, p22.2) | 106 | 0 | 0,0 % | 10.2 | Title «Terapia ERP para el TOC: qué es y cómo funciona» → «Terapia ERP: qué es en psicología y cómo se aplica al TOC»; meta → «En psicología, ERP es exposición con prevención de respuesta: te acercas a lo que dispara la obsesión sin hacer el ritual. Cómo se aplica al TOC y qué no es.» H1 sin cambios. 2.ª iteración (anterior: 08/11). |
| /guias/terapia-online-es-segura | «¿es segura y confidencial la terapia psicológica por videollamada?» (0/22, p9.8) | 29 | 0 | 0,0 % | 9.6 | Title «¿Es segura la terapia online? Confidencialidad y límites» → «Terapia online por videollamada: ¿es segura y confidencial?»; meta → «Cuándo la terapia psicológica por videollamada es segura y confidencial: secreto profesional, grabaciones, registros, desventajas y qué hacer ante una crisis.» H1 sin cambios (fijado como literal). |

**Notas:** ambas URLs quedan congeladas hasta 2026-12-30. /guias/que-es-el-tept no entra en este lote: su cambio del mismo día es de contenido, no de snippet, y no se mide como CTR.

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


## 2026-11-23 — Lote 2026-11-23: cómo funciona la terapia online y pareja con adicción al juego

Search Console (último día 2026-11-22). 90d: 76 clics / 3.770 impr / CTR 2.02 % / pos 29.2. 7d (2026-11-16..2026-11-22): 12 clics / 566 impr / CTR 2.12 % / pos 34.2 vs prev7 (2026-11-09..2026-11-15): 5 clics / 682 impr / CTR 0.73 % / pos 33.6. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. Congeladas y no tocadas: lotes 2026-11-21 (hasta 11-28), tienda #40 (hasta 11-26) y lotes 11-10 (hasta 11-24). GA4: conector sigue pidiendo reautenticación. Medir el 2026-12-07.

### `/preguntas/como-funciona-la-terapia-psicologica-online`

Antes — 28d (2026-10-26..2026-11-22): 0 clics / 134 impr / CTR 0.00 % / pos 31.0; 7d 0/8 vs prev7 0/7. Consultas: «terapia online» 0 clics/22 impr, pos 26.4; «terapia online chile» 0 clics/13 impr, pos 17.9; «¿cómo es una sesión de psicología online?» 0 clics/12 impr, pos 29.6; «psicoterapia online» 0 clics/10 impr, pos 42.8.
Consulta objetivo: «¿cómo funciona la terapia psicológica online?». Title `Cómo funciona la terapia psicológica online, semana a semana` → `Cómo funciona la terapia psicológica online`. Meta → «Cómo funciona la terapia online en Chile por videollamada: coordinas una hora, recibes un enlace, te conectas desde un lugar privado y sigues cada semana.». H1: igual. Motivo: El title superaba los 45 caracteres y se truncaba con la marca. Ahora calza exacto con la consulta mejor posicionada. La meta suma «terapia online chile» y «videollamada». La primera frase responde directo en lugar de describir la página.
Modelo: claude-opus-5-5. Aplicado 2026-11-23. Medir 2026-12-07 (14 d).

### `/preguntas/pareja-con-adiccion-al-juego`

Antes — 28d (2026-10-26..2026-11-22): 4 clics / 165 impr / CTR 2.42 % / pos 7.4; 7d 1/21 vs prev7 0/30. Consultas: (anonimizadas).
Consulta objetivo: «pareja con adicción al juego / ludopatía (sin consultas visibles)». Title `Pareja con ludopatía: qué hacer y cómo protegerte` → `Pareja con ludopatía: qué hacer y cuidarte`. Meta → «Qué hacer si tu pareja tiene adicción al juego: proteger la plata compartida, hablar con hechos y buscar apoyo para ti, sin hacer su tratamiento.». H1: igual. Motivo: El title tenía 49 caracteres y se truncaba con el sufijo de marca. Ahora queda en 42 con el mismo mensaje. La meta se mantiene.
Modelo: claude-opus-5-5. Aplicado 2026-11-23. Medir 2026-12-07 (14 d).

No aplicado: `/guias/terapia-online-o-presencial` — El title (44 caracteres) y la meta ya calzan con las consultas «online o presencial», «cuál es mejor» y «diferencias». Además, el último cambio fue el 15/11, hace solo 8 días, y la página está en posición ~38, donde el CTR depende del ranking y no del snippet. Conviene esperar datos antes de volver a tocarla.


### Test CTR Opus 5.5 — medición 14 d (2026-11-23)

Antes 2026-10-24..2026-11-06 vs después 2026-11-09..2026-11-22 (GSC dataState all; el 22/11 puede no estar final: provisional). Total del sitio (7 URLs): 1/423 (CTR 0.24 %) → 0/329 (CTR 0.00 %). Sin control A/B: no es causal. Las páginas se descongelan. Re-medición 28 d en la primera corrida desde 2026-12-06.

| URL | Var. | Antes (clics/impr, CTR, pos) | Después | Veredicto |
|---|---|---|---|---|
| `/preguntas/que-es-la-erp-para-el-toc` | A | 0/56, 0.00 %, 7.0 | 0/13, 0.00 %, 25.0 | sin datos suficientes |
| `/preguntas/que-hace-un-especialista-en-estres-postraumatico` | A | 0/55, 0.00 %, 14.9 | 0/28, 0.00 %, 18.9 | sin datos suficientes |
| `/preguntas/como-funciona-la-terapia-psicologica-online` | A | 0/147, 0.00 %, 33.5 | 0/15, 0.00 %, 14.7 | sin datos suficientes |
| `/guias/psicologo-o-psiquiatra` | A | 0/52, 0.00 %, 36.2 | 0/92, 0.00 %, 34.2 | sin datos suficientes |
| `/guias/como-elegir-psicologo-online` | A | 0/30, 0.00 %, 29.1 | 0/130, 0.00 %, 28.6 | sin datos suficientes |
| `/preguntas/reembolso-isapre-terapia-online` | B | 0/16, 0.00 %, 14.1 | 0/16, 0.00 %, 14.6 | sin datos suficientes |
| `/preguntas/la-terapia-online-funciona` | B | 1/67, 1.49 %, 35.1 | 0/35, 0.00 %, 59.4 | sin datos suficientes |

Volumen insuficiente y posiciones > 25 en casi todas: el cambio de ranking domina sobre el snippet. No se revierte nada.

### Medición vencida (cambios 2026-11-09, medir 11-23)

- `/preguntas/que-es-el-apego-ansioso` (cambio 11-09): antes 2026-10-27..2026-11-08 0/65 CTR 0.0 % pos 53.0 → después 2026-11-10..2026-11-22 0/29 CTR 0.0 % pos 53.6. Posición ~53 en ambos períodos: es un tema de posición, no de snippet.


## 2026-11-21 — Lote 2026-11-21 (CTR): snippet de cada cuánto ir al psicólogo

Search Console (último día 2026-11-20). 90d: 76 clics / 3.627 impr / CTR 2.1 % / pos 28.8. 7d (2026-11-14..2026-11-20): 12 clics / 584 impr / CTR 2.05 % / pos 34.6 vs prev7 (2026-11-07..2026-11-13): 7 clics / 695 impr / CTR 1.01 % / pos 32.3. Copy: claude-sonnet-5-5 vía API de Anthropic, revisado y aplicado por Grok Bot. Congeladas y no tocadas: test Opus 11-08 (se mide desde 2026-11-22) y lotes 11-09 en adelante. GA4: conector sigue pidiendo reautenticación. Medir el 2026-12-05.

### `/preguntas/cada-cuanto-ir-al-psicologo`

Antes — 28d (2026-10-24..2026-11-20): 0 clics / 116 impr / CTR 0.00 % / pos 10.3; 7d 0/29 vs prev7 0/21. Consultas: «cada cuanto ir al psicologo» 0 clics/14 impr, pos 21.1; «cada cuanto son las citas con el psicologo» 0 clics/3 impr, pos 12.0; «cada cuánto se va al psicólogo» 0 clics/2 impr, pos 20.0; «cuando ir al psicologo» 0 clics/2 impr, pos 23.0.
Consulta objetivo: «cada cuanto ir al psicologo». Title `¿Cada cuánto ir al psicólogo? Frecuencia de las citas` → `¿Cada cuánto ir al psicólogo? Cómo decidirlo`. Meta → «¿Cada cuánto se va al psicólogo? Al inicio suele ser una vez por semana y después se puede espaciar. Qué considerar para decidir el ritmo en tu caso.». H1: ¿Cada cuánto ir al psicólogo?. Motivo: El title anterior tenía 53 caracteres y se cortaba (límite 45 por el sufijo de marca). El nuevo mide 44 y cambia el enfoque a 'cómo decidirlo'. La meta abre con la variante 'cada cuánto se va al psicólogo' y mantiene el dato existente de una vez por semana al inicio.
Modelo: claude-sonnet-5-5. Aplicado 2026-11-21. Medir 2026-12-05 (14 d).


### Medición vencida (cambios 2026-11-07, medir 11-21)

- `/preguntas/sintomas-fisicos-de-la-ansiedad` (cambio 11-07): antes 2026-10-24..2026-11-06 0/280 CTR 0.0 % pos 27.5 → después 2026-11-07..2026-11-20 0/93 CTR 0.0 % pos 64.7. Cae por posición (27,5 → 64,7), no por snippet: no se toca el snippet; revisar contenido/competencia más adelante.
- `/preguntas/cada-cuanto-ir-al-psicologo` (cambio 11-07): antes 2026-10-24..2026-11-06 0/66 CTR 0.0 % pos 9.8 → después 2026-11-07..2026-11-20 0/50 CTR 0.0 % pos 11.0. Sin clics en ambos períodos: reintento hoy con Sonnet.

Sin páginas Chillán editadas. `/ads` y `/sitelink` intactos.

## 2026-11-17 — Lote 2026-11-17 (CTR): snippet del hub terapia online

Search Console (último día 2026-11-16). 90d: 73 clics / 3.328 impr / CTR 2.19 % / pos 28.3. 7d (2026-11-10..2026-11-16): 9 clics / 650 impr / CTR 1.38 % / pos 33.5 vs prev7 (2026-11-03..2026-11-09): 12 clics / 783 impr / CTR 1.53 % / pos 31.0. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. Congeladas y no tocadas: test Opus 11-08 (hasta 2026-11-22), lotes 11-04 (hasta 11-18), 11-07 (11-21), 11-09/11-10 (11-23/24), 11-13 (11-20) y 11-15 (11-22). GA4: conector sigue pidiendo reautenticación. PageSpeed: HTTP 429. Medir el 2026-12-01.

### `/terapia-online`

Antes — 28d (2026-10-20..2026-11-16): 0 clics / 52 impr / CTR 0.00 % / pos 53.5; 7d 0/10 vs prev7 0/20. Consultas: «¿cómo es una sesión de psicología online?» 0 clics/20 impr, pos 65.7; «¿cómo funciona la terapia psicológica online?» 0 clics/16 impr, pos 64.2; «psicólogo online o presencial» 0 clics/8 impr, pos 37.9; «terapia individual online» 0 clics/1 impr, pos 6.0.
Consulta objetivo: «terapia online chile». Title `Terapia online y psicoterapia online en Chile` → `Terapia online en Chile: psicólogo online`. Meta → «Terapia online en Chile con psicólogo clínico por videollamada, desde cualquier región. Qué es la psicoterapia online y qué esperar de ella.». H1: igual. Motivo: El title y la meta apuntan a «terapia online en Chile» y «psicólogo online» sin competir con la pregunta dedicada sobre cómo funciona. La meta elimina el relleno de keywords y conserva solo los datos existentes: videollamada, cualquier región y psicólogo clínico. El title cabe en 60 caracteres aun si el layout agrega un sufijo de marca de unos 18 caracteres.
Aplicado 2026-11-17. Medir 2026-12-01 (14 d).

Sin páginas Chillán editadas. Sin pedidos de indexación Chillán. `/ads` y `/sitelink` intactos. El hub deja de competir por «¿cómo es una sesión de psicología online?» (canibalización con `/preguntas/como-funciona-la-terapia-psicologica-online`, que ya está enlazada desde el hub).

## 2026-11-15 — Lote 2026-11-15 (CTR): título de la guía terapia online o presencial

Search Console (último día 2026-11-14). 90d: 67 clics / 3.150 impr / CTR 2.13 % / pos 27.7. 7d (2026-11-08..2026-11-14): 7 clics / 672 impr / CTR 1.04 % / pos 33.2 vs prev7 (2026-11-01..2026-11-07): 10 clics / 974 impr / CTR 1.03 % / pos 27.0. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. Congeladas y no tocadas: test Opus 11-08 (hasta 2026-11-22), lotes 11-04/11-07/11-09/11-10 y lo editado el 11-13 (hasta 2026-11-20). GA4: conector sigue pidiendo reautenticación. PageSpeed: HTTP 429 (cuota). Medir el 2026-11-29.

### `/guias/terapia-online-o-presencial`

Antes — 28d (2026-10-18..2026-11-14): 0 clics / 101 impr / CTR 0.00 % / pos 38.5; 7d 0/56 vs prev7 0/45. Consultas: «psicólogo online o presencial» 0 clics/13 impr, pos 40.2; «terapia presencial vs online» 0 clics/11 impr, pos 39.9; «¿es mejor la terapia online o presencial?» 0 clics/11 impr, pos 32.3; «diferencias entre terapia online y presencial» 0 clics/10 impr, pos 30.3.
Consulta objetivo: «¿es mejor la terapia online o presencial?». Title `Terapia online o presencial: cómo elegir el formato` → `Terapia online o presencial: ¿cuál es mejor?`. Meta → «Diferencias entre terapia online y presencial y cómo elegir: lugar privado, tiempos, horarios, motivo de consulta y qué cambia en cada formato.». H1: Terapia online o presencial: ¿cuál es mejor? (misma constante title). Motivo: El title (44 caracteres) toma la pregunta que más se repite en las consultas («¿es mejor…?», «¿qué es mejor…?»). La meta abre con la consulta literal «diferencias entre terapia online y presencial» y conserva los criterios que ya existían, sin afirmar nada sobre efectividad.
Aplicado 2026-11-15. Medir 2026-11-29 (14 d).

No aplicado: `/psicologo-cognitivo-conductual-chillan` — El title ya contiene literalmente la única consulta visible («psicólogo cognitivo conductual»). La página está en posición 8 con muy pocas impresiones y la meta actual (152 caracteres) ya es clara, así que no hay una mejora evidente que justifique tocar el snippet.

Sin páginas Chillán editadas (Opus descartó otra vez /psicologo-cognitivo-conductual-chillan). Sin pedidos de indexación Chillán. `/ads` y `/sitelink` intactos. `src/lib/published-guides.ts` conserva el título viejo como etiqueta del índice.

## 2026-11-13 — Lote 2026-11-13 (CTR)

Search Console (último día 2026-11-12). 90d: 65 clics / 2.985 impr / CTR 2.18 % / pos 27.0. 7d (2026-11-06..2026-11-12): 7 clics / 694 impr / CTR 1.01 % / pos 30.5 vs prev7 (2026-10-30..2026-11-05): 10 clics / 924 impr / CTR 1.08 % / pos 26.2. Copy: claude-opus-5-5 (effort high) vía API de Anthropic, revisado y aplicado por Grok Bot. Congeladas y no tocadas: test Opus 11-08 (hasta 2026-11-22) y todo lo editado el 11-04/11-07/11-09/11-10 (ver freeze del run). GA4: conector pide reautenticación. PageSpeed: HTTP 429 (cuota). Medir el 2026-11-27.

### `/preguntas/por-que-la-mente-no-para`

Antes — 28d (2026-10-16..2026-11-12): 0 clics / 12 impr / CTR 0.00 % / pos 6.8; 7d 0/4 vs prev7 0/7. Consultas: .
Consulta objetivo: «(sin consultas visibles en GSC; se usa la frase del title/H1 «mente no para de pensar»)». Title `Por qué la mente no para de pensar` → `Por qué la mente no para de pensar`. Meta → «Si tu mente no para de pensar, puede ser rumiación: dar vueltas al mismo tema sin llegar a una acción. Mira qué la echa a andar y qué la empeora.». H1: igual. Motivo: El title ya es corto y claro, y sin consultas no hay base para cambiarlo. La meta ahora repite la frase del title y da la respuesta directa del texto (rumiación = vueltas sin acción) en 144 caracteres.
Aplicado 2026-11-13. Medir 2026-11-27 (14 d).

## 2026-11-04 (medir el 2026-11-18)

Métricas de antes: 7 días = 2026-10-27..2026-11-02; 90 días = 2026-08-05..2026-11-02. Search Console anonimiza las consultas de estas dos páginas: con ≥3 impresiones no aparece ninguna.

| URL | Consulta objetivo | Antes 7d (clics/impr/CTR/pos) | Antes 90d | Title antes → después | Description antes → después | H1 |
|---|---|---|---|---|---|---|
| /preguntas/pareja-con-adiccion-al-juego | pareja con ludopatía / pareja con adicción al juego | 0/51/0 %/7,6 (prev7 1/34) | 1/85/1,2 %/7,5 | «¿Qué hacer si tu pareja tiene ludopatía?» → «Pareja con ludopatía: qué hacer y cómo protegerte» | «Protege la plata compartida, habla con hechos y busca apoyo para ti. No puedes hacer el tratamiento por la otra persona.» → «Qué hacer si tu pareja tiene adicción al juego: proteger la plata compartida, hablar con hechos y buscar apoyo para ti, sin hacer su tratamiento.» | sin cambio («¿Qué hacer si tu pareja tiene adicción al juego?») |
| /preguntas/cuanto-dura-un-duelo | cuánto dura un duelo | 1/20/5 %/12,2 (prev7 0/5, pos 40,2) | 1/25/4 %/17,8 | «¿Cuánto dura un duelo normal?» → «¿Cuánto dura un duelo? No hay un plazo único» | «El duelo no tiene una fecha de término. El dolor cambia de forma y puede volver. Cuándo conviene pedir una evaluación.» → «No hay un plazo único: el dolor cambia y vuelve en olas. Qué umbrales usan el DSM-5-TR y la CIE-11, y cuándo conviene pedir una evaluación.» | sin cambio |

### Propuestas fechadas 2026-11-04 — APLICADAS el 2026-11-07

- /preguntas/sintomas-fisicos-de-la-ansiedad: 7d 0/229, CTR 0 %, pos 21,6 (90d 0/239).
  - Consultas: «ataques de ansiedad síntomas físicos» 0/10 (pos 5,7); «síntomas de la ansiedad en el cuerpo» 0/9 (pos 7,2); «sintomas de ansiedad» 0/9 (pos 8,6); «ataque de panico boca seca» 0/7 (pos 4,6); «síntomas físicos de la ansiedad» 0/6 (pos 4,7).
  - Title: «Síntomas físicos de la ansiedad: cuáles son y cuándo» → «Síntomas físicos de la ansiedad en el cuerpo».
  - H1: «Síntomas físicos de la ansiedad» → «Síntomas físicos de la ansiedad: qué se siente en el cuerpo».
  - Description: → «Palpitaciones, falta de aire, sudor, boca seca o tensión: qué se siente en el cuerpo con ansiedad y cuándo un síntoma pide evaluación médica.» (141). Antes de aplicar, verificar que el texto de la ficha mencione sudor y boca seca.
- /preguntas/cada-cuanto-ir-al-psicologo: 7d 0/37, pos 9,3 (90d 0/48).
  - Title: «¿Cada cuánto ir al psicólogo? Una vez por semana» → «¿Cada cuánto ir al psicólogo? Frecuencia de las citas».
  - Description: → «Al inicio suele ser una vez por semana y después se puede espaciar. Qué considerar para definir la frecuencia y cuándo conviene ajustarla.» (138).
  - H1: sin cambio.

## 2026-11-07 (medir el 2026-11-21)

Métricas de antes: 7 días = 2026-10-31..2026-11-06; 90 días según GSC del run. Search Console anonimiza muchas consultas.

| URL | Consulta objetivo | Antes 7d (clics/impr/CTR/pos) | Title antes → después | Description / H1 | Notas |
|---|---|---|---|---|---|
| /preguntas/sintomas-fisicos-de-la-ansiedad | síntomas físicos de la ansiedad / ataques de ansiedad síntomas físicos | 0/283/0 %/27,6 (90d similar) | «Síntomas físicos de la ansiedad: cuáles son y cuándo» → «Síntomas físicos de la ansiedad en el cuerpo» | H1 → «…: qué se siente en el cuerpo». Desc menciona palpitaciones, falta de aire, sudor, boca seca o tensión (el cuerpo ya citaba sudor y boca seca vía NICE). | Propuesta 11-04 aplicada |
| /preguntas/cada-cuanto-ir-al-psicologo | cada cuánto ir al psicólogo | 0/68/0 %/9,7 | «¿Cada cuánto ir al psicólogo? Una vez por semana» → «¿Cada cuánto ir al psicólogo? Frecuencia de las citas» | H1 sin cambio. Desc: semanal al inicio y luego espaciar. | Propuesta 11-04 aplicada |

También el 2026-11-07: enlaces internos del hub `/terapia-online` y del índice `/guias` a las guías `/guias/como-elegir-psicologo-online` (31-oct), `/guias/terapia-online-es-segura` (1-nov) y `/guias/terapia-online-o-presencial` (2-nov); las tres entram en `PUBLISHED_GUIDES`. Cannib «terapia online»: se refuerza `/preguntas/como-funciona-la-terapia-psicologica-online` con enlaces; title sin cambio (pos profunda, CTR 0). Prior CTR de pareja/duelo sigue midiendo el **2026-11-18**.

## 2026-11-08 — CTR test Opus 5.5 (medir el 2026-11-22)

Solo title y meta description (H1 sin cambio). No se tocan `/ads`, `/sitelink` ni fichas locales de Chillán. Baseline del draft aprobado (métricas de página). Consulta objetivo: la query con más impresiones documentada para esa URL.

| URL | Consulta objetivo | Antes (clics/impr/CTR/pos) | Title antes → después | Description antes → después | H1 |
|---|---|---|---|---|---|
| /preguntas/que-es-la-erp-para-el-toc | terapia erp | 0/57/0 %/6,96 | «Terapia ERP para el TOC: qué es y cómo se practica» → «Terapia ERP para el TOC: qué es y cómo funciona» | «La terapia ERP, o ERP terapia, es exposición con prevención de respuesta para el TOC. Te acercas al miedo y no haces el ritual. Sin un plan para hacerla sola.» → «La ERP (o EPR) es exposición con prevención de respuesta: te acercas a lo que dispara la obsesión sin hacer el ritual. Qué no es y errores comunes.» | sin cambio («¿Qué es la terapia ERP para el TOC?») |
| /preguntas/que-hace-un-especialista-en-estres-postraumatico | especialista en tept | 0/55/0 %/14,85 | «Especialista en TEPT y estrés postraumático: qué evalúa» → «¿Qué hace un especialista en estrés postraumático?» | «Un especialista en TEPT, o en estrés postraumático, evalúa si el recuerdo sigue activo. No es un directorio. Qué mira y qué terapias se nombran.» → «Qué mira un especialista en TEPT: si el recuerdo sigue activo, la evitación y la alerta. Qué terapias nombra la OMS. Guía informativa, no un directorio.» | sin cambio («¿Qué hace un especialista en TEPT?») |

## 2026-11-08 — CTR test Opus 5.5 batch 2 (medir el 2026-11-22)

Solo title y meta description (H1 sin cambio). No se tocan `/ads`, `/sitelink` ni fichas locales de Chillán. Baseline del draft batch 2.

| URL | Consulta objetivo | Antes (clics/impr/CTR/pos) | Title antes → después | Description antes → después | H1 |
|---|---|---|---|---|---|
| /preguntas/como-funciona-la-terapia-psicologica-online | cómo funciona la terapia psicológica online | 0/153/0 %/33,83 | «¿Cómo funciona la terapia psicológica online? El proceso» → «Cómo funciona la terapia psicológica online, semana a semana» | «Cómo funciona la terapia psicológica online: el proceso entre semanas, con hora y continuidad. El mapa de la psicoterapia online está en otra página.» → «Por videollamada: coordinas una hora, te conectas en un lugar privado y retomas el mismo hilo la semana siguiente. Qué pide el formato y sus límites.» | sin cambio («¿Cómo funciona la terapia psicológica online?») |
| /guias/psicologo-o-psiquiatra | psiquiatra despues de psicologo / psiquiatra terapia | 0/60/0 %/38,18 | «Psicólogo o psiquiatra: diferencia y quién hace terapia» → «Psicólogo o psiquiatra: diferencia, terapia y quién receta» | «Psicólogo o psiquiatra no es lo mismo: el psiquiatra es médico y puede recetar. El psicólogo no indica fármacos. Algunos psiquiatras también hacen terapia.» → «El psiquiatra es médico y puede recetar; el psicólogo hace psicoterapia y no indica fármacos. Cuándo conviene sumar a un psiquiatra y si hace terapia.» | sin cambio |
| /guias/como-elegir-psicologo-online | cómo elegir psicólogo online | 0/30/0 %/29,07 | «Cómo elegir psicólogo online en Chile» → «Cómo elegir psicólogo online en Chile: qué revisar» | «Cómo verificar que un psicólogo online está habilitado en Chile, qué preguntar antes de la primera sesión, privacidad, plataforma y señales de alerta.» → «Verifica la habilitación en el registro de la Superintendencia de Salud, qué preguntar antes de la primera hora, privacidad y cuándo no conviene online.» | sin cambio |
| /preguntas/reembolso-isapre-terapia-online | reembolso isapre | 0/16/0 %/14,06 | «Psicólogo con reembolso Isapre: terapia online en Chile» → «¿Cómo funciona el reembolso Isapre en la terapia online?» | «Psicólogo con reembolso Isapre: en la terapia online la boleta se emite el mismo día y no hay convenio directo. El porcentaje lo define tu plan, no esta página.» → «Con la boleta de honorarios, sin convenio directo: sirve para videollamada y sala. El porcentaje y el tope los define tu plan; confírmalos en tu Isapre.» | sin cambio («¿Cómo funciona el reembolso Isapre en la terapia online?») |
| /preguntas/la-terapia-online-funciona | desventajas de la terapia online | 1/71/1,41 %/34,86 | «¿La terapia online funciona? Evidencia y límites» → «¿La terapia online funciona? Evidencia y cuándo queda corta» | «¿La terapia online funciona? En una revisión, la videollamada no quedó por debajo de la sala en síntomas. No hay un porcentaje único y no cubre una urgencia.» → «Qué dice una revisión de estudios sobre psicoterapia por videollamada, qué no dice y cuándo queda corta: urgencias, falta de privacidad o mala conexión.» | sin cambio («¿La terapia online funciona?») |

## 2026-11-09 — apego ansioso: síntomas y cómo saber (medir el 2026-11-23)

- URL: https://www.gonzalopedrosa.cl/preguntas/que-es-el-apego-ansioso
- Consultas y métricas antes (GSC 28d, 2026-10-12..2026-11-08): página 0 clics / 81 impr / pos 49,1; «apego ansioso» 0/38 pos 21,0 (7d 13 vs prev7 17); «síntomas de apego ansioso» 0/15 pos 81,6 (7d 13 vs prev7 2, crece); «cómo saber si tengo apego ansioso» 0/11 pos 75,5 (7d 6 vs 5); «apego ansioso síntomas» 0/8 pos 72,2; «características del apego ansioso» 1 impr.
- title antes: «Apego ansioso: qué es, señales y características» → después: «Apego ansioso: señales, síntomas y cómo reconocerlo».
- h1 antes: «¿Qué es el apego ansioso?» → después: «¿Qué es el apego ansioso y cuáles son sus señales?».
- description antes: «El apego ansioso es la alarma rápida si alguien que te importa se aleja. Buscas confirmación y un silencio se vuelve prueba. No es una enfermedad.» → después: «Apego ansioso: señales como revisar el celular o necesitar confirmación. Mira cómo saber si tienes apego ansioso y qué hacer, sin diagnosticarte.»
- Nueva sección «Cómo saber si tienes apego ansioso» después de «Cómo se nota en el día»: 2 párrafos + 6 señales observables (una viñeta reescrita por Grok Bot en revisión); aclara que «síntomas» no es diagnóstico DSM/CIE, que un test en internet no reemplaza una conversación con un profesional y que si hay control, humillación o miedo el foco es protegerse; enlace a /guias/estilos-de-apego.
- Nueva FAQ «¿Cuáles son los síntomas del apego ansioso?» como segunda pregunta.
- updated: 2026-11-09.
- Fecha de medición: 2026-11-23. Modelo: DeepSeek V4.1 Flash (gen-1794227304-rgRtzpVOlIF0jBjfBcpR), revisado por Grok Bot. lastModified en organic-routes 2026-11-09.

## 2026-11-10 (medir el 2026-11-24)

Métricas de antes: Search Console `sc-domain:gonzalopedrosa.cl`, 28d = 2026-10-13..2026-11-09 (último día completo 2026-11-09). 7d = 2026-11-03..2026-11-09 vs prev7 2026-10-27..2026-11-02. Sin página nueva: el brief no documenta un gap real de consulta. `/ads` y `/sitelink` no se tocaron. En Chillán, solo snippet.

| URL | Consulta objetivo | Antes 28d (clics/impr/CTR/pos) | Antes 7d | Title antes → después | Description / H1 | Cambio |
|---|---|---|---|---|---|---|
| /guias/familiar-con-problema-de-alcohol | familiar con problema de alcohol (consultas anonimizadas) | 0/32/0,00 %/7,2 | 0/19 vs 0/13 | «Familiar con problema de alcohol: señales y qué hacer» → «Familiar con problema de alcohol: qué hacer y qué no» | H1 «Cómo reconocer un problema con el alcohol y ayudar a un familiar» → «Qué hacer si un familiar tiene un problema con el alcohol». Desc: «Qué hacer si un familiar bebe de más: señales que se ven desde afuera, cómo hablarle en sobrio y qué no ayuda: pagar, esconder o vigilar. No diagnostica.» (153). Lead reescrito en el mismo sentido. | Title 11-03 vencido; 0 CTR en pos 7,2 |
| /terapia-de-pareja-chillan | terapia de pareja chillan (0/15 pos 10,5) | 0/89/0,00 %/9,5 | 0/26 vs 0/39 | sin cambio («Terapia de pareja en Chillán: qué es y cómo funciona») | H1 sin cambio. Desc «La terapia de pareja es un espacio para los dos: se mira el ciclo de la pelea, los celos o la distancia, sin tomar bandos. En Chillán, también si están casados.» → «Terapia de pareja en Chillán: espacio para los dos, sin tomar bandos. Se mira el ciclo de la pelea, los celos o la distancia, también si están casados.» (151) | Solo snippet; no expandir; no pedir indexación |
| /tratamiento-toc-chillan | erp psicologia (0/4 pos 17,8) / terapia erp toc | 0/29/0,00 %/7,2 | 0/5 vs 0/8 | sin cambio («Terapia ERP para el TOC: qué es y cómo se practica») | H1 sin cambio. Desc «Terapia ERP para el TOC, también llamada ERP TOC: te acercas al disparador y no haces el ritual. Se practica en Chillán u online, sin un plazo de sesiones.» → «Terapia ERP para el TOC en Chillán: te acercas al disparador y no haces el ritual. También se llama EPR o ERP TOC. Presencial u online, sin un plazo fijo.» (154) | Solo snippet; no expandir; no pedir indexación |

Fecha de cambio: 2026-11-10. Fecha de medición: ~2026-11-24.

## 2026-12-28 — Corrida combinada (Claude Opus 5.6 vía Orca, effort high)

### Bloque A — CTR (propuestas diferidas por congelamiento)
- `/guias/familiar-con-ludopatia`: modificada el 2026-12-21 (#51, medición CTR 14 d abierta hasta 2027-01-04) → diferida.
- `/preguntas/cuanto-dura-un-duelo`: reforzada el 2026-12-22 (#52, congelada 7 d hasta 2026-12-29) → diferida al 2026-12-30.

### Bloque B — Contenido
- **CREATE:** omitido (todas las queries candidatas ya tienen URL propia).
- **BOOST `/preguntas/pareja-con-adiccion-al-juego`** (`src/app/preguntas/_content/guides.ts`): 28d 3/195 (1,54 %, p7,0; 7d 74 vs p7 41, +80 %). Se agregaron 2 secciones («Comportamiento de un ludópata con su pareja: qué se suele ver» y «Cuando el problema ya no es solo el juego») y 2 FAQs nuevas. Sin cambios en title/meta/H1. `updated: 2026-12-28`. Congelada hasta 2027-01-04; medir 2027-01-11.
- **ADJUST:** enlace interno desde `/preguntas/la-terapia-online-funciona` hacia `/preguntas/como-funciona-la-terapia-psicologica-online` para consolidar el clúster online.
- `/ads/*` y `/sitelink/*` sin tocar.

