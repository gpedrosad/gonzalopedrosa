/**
 * Guías y preguntas informativas. No describen una oferta de sesión.
 * Las cifras solo aparecen cuando tienen una fuente pública citada en la página.
 */

export const INFORMATIONAL_UPDATED = "2026-10-17";

export const PORTRAIT_ALT = "Retrato de Gonzalo Pedrosa, psicólogo clínico";

export const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: PORTRAIT_ALT,
} as const;

const MINSAL_4141 = {
  label: "Ministerio de Salud de Chile: línea *4141",
  href: "https://www.minsal.cl/linea-de-atencion-4141-no-estas-solo-no-estas-sola/",
};

const SALUD_RESPONDE = {
  label: "Salud Responde: preguntas frecuentes del servicio",
  href: "https://saludresponde.minsal.cl/preguntas-frecuentes-de-nuestro-servicio/",
};

const DIPRECE_ANSIEDAD = {
  label: "DIPRECE, MINSAL: descripción del trastorno ansioso",
  href: "https://diprece.minsal.cl/temas-de-salud/orden-alfabetico/guias-clinicas-no-ges/guias-clinicas-no-ges-salud-mental/trastorno-ansioso/descripcion-y-epidemiologia/",
};

const OMS_BURNOUT = {
  label: "Organización Mundial de la Salud: el burnout como fenómeno ocupacional",
  href: "https://www.who.int/news/item/28-05-2019-burn-out-an-occupational-phenomenon-international-classification-of-diseases",
};

const NICE_ANSIEDAD = {
  label: "NICE: guía CG113 sobre ansiedad generalizada y pánico",
  href: "https://www.nice.org.uk/guidance/cg113",
};

const NICE_ALCOHOL = {
  label: "NICE: guía CG115 sobre trastornos por consumo de alcohol",
  href: "https://www.nice.org.uk/guidance/cg115",
};

const OMS_ALCOHOL = {
  label: "Organización Mundial de la Salud: hoja informativa sobre el alcohol",
  href: "https://www.who.int/news-room/fact-sheets/detail/alcohol",
};

const OMS_DEPRESION = {
  label: "Organización Mundial de la Salud: hoja informativa sobre la depresión",
  href: "https://www.who.int/news-room/fact-sheets/detail/depression",
};

const NICE_TOC = {
  label: "NICE: guía CG31 sobre trastorno obsesivo-compulsivo",
  href: "https://www.nice.org.uk/guidance/cg31",
};

const OMS_ESTRES = {
  label: "OMS: guía de manejo de condiciones relacionadas con el estrés",
  href: "https://www.who.int/publications/i/item/9789241505406",
};

const APA_APEGO = {
  label: "American Psychological Association: attachment",
  href: "https://www.apa.org/topics/attachment",
};

const NHS_SUENO = {
  label: "NHS: hábitos para dormir mejor",
  href: "https://www.nhs.uk/every-mind-matters/mental-health-issues/sleep/",
};

const NHS_AUTOESTIMA = {
  label: "NHS: ideas para una autoestima más amable",
  href: "https://www.nhs.uk/mental-health/self-help/tips-and-support/raise-low-self-esteem/",
};

export type InfoSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type InfoLink = {
  href: string;
  label: string;
};

export type InfoSource = {
  label: string;
  href: string;
};

export type InfoPage = {
  cluster: "guias" | "preguntas";
  slug: string;
  /** Fecha de esta ficha. Si falta, se usa INFORMATIONAL_UPDATED. */
  updated?: string;
  navLabel: string;
  /** Si está, la miga sube a esa ficha en vez del índice de guías o preguntas. */
  crumbParent?: { label: string; href: string };
  title: string;
  h1: string;
  description: string;
  answer: string;
  sections: InfoSection[];
  faqs: Array<{ question: string; answer: string }>;
  related: InfoLink[];
  product?: {
    href: string;
    label: string;
    note: string;
  };
  safety?: string;
  sources: InfoSource[];
};

export const GUIDE_HUB = {
  path: "/guias",
  title: "Guías de salud mental para entender lo que te pasa",
  h1: "Guías para cuidar la salud mental",
  description:
    "Lecturas sobre duelo, pareja, alcohol, ansiedad, TEPT, EMDR, apego, burnout y sueño: qué es cada tema, cómo se nota y cuándo conviene pedir ayuda.",
};

export const QUESTION_HUB = {
  path: "/preguntas",
  title: "Preguntas sobre terapia, ansiedad, duelo y burnout",
  h1: "Preguntas frecuentes sobre terapia",
  description:
    "Respuestas breves sobre la sesión online, ansiedad, autoestima, estrés, duelo, TEPT y EMDR: qué es cada cosa, cómo se nota y cuándo consultar.",
};

const EMDR_PRODUCT = {
  href: "/emdr-autoadministrado",
  label: "Abrir el ejercicio de estimulación bilateral",
  note: "Es un recurso gratuito del sitio para malestar leve. No procesa un trauma ni reemplaza un trabajo con alguien formado en EMDR.",
};

export const INFORMATIONAL_PAGES: InfoPage[] = [
        {
    cluster: "guias",
    slug: "que-es-el-emdr",
    updated: "2026-10-28",
    navLabel: "Qué es el EMDR",
    title: "Qué es el EMDR en psicología: fases y para qué se usa",
    h1: "Qué es el EMDR",
    description:
      "Qué es el EMDR: psicoterapia para recuerdos que siguen activos, con evaluación, preparación y cierre. El movimiento de ojos es solo una parte del método.",
    answer:
      "EMDR significa desensibilización y reprocesamiento por movimientos oculares. En psicología es una psicoterapia para recuerdos que siguen disparando miedo, vergüenza o imágenes como si estuvieran pasando ahora. La estimulación bilateral (ojos, sonidos o golpes suaves alternados) es una parte del procedimiento, no la terapia entera.",
    sections: [
      {
        heading: "Qué puedes esperar, en fases",
        paragraphs: [
          "El orden habitual tiene fases, y no parte por el peor recuerdo. Primero se revisa tu historia y si hoy estás lo bastante estable para trabajar un recuerdo. Después se acuerdan recursos para volver a sentirte en el presente. Solo entonces se elige una memoria concreta y se alterna la atención entre esa memoria y la estimulación bilateral.",
          "Al cierre se comprueba cómo quedaste y qué harás si el malestar sube en las horas siguientes. Puedes parar. Un punto que se mueve en una pantalla, solo, no es esta terapia. Saltarse la preparación y el cierre es el error más común de los ejercicios sueltos.",
        ],
        bullets: [
          "No se parte por el peor recuerdo el primer día.",
          "Puedes parar. Eso es parte del método, no una falla.",
          "Procesar no es contar el hecho con todo el detalle cada vez.",
          "Un recuerdo único y un trauma complejo no se abordan igual.",
        ],
      },
      {
        heading: "Para qué se usa, en general",
        paragraphs: [
          "Se usa en el trabajo con trauma y con el trastorno de estrés postraumático. La guía de la OMS de 2013 sobre condiciones relacionadas con el estrés incluye, para adultos con TEPT, terapias centradas en el trauma, entre ellas la cognitivo-conductual y el EMDR, cuando las aplica personal de salud capacitado. Que una guía las nombre no dice cuál te corresponde.",
          "Qué es el cuadro, distinto del método, está en [qué es el TEPT](/guias/que-es-el-tept). Qué es la marca del hecho, antes de ese nombre, está en [qué es un trauma psicológico](/preguntas/que-es-un-trauma-psicologico). Esta página se queda en la terapia EMDR.",
        ],
      },
      {
        heading: "Qué puedes hacer en este sitio",
        paragraphs: [
          "El [ejercicio de estimulación bilateral](/emdr-autoadministrado) es un recurso gratuito para emociones cotidianas o estrés leve, con instrucciones y una advertencia. Sirve para conocer la sensación del movimiento de ojos en un contexto acotado.",
          "No lo uses para reprocesar un abuso, un accidente o un TEPT por tu cuenta. Si al intentarlo aparecen imágenes que no puedes guardar, para y busca apoyo. Los límites están en [el ejercicio y la terapia](/preguntas/emdr-autoadministrado-y-terapia).",
        ],
      },
      {
        heading: "Cuándo consultar y qué no reemplaza",
        paragraphs: [
          "EMDR no es hipnosis ni te obliga a creer una versión nueva del pasado. Tampoco es el primer paso si estás en crisis, con ideas de hacerte daño, o sin un lugar seguro donde volver después.",
          "Conviene una evaluación si el recuerdo organiza la semana: vuelve en imágenes, evitas para no activarte o la alerta no baja. El nombre de la técnica no reemplaza esa evaluación. Qué hace quien mira ese recuerdo está en [qué hace un especialista en estrés postraumático](/preguntas/que-hace-un-especialista-en-estres-postraumatico). El cuadro, distinto del método, está en [qué es el TEPT](/guias/que-es-el-tept). Si la hora es por videollamada, el formato en Chile está en [terapia online](/terapia-online) y el proceso, de una semana a la otra, en [cómo funciona la terapia psicológica online](/preguntas/como-funciona-la-terapia-psicologica-online). La atención con este método en Chillán está en [terapia EMDR en Chillán](/terapia-emdr-chillan). La ficha local del cuadro es [estrés postraumático en Chillán](/estres-postraumatico-chillan).",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Qué es el EMDR?",
        answer:
          "EMDR significa desensibilización y reprocesamiento por movimientos oculares. Es una psicoterapia para recuerdos que siguen activos. La estimulación bilateral es una parte del procedimiento, no la terapia entera.",
      },
      {
        question: "¿El movimiento de ojos es lo único que importa?",
        answer:
          "No. Es un componente dentro de un procedimiento con evaluación, preparación y cierre. Un punto en la pantalla, solo, no es una terapia EMDR.",
      },
      {
        question: "¿Puedo hacerlo por videollamada?",
        answer:
          "Hay adaptaciones con estimulación visual o táctil a distancia. Que se pueda adaptar no significa que cualquier caso deba partir así. Eso se decide en una evaluación.",
      },
      {
        question: "¿Duele recordar?",
        answer:
          "Puede haber emoción intensa durante el trabajo. Por eso existe la preparación y la opción de parar. Si el recuerdo te desborda, no es material para un ejercicio solo.",
      },
    ],
    related: [
      { href: "/guias/que-es-el-tept", label: "Qué significa TEPT" },
      { href: "/preguntas/que-hace-un-especialista-en-estres-postraumatico", label: "Qué hace un especialista en estrés postraumático" },
      { href: "/preguntas/que-es-un-trauma-psicologico", label: "Qué es un trauma psicológico" },
      { href: "/preguntas/emdr-autoadministrado-y-terapia", label: "¿El ejercicio reemplaza la terapia?" },
      { href: "/emdr-autoadministrado/ejercicio", label: "Ir al ejercicio bilateral" },
      { href: "/terapia-online", label: "Terapia online" },
      { href: "/preguntas/como-funciona-la-terapia-psicologica-online", label: "Cómo funciona la terapia psicológica online" },
      { href: "/estres-postraumatico-chillan", label: "Información sobre estrés postraumático" },
      { href: "/terapia-emdr-chillan", label: "Página de atención con EMDR" },
    ],
    product: EMDR_PRODUCT,
    safety:
      "Si hay ideas de hacerte daño o de querer morir, llama al *4141 (gratuito, 24 horas, desde celular o fijo). Para otra orientación de salud, Salud Responde atiende al 600 360 7777. Esa llamada tiene costo de llamada local según tu plan.",
    sources: [OMS_ESTRES, MINSAL_4141, SALUD_RESPONDE],
  },
  {
    cluster: "guias",
    slug: "comunicacion-en-pareja",
    updated: "2026-12-25",
    navLabel: "Comunicación en pareja",
    title: "Comunicación en pareja: cómo salir de la misma pelea",
    h1: "Comunicación en pareja: cuando la pelea se repite",
    description:
      "Por qué se repite la misma discusión en la pareja, qué la mantiene y cómo pausarla con frases y acuerdos concretos para volver a conversar sin escalar.",
    answer:
      "Muchas parejas no discuten un tema distinto cada vez: recorren el mismo ciclo. Una persona insiste, la otra se cierra, sube el volumen o el silencio, y al final las dos quedan con la sensación de que la otra no escuchó. El contenido (plata, celos, tareas, la familia) cambia. El circuito, no.",
    sections: [
      {
        heading: "Cómo se ve el ciclo",
        paragraphs: [
          "Parte con un roce chico. Una pide claridad y la otra responde corto. La primera insiste porque el silencio se siente como abandono. La segunda se aleja porque la insistencia se siente como ataque. Cada paso confirma el miedo del otro.",
          "Desde fuera parece que pelean por el plato sucio o por un mensaje. Desde dentro, una busca que la conversación no se corte y la otra busca que la conversación no se vuelva un juicio. Las dos están defendiéndose de algo distinto.",
        ],
        bullets: [
          "Persecución y retirada: una habla más, la otra habla menos.",
          "El mismo reproche con otro tema. Si cambias el ejemplo y la pelea es idéntica, es un ciclo.",
          "El cierre en falso: «ya, da lo mismo» no cierra. Deja la conversación a medias.",
          "La cuenta de viejos: se trae una pelea de hace meses para ganar la de hoy.",
        ],
      },
      {
        heading: "Qué suele trabar la comunicación",
        paragraphs: [
          "Criticar a la persona en vez de nombrar el hecho. Defenderse antes de haber escuchado la frase entera. Contestar con otro reproche. Irse de la pieza o del chat sin decir que necesitas una pausa. Esas cuatro jugadas alargan el ciclo aunque el tema original ya no importe.",
          "También lo alarga pedir que el otro adivine. «Si me quisieras, sabrías» deja a la otra persona sin una petición concreta. Una frase usable nombra el hecho, lo que te pasó y qué pides ahora.",
        ],
      },
      {
        heading: "Cómo pausar sin abandonar la conversación",
        paragraphs: [
          "Acuerden una pausa antes de la próxima pelea, no en el minuto más alto. Una pausa sirve si tiene hora de regreso: veinte minutos, o esta noche después de comer. Irse sin hora de regreso se vive como castigo.",
          "Al volver, partan por repetir lo que entendieron del otro, en una frase, antes de explicar su versión. Si no pueden repetirlo, todavía no están en la misma conversación. No hace falta resolver el fondo en ese intento. Alcanza con salir del circuito.",
        ],
        bullets: [
          "Bajen el tema a un ejemplo de esta semana, no a «siempre».",
          "Una petición por vez. Tres reclamos juntos no se pueden responder.",
          "Si hay gritos, insultos o miedo, la pausa no es un truco: es el límite.",
          "Escribir el mensaje y leerlo al día siguiente evita el chat de las dos de la mañana.",
        ],
      },
      {
        heading: "Cuándo el patrón pide otra mirada",
        paragraphs: [
          "Tiene sentido pedir ayuda si el ciclo se repite cada semana, si uno de los dos ya no quiere hablar, o si la conversación incluye desprecio, control o miedo. Esta guía solo nombra el circuito. No dice quién tiene la razón ni qué debería hacer tu pareja. Si no están en la misma pieza, la videollamada pide un lugar donde cada uno pueda hablar sin público. Ese formato, para cualquier región, está en [terapias online](/terapia-online). Cómo es la hora está en [cómo es una sesión de psicología online](/preguntas/como-es-una-sesion-de-psicologia-online).",
          "El estilo de apego a veces explica por qué uno insiste y el otro se cierra. Esa lectura está en la guía de [estilos de apego en adultos](/guias/estilos-de-apego). La página de terapia de pareja en Chillán describe la atención local, que es otra intención: aquí el objetivo es entender la pelea.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Toda discusión que se repite es un problema?",
        answer:
          "No. Una diferencia que vuelve y se puede conversar es parte de convivir. El ciclo es otro: las dos personas salen peor, el tema no avanza y la forma de pelear ya es el problema.",
      },
      {
        question: "¿Sirve si mi pareja no quiere leer esto?",
        answer:
          "Puedes usar la pausa y la petición concreta aunque la otra persona no participe. No puedes obligarla a escuchar. Si solo una quiere cambiar el circuito, el cambio es más chico y sigue siendo real.",
      },
      {
        question: "¿Y si hay violencia?",
        answer:
          "Una guía de comunicación no alcanza. Si hay golpes, amenazas o miedo de estar en la casa, la prioridad es tu seguridad. En Chile, Carabineros atiende en el 133.",
      },
    ],
    related: [
      { href: "/terapia-de-pareja-chillan", label: "Terapia de pareja en Chillán" },
      { href: "/guias/estilos-de-apego", label: "Estilos de apego en adultos" },
      { href: "/preguntas/que-es-el-apego-ansioso", label: "Qué es el apego ansioso" },
      { href: "/preguntas/como-poner-un-limite", label: "Cómo poner un límite" },
      { href: "/terapia-online", label: "Terapias online" },
      { href: "/preguntas/como-es-una-sesion-de-psicologia-online", label: "Cómo es una sesión de psicología online" },
    ],
    sources: [APA_APEGO],
  },
  {
    cluster: "guias",
    slug: "que-es-el-tept",
    updated: "2026-12-23",
    navLabel: "Qué es el TEPT",
    title: "Qué es el TEPT (o TPT): significado, señales y qué hacer",
    h1: "Qué significa TEPT",
    description:
      "TEPT (o TPT) es el trastorno de estrés postraumático. Qué significa la sigla, qué señales mirar, cómo se diferencia de un trauma y cuándo consultar.",
    answer:
      "TEPT significa trastorno de estrés postraumático. Aparece cuando un hecho que amenazó la vida, la integridad o la de alguien cercano ya pasó, y el recuerdo no queda archivado. Vuelve en imágenes, sueños o alarma, y la persona organiza el día para no toparse con él. No todo susto fuerte es un TEPT. La definición no reemplaza una evaluación.",
    sections: [
      {
        heading: "TEPT, TPT y PTSD: qué significa cada sigla",
        paragraphs: [
          "TEPT son las iniciales de trastorno de estrés postraumático, la sigla más usada en español. A veces aparece escrita como TPT, sobre todo en búsquedas o textos informales. En inglés se escribe PTSD, por post-traumatic stress disorder, y también se acorta a PTS o, en conversación, a «estrés postraumático». Todas nombran el mismo cuadro: no son diagnósticos distintos.",
          "Cada palabra de la sigla dice algo. «Trastorno» indica que no es solo un mal momento: el malestar se sostiene y limita la vida. «Estrés» nombra la reacción de alarma del cuerpo. «Postraumático» marca el orden: la reacción aparece o sigue después de un hecho que amenazó la vida o la integridad, propia o de alguien cercano.",
          "La definición sirve para entender la palabra, no para diagnosticarte. Que un hecho haya sido traumático tampoco significa que derive en TEPT, como se explica más abajo. El nombre lo pone una evaluación.",
        ],
        bullets: [
          "TEPT: trastorno de estrés postraumático, la sigla habitual en español.",
          "TPT: forma abreviada que aparece a veces en búsquedas; nombra lo mismo.",
          "PTSD: la sigla en inglés (post-traumatic stress disorder).",
          "Estrés postraumático: la forma corta de decirlo en una conversación.",
        ],
      },
      {
        heading: "Cómo se reconoce",
        paragraphs: [
          "Un susto fuerte puede dejar días de alerta y eso no es, por sí solo, un TEPT. El cuadro se parece más a esto: el hecho ya pasó y el cuerpo sigue reaccionando como si estuviera pasando. Un ruido, un olor o una fecha alcanzan para traer la escena.",
          "No todo trauma deriva en TEPT. Hay personas que atraviesan un hecho grave y siguen con miedo un tiempo, sin que el recuerdo tome el control de la semana. La marca del hecho, antes de este nombre, está en [qué es un trauma psicológico](/preguntas/que-es-un-trauma-psicologico). Ponerse el nombre sin una evaluación no ayuda.",
        ],
        bullets: [
          "El recuerdo vuelve solo: imágenes, pesadillas o la sensación de estar otra vez ahí.",
          "Evitas lugares, conversaciones, noticias o personas que lo disparan.",
          "Estás en alerta: te sobresaltas, duermes liviano o te cuesta bajar la guardia.",
          "Cambia el ánimo: culpa, vergüenza, distancia o una sensación de peligro presente.",
        ],
      },
      {
        heading: "Causas generales",
        paragraphs: [
          "Se describe después de un hecho que amenazó la vida o la integridad: un accidente, violencia, abuso, un asalto, o haber presenciado que otra persona estaba en peligro. No hace falta que el hecho sea una guerra ni que haya salido en las noticias.",
          "El tamaño de la noticia no decide el cuadro. Lo que se mira es si el recuerdo sigue activo y limita la semana. Dos personas pueden vivir un hecho parecido y no quedar igual. Esta guía no pone una causa única ni una cifra.",
        ],
      },
      {
        heading: "Qué puedes hacer",
        paragraphs: [
          "Anota, con calma, si el recuerdo vuelve solo, qué evitas y si la alerta ya cambia el sueño o la pega. Ese registro no diagnostica. Te da un lenguaje más preciso si después conversas con alguien.",
          "La guía de la OMS de 2013 sobre condiciones relacionadas con el estrés nombra, para adultos con TEPT, terapias centradas en el trauma. Entre ellas están la terapia cognitivo-conductual focalizada en el trauma y el EMDR, cuando las aplica personal de salud capacitado. Que una guía las nombre no dice cuál te corresponde ni en qué orden. Las fases del método están en [qué es el EMDR](/guias/que-es-el-emdr). Qué hace quien evalúa el recuerdo está en [qué hace un especialista en estrés postraumático](/preguntas/que-hace-un-especialista-en-estres-postraumatico). Esas terapias también se describen por videollamada cuando hay un lugar privado y continuidad. El formato en Chile está en [terapia psicológica online](/terapia-online). Cómo funciona ese proceso, de una semana a la otra, está en [cómo funciona la terapia psicológica online](/preguntas/como-funciona-la-terapia-psicologica-online). Si la duda es si puede servir, está en [¿la terapia online funciona?](/preguntas/la-terapia-online-funciona).",
          "El [ejercicio de estimulación bilateral](/emdr-autoadministrado) de este sitio es para un malestar leve. No reprocesa un TEPT. Si aparecen imágenes que no puedes guardar, la propia página pide que lo pares.",
        ],
      },
      {
        heading: "Si acompañas a alguien con TEPT",
        paragraphs: [
          "Quien convive con alguien con TEPT suele notar primero los cambios. Duerme mal, se sobresalta, evita ciertos lugares o temas, o parece estar lejos aunque esté en la misma pieza. Esas conductas no son exageración ni falta de voluntad: son parte de cómo el recuerdo sigue activo.",
          "Para ayudar no hace falta que le pidas contar lo que pasó. Presionar para que relate el hecho, o para que enfrente de golpe lo que evita «para superarlo», puede activar más la alarma. Ayuda más ofrecer compañía, respetar su ritmo y conversar sobre cómo está hoy, no sobre la escena. El trabajo con el recuerdo corresponde a una terapia centrada en el trauma, con personal capacitado.",
          "También ayuda cuidar lo cotidiano: horarios, descanso y momentos de calma. Algunas pautas para dormir están en [higiene del sueño](/guias/higiene-del-sueno), aunque no reemplazan un tratamiento cuando las pesadillas vienen del recuerdo. Si tu cercano habla de hacerse daño, los pasos están en [si un cercano habla de hacerse daño](/guias/si-un-cercano-habla-de-hacerse-dano). En Chile, la línea *4141 es gratuita y atiende las 24 horas.",
        ],
        bullets: [
          "Pregúntale cómo está hoy, sin pedirle detalles del hecho.",
          "Respeta lo que evita por ahora; no lo fuerces a enfrentarlo solo.",
          "Si nota algo que lo activa, como un ruido o una fecha, no lo minimices.",
          "Cuida también tu descanso: acompañar cansa.",
        ],
      },
      {
        heading: "Cuándo consultar",
        paragraphs: [
          "Conviene conversarlo con un profesional si estas señales llevan semanas, te limitan en la pega o en la casa, o si evitas cada vez más para no activarte. También si el sueño no vuelve o si un cercano te dice que ya no estás en el presente.",
          "Si hay ideas de hacerte daño o de querer morir, eso no espera una hora programada. En Chile la línea *4141 es gratuita y atiende las 24 horas. Esta guía no evalúa riesgo.",
          "Qué hace quien evalúa un recuerdo que sigue activo está en [qué hace un especialista en estrés postraumático](/preguntas/que-hace-un-especialista-en-estres-postraumatico). La atención con EMDR en Chillán está en [terapia EMDR en Chillán](/terapia-emdr-chillan). La ficha local del cuadro es [estrés postraumático en Chillán](/estres-postraumatico-chillan). Esta guía se queda en qué es el TEPT. No certifica a quien la escribe.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Qué significa TEPT?",
        answer:
          "Significa trastorno de estrés postraumático. Nombra un cuadro en que un hecho ya pasó y el recuerdo sigue activo: imágenes, evitación y alerta. No todo susto fuerte es un TEPT. El nombre lo pone una evaluación, no una lista.",
      },
      {
        question: "¿El TEPT solo aparece después de una guerra o un accidente?",
        answer:
          "No. También se describe después de violencia, abuso, un asalto o haber presenciado que otra persona estaba en peligro. El hecho importa menos que el efecto: el recuerdo sigue activo y limita la vida.",
      },
      {
        question: "¿Puedo usar el ejercicio bilateral del sitio si creo que tengo TEPT?",
        answer:
          "No para reprocesar ese recuerdo. El ejercicio es para emoción cotidiana o estrés leve, y la propia página pide que lo pares si aparecen imágenes que no puedes guardar.",
      },
      {
        question: "¿Una guía alcanza para saber si lo tengo?",
        answer:
          "No. Sirve para reconocer señales. El nombre de TEPT lo pone una evaluación, no una lista leída en internet.",
      },
      {
        question: "¿Qué es TPT en psicología?",
        answer:
          "TPT suele usarse como forma abreviada de trastorno de estrés postraumático, que en español se escribe más seguido TEPT. En inglés es PTSD. Las tres siglas nombran el mismo cuadro: un hecho ya pasó y el recuerdo sigue activo, con imágenes, evitación y alerta.",
      },
      {
        question: "¿TEPT y trauma son lo mismo?",
        answer:
          "No. El trauma es el hecho y la marca que deja. El TEPT es un cuadro posible después, cuando el recuerdo sigue activo y limita la vida. No todo trauma deriva en TEPT, y para saberlo hace falta una evaluación.",
      },
      {
        question: "¿El TEPT tiene tratamiento?",
        answer:
          "Para adultos con TEPT, la guía de la OMS de 2013 nombra terapias centradas en el trauma, como la terapia cognitivo-conductual focalizada en el trauma y el EMDR, aplicadas por personal de salud capacitado. Que una guía las nombre no dice cuál te corresponde: eso se define en una evaluación.",
      },
    ],
    related: [
      { href: "/preguntas/que-hace-un-especialista-en-estres-postraumatico", label: "Qué hace un especialista en estrés postraumático" },
      { href: "/preguntas/que-es-un-trauma-psicologico", label: "Qué es un trauma psicológico" },
      { href: "/guias/que-es-el-emdr", label: "Qué es el EMDR" },
      { href: "/preguntas/emdr-autoadministrado-y-terapia", label: "Límites del ejercicio bilateral" },
      { href: "/emdr-autoadministrado", label: "Ejercicio bilateral gratuito" },
      { href: "/terapia-online", label: "Terapia psicológica online" },
      { href: "/preguntas/como-funciona-la-terapia-psicologica-online", label: "Cómo funciona la terapia psicológica online" },
      { href: "/preguntas/la-terapia-online-funciona", label: "¿La terapia online funciona?" },
      { href: "/terapia-emdr-chillan", label: "Página de atención con EMDR" },
      { href: "/estres-postraumatico-chillan", label: "Estrés postraumático en Chillán" },
      { href: "/guias/si-un-cercano-habla-de-hacerse-dano", label: "Si un cercano habla de hacerse daño" },
      { href: "/guias/higiene-del-sueno", label: "Higiene del sueño" },
    ],
    product: EMDR_PRODUCT,
    safety:
      "Si hay ideas de hacerte daño o de querer morir, llama al *4141 (gratuito, 24 horas, desde celular o fijo). Para otra orientación de salud, Salud Responde atiende al 600 360 7777. Esa llamada tiene costo de llamada local según tu plan.",
    sources: [OMS_ESTRES, MINSAL_4141, SALUD_RESPONDE],
  },
  {
    cluster: "guias",
    slug: "estilos-de-apego",
    updated: "2026-10-27",
    navLabel: "Estilos de apego",
    title: "Estilos de apego en adultos: una guía clara",
    h1: "Estilos de apego en adultos",
    description:
      "El apego describe cómo buscas cercanía cuando algo te importa. Revisa los estilos seguro, ansioso y evitativo sin convertirlos en una etiqueta.",
    answer:
      "El apego es la manera en que aprendiste a buscar cuidado y cercanía cuando algo te inquieta. En adultos se usa como un mapa, no como un diagnóstico. Los nombres más citados son seguro, ansioso y evitativo. Un cuarto, el desorganizado, describe una mezcla de acercarte y alejarte cuando la cercanía también fue fuente de miedo.",
    sections: [
      {
        heading: "De dónde sale el concepto",
        paragraphs: [
          "John Bowlby describió el apego como un sistema que se activa ante la separación, el miedo o la fatiga, y que busca a alguien disponible. Mary Ainsworth observó después cómo niñas y niños usaban a su figura de cuidado al reencontrarse.",
          "Llevar eso a la adultez es una traducción. Te puede servir para entender por qué en una discusión persigues una respuesta o te cierras. No explica toda tu historia ni condena a tu pareja.",
        ],
      },
      {
        heading: "Tres patrones que se reconocen fácil",
        paragraphs: [
          "En el apego seguro, puedes extrañar y también tolerar un silencio sin armarte una catástrofe. Pides y puedes estar solo un rato.",
          "En el ansioso, la distancia del otro enciende la alarma: revisas el celular, interpretas un atraso como rechazo y te cuesta soltar la conversación hasta quedar tranquilo. En el evitativo, la cercanía intensa incomoda: cambias de tema, te vas a la pega o minimizas lo que sientes para recuperar aire.",
        ],
        bullets: [
          "Ningún estilo es una identidad fija.",
          "Puedes verte ansioso con una persona y evitativo con otra.",
          "El estrés, el sueño y una relación inestable mueven el patrón.",
          "Ponerle nombre no reemplaza mirar qué haces en la discusión de hoy.",
        ],
      },
      {
        heading: "Cómo se ve en una discusión de pareja",
        paragraphs: [
          "Un ciclo frecuente: una persona pide claridad y la otra se retira porque se siente exigida. Quien pide, pide más fuerte. Quien se retira, se aleja más. Los dos quedan con la prueba de que el otro no está.",
          "Nombrar el ciclo (yo persigo, tú te cierras, o al revés) baja un poco la pelea por quién tiene la razón. No obliga a nadie a cambiar de estilo en una tarde.",
        ],
      },
      {
        heading: "Qué puedes practicar sin etiquetarte",
        paragraphs: [
          "Cuando notes la alarma, espera unos minutos antes del mensaje largo o de la puerta cerrada. Di una necesidad concreta: necesito saber si hablamos hoy en la noche, en vez de nunca te importo.",
          "Si el otro se aleja, no completes la historia por él. Pregunta. Si tú te cierras, avisa que vuelves en un rato en vez de desaparecer. Son conductas chicas. El estilo no se reescribe con una frase.",
        ],
      },
      {
        heading: "Si el patrón ya está en una relación",
        paragraphs: [
          "Si se ve en una discusión de a dos, la página de [terapia de pareja en Chillán](/terapia-de-pareja-chillan) describe ese espacio: qué es y cómo se conversa, incluidos los celos. Si no comparten ciudad, el formato de [terapia online](/terapia-online) explica la videollamada para cualquier región. Esta guía no reserva una hora.",
          "Si el vínculo duele de otra forma, la ficha de [ruptura, dependencia y relación tóxica](/psicologo-ruptura-amorosa-chillan) separa tres momentos: que la relación terminó, que tu estado queda tomado por el otro, y que hay control o miedo. Si hay violencia, esa página deja el Fono Familia 149.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Un test de internet me dice mi apego?",
        answer:
          "Te da una foto gruesa y a veces te empuja a identificarte de más. Úsalo como curiosidad. Mira después qué haces en una conversación real.",
      },
      {
        question: "¿El apego ansioso es dependencia emocional?",
        answer:
          "Se parecen y no son sinónimos. La dependencia describe que tu estado queda tomado por el otro. El apego ansioso describe cómo reaccionas a la distancia. Pueden coincidir.",
      },
      {
        question: "¿Se puede cambiar?",
        answer:
          "Las personas modifican conductas de búsqueda y de retirada cuando practican otra respuesta y la relación lo permite. No es un interruptor ni una garantía.",
      },
      {
        question: "¿Por qué elijo vínculos que se parecen a los de antes?",
        answer:
          "A veces se busca lo familiar, aunque duela. El mapa del apego puede ordenar esa repetición. No la explica toda y no es un diagnóstico.",
      },
    ],
    related: [
      { href: "/preguntas/que-es-el-apego-ansioso", label: "Qué es el apego ansioso" },
      { href: "/preguntas/como-poner-un-limite", label: "Cómo poner un límite" },
      { href: "/terapia-online", label: "Terapia online" },
      { href: "/terapia-de-pareja-chillan", label: "Terapia de pareja en Chillán" },
      { href: "/psicologo-ruptura-amorosa-chillan", label: "Ruptura, dependencia y relación tóxica" },
    ],
    sources: [APA_APEGO],
  },
  {
    cluster: "guias",
    slug: "burnout-laboral",
    updated: "2026-10-28",
    navLabel: "Burnout laboral",
    title: "Qué es el burnout laboral y el burnout en el trabajo",
    h1: "Qué es el burnout laboral",
    description:
      "El burnout laboral, o burnout en el trabajo, es el agotamiento que el descanso no repone, con distancia y menos eficacia. No es una enfermedad.",
    answer:
      "El burnout laboral, también llamado burnout o burnout en el trabajo, es lo que queda cuando el estrés del trabajo se alarga y el descanso ya no repone. La Organización Mundial de la Salud lo describe como un fenómeno ocupacional, no como una enfermedad. Se reconoce cuando se juntan tres rasgos: agotamiento, distancia mental o cinismo hacia la pega, y la sensación de ser menos eficaz.",
    sections: [
      {
        heading: "Cómo se reconoce",
        paragraphs: [
          "Un viernes intenso se recupera con descanso. En el burnout vuelves el lunes igual de vacío, te irrita la gente con la que trabajas y sientes que haces más y rindes menos. El fin de semana ya no alcanza para volver a sentirte tú.",
          "Si solo está el cansancio de una semana punta, todavía no completa el cuadro. Si el agotamiento, la distancia y la duda sobre tu eficacia se instalan por semanas, ya no es un mal día. La pregunta [cómo saber si es burnout](/preguntas/como-saber-si-es-burnout) ordena esa diferencia.",
        ],
        bullets: [
          "Agotamiento: te cuesta partir el día y el sueño no alcanza.",
          "Distancia: contestas seco, evitas reuniones o te da lo mismo.",
          "Eficacia: dudas de tu criterio aunque no haya un error claro.",
          "El malestar se mete en el sueño, el ánimo o la casa.",
        ],
      },
      {
        heading: "Causas generales",
        paragraphs: [
          "La definición mueve la causa fuera del carácter. Parte puede estar en tus límites o en la autoexigencia, y parte está en la carga, los turnos, un jefe que no prioriza o la falta de control sobre cómo haces el trabajo.",
          "No es lo mismo que el estrés de un día cargado, ni que una ansiedad que sigue encendida cuando la exigencia baja, ni que una depresión. El estrés es la exigencia de ahora. El burnout en el trabajo es el agotamiento que el descanso ya no repone. La diferencia entre estrés y ansiedad está en [ansiedad o estrés](/preguntas/ansiedad-o-estres). La depresión puede coincidir cuando el vacío está en toda la vida y no solo en la pega. El hostigamiento dirigido a ti es otro motivo: la ficha de [estrés laboral y burnout en Chillán](/psicologo-estres-laboral-chillan) lo separa del acoso.",
        ],
      },
      {
        heading: "Qué puedes hacer",
        paragraphs: [
          "Anota la carga real de la semana, las horas en que sí te desconectas y una tarea que podrías soltar o delegar. Después prueba un límite chico: no responder después de cierta hora, o pedir una prioridad en vez de aceptar tres. Cómo se dice ese límite está en [cómo poner un límite](/preguntas/como-poner-un-limite).",
          "Dormir un poco mejor ayuda, y a veces no alcanza si la dotación, la meta o el maltrato siguen iguales. Decir que es burnout no te obliga a renunciar mañana. Te saca de tratarlo como una falla personal única. Si el sueño es la pieza que más se quebró, la guía de [hábitos de sueño](/guias/higiene-del-sueno) es un punto de partida, no el tratamiento del insomnio.",
        ],
      },
      {
        heading: "Cuándo consultar",
        paragraphs: [
          "Conviene conversarlo con un profesional si el agotamiento lleva semanas, el descanso ya no repone y la distancia con la pega ya cambia el ánimo o la casa. Si el lugar no permite ningún límite y tu salud ya se quebró, la conversación deja de ser solo de hábitos. Qué puedes esperar de esa conversación es un orden: qué parte es carga del puesto, qué parte es no poder desconectarte y si hay ansiedad o ánimo bajo al mismo tiempo. No es una orden de renuncia.",
          "Si el traslado o el horario no dan, el formato para cualquier región está en [terapia online](/terapia-online). Cómo funciona ese proceso, de una semana a la otra, está en [cómo funciona la terapia psicológica online](/preguntas/como-funciona-la-terapia-psicologica-online). Cómo es una sola hora, paso a paso, está en [cómo es una sesión de psicología online](/preguntas/como-es-una-sesion-de-psicologia-online).",
          "Esta guía explica el fenómeno. La ficha local es [estrés laboral y burnout en Chillán](/psicologo-estres-laboral-chillan). Un texto no decide una renuncia por ti. Si el agotamiento viene con ideas de hacerte daño, llama al *4141. Es gratuito y atiende las 24 horas.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Qué es el burnout laboral?",
        answer:
          "Es el burnout en el trabajo: agotamiento que el descanso ya no repone, distancia hacia la pega y la sensación de rendir menos. La OMS lo describe como fenómeno ocupacional, no como una enfermedad.",
      },
      {
        question: "¿El burnout laboral es una enfermedad?",
        answer:
          "La OMS lo ubica como fenómeno ocupacional en la CIE-11, no como un trastorno médico. Igual puede coincidir con ansiedad, ánimo bajo o problemas de sueño que sí piden evaluación.",
      },
      {
        question: "¿El burnout es lo mismo que ansiedad?",
        answer:
          "No. El burnout se ancla en el trabajo. La ansiedad puede seguir encendida aunque la exigencia baje. Pueden ir juntos y no son el mismo nombre.",
      },
      {
        question: "¿Es lo mismo que estrés laboral?",
        answer:
          "No. El estrés laboral es la carga del día. El burnout es el agotamiento que el descanso ya no repone, con distancia y menos eficacia. Pueden ir juntos y no son el mismo nombre.",
      },
      {
        question: "¿Vacaciones alcanzan?",
        answer:
          "Sirven para ver si el descanso repone. Si a los dos días de volver estás igual, el puesto y tus hábitos de disponibilidad siguen produciendo el mismo resultado.",
      },
    ],
    related: [
      { href: "/preguntas/como-saber-si-es-burnout", label: "Cómo saber si es burnout" },
      { href: "/preguntas/ansiedad-o-estres", label: "Ansiedad o estrés" },
      { href: "/preguntas/como-poner-un-limite", label: "Cómo poner un límite" },
      { href: "/guias/higiene-del-sueno", label: "Higiene del sueño" },
      { href: "/psicologo-estres-laboral-chillan", label: "Estrés laboral y burnout en Chillán" },
      { href: "/terapia-online", label: "Terapia online" },
      { href: "/preguntas/como-funciona-la-terapia-psicologica-online", label: "Cómo funciona la terapia psicológica online" },
      { href: "/preguntas/como-es-una-sesion-de-psicologia-online", label: "Cómo es una sesión de psicología online" },
    ],
    safety:
      "Si el agotamiento viene con ideas de hacerte daño, llama al *4141. Es gratuito y atiende las 24 horas.",
    sources: [OMS_BURNOUT, MINSAL_4141],
  },
  {
    cluster: "guias",
    slug: "higiene-del-sueno",
    updated: "2026-10-28",
    navLabel: "Higiene del sueño",
    title: "Higiene del sueño: qué es, hábitos y cuándo consultar",
    h1: "Qué es la higiene del sueño",
    description:
      "La higiene del sueño reúne horario, luz y cafeína para asociar la noche con dormir. No trata el insomnio por sí sola si llevas semanas sin dormir.",
    answer:
      "La higiene del sueño es un conjunto de hábitos que facilitan que el cuerpo asocie la noche con dormir: horario parejo, luz de día, cafeína más temprano y cama reservada al sueño. No es un tratamiento del insomnio. Si llevas semanas sin dormir pese a hacerlo bien, los hábitos ya no son toda la respuesta.",
    sections: [
      {
        heading: "Lo que más mueve la aguja",
        paragraphs: [
          "Levántate a una hora parecida también el fin de semana. Esa regularidad ordena el reloj mejor que intentar acostarte temprano a la fuerza un solo lunes. De día, toma luz natural. De noche, baja el brillo de las pantallas cerca de la hora de dormir.",
          "La cafeína se queda varias horas en el cuerpo. Si tomas café, té negro o bebidas cola después de media tarde y te cuesta conciliar, prueba mover esa taza más temprano durante una semana antes de concluir que tienes un trastorno.",
        ],
        bullets: [
          "Usa la cama para dormir, no para trabajar ni para rumiar con el celular.",
          "Si no te duermes en un rato, levántate y vuelve cuando aparezca el sueño.",
          "Evita usar el alcohol como inductor: fragmenta el sueño de la madrugada.",
          "Una siesta larga y tarde le roba sueño a la noche.",
        ],
      },
      {
        heading: "La cama no es el lugar para resolver el día",
        paragraphs: [
          "Si te acuestas a pensar la pega, el cerebro aprende que la almohada es una sala de reuniones. Deja una libreta fuera de la cama para anotar lo pendiente y retómalo al día siguiente. No es magia: es dejar de ensayar el problema a oscuras.",
          "El NHS resume ideas prácticas del mismo tipo: regularidad, luz, y no quedarte dando vueltas en la cama. Son hábitos, no una promesa de dormirte en diez minutos.",
        ],
      },
      {
        heading: "Cuando los hábitos no alcanzan",
        paragraphs: [
          "Si duermes mal tres noches o más por semana, durante más de un mes, y al día siguiente rindes peor, ya estás en terreno de insomnio y no solo de una mala higiene. El abordaje psicológico con más investigación para ese cuadro es la terapia cognitivo-conductual para el insomnio. No la reemplaza esta lista. Qué es ese método, en general, está en [qué es la terapia cognitivo-conductual](/preguntas/que-es-la-terapia-cognitivo-conductual).",
          "Si el sueño se quebró junto con el agotamiento de la pega, la guía de [burnout laboral](/guias/burnout-laboral) separa ese fenómeno de un mal hábito de cafeína. Los hábitos de sueño no corrigen la carga del puesto. Si la alarma del día es lo que te deja despierto, [ansiedad o estrés](/preguntas/ansiedad-o-estres) ordena esa diferencia.",
          "Ronquidos con pausas, sueño que no repone nunca, dolor o síntomas de ánimo muy bajo necesitan una evaluación médica. Ajustar el café no trata una apnea. Si conversas el sueño por videollamada, el formato en Chile está en [terapia online](/terapia-online). Cómo funciona ese proceso está en [cómo funciona la terapia psicológica online](/preguntas/como-funciona-la-terapia-psicologica-online). Cómo es una hora está en [cómo es una sesión de psicología online](/preguntas/como-es-una-sesion-de-psicologia-online).",
        ],
      },
      {
        heading: "Una prueba de siete días",
        paragraphs: [
          "Elige una sola variable: la hora de levantarte o la cafeína de la tarde. Cambiar cinco cosas a la vez no te deja saber cuál importó. Anota hora de acostarte, hora de levantarte y cuántas veces miraste el reloj.",
          "Mirar el reloj cada diez minutos aumenta la alerta. Da vuelta el celular o déjalo fuera del velador si esa es tu costumbre.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Qué es la higiene del sueño?",
        answer:
          "Es un conjunto de hábitos —horario parejo, luz de día, cafeína más temprano y cama reservada al sueño— para asociar la noche con dormir. No es un tratamiento del insomnio.",
      },
      {
        question: "¿Cuántas horas tengo que dormir?",
        answer:
          "En adultos, muchas personas se sienten bien entre 7 y 9 horas. El número exacto es el que te deja funcionar al día siguiente, no una meta para forzar.",
      },
      {
        question: "¿La melatonina reemplaza estos hábitos?",
        answer:
          "Es un fármaco o suplemento, según cómo se venda, y no corresponde indicarla en una guía. Si ya la usas, un médico puede revisar si te sirve. Los hábitos siguen teniendo un lugar.",
      },
      {
        question: "¿Dormir más el sábado recupera la semana?",
        answer:
          "Alivia un poco y desordena el horario. Una diferencia enorme entre semana y fin de semana es una causa frecuente de domingo con insomnio.",
      },
    ],
    related: [
      { href: "/guias/burnout-laboral", label: "Burnout laboral" },
      { href: "/preguntas/ansiedad-o-estres", label: "Ansiedad y estrés" },
      { href: "/preguntas/que-es-la-terapia-cognitivo-conductual", label: "Qué es la terapia cognitivo-conductual" },
      { href: "/preguntas/por-que-la-mente-no-para", label: "Por qué la mente no para" },
      { href: "/terapia-online", label: "Terapia online" },
      { href: "/preguntas/como-funciona-la-terapia-psicologica-online", label: "Cómo funciona la terapia psicológica online" },
      { href: "/preguntas/como-es-una-sesion-de-psicologia-online", label: "Cómo es una sesión de psicología online" },
      { href: "/tratamiento-insomnio-chillan", label: "Página de atención por insomnio" },
    ],
    sources: [NHS_SUENO],
  },
  {
    cluster: "guias",
    slug: "emocion-y-comida",
    updated: "2026-10-23",
    navLabel: "Emoción y comida",
    title: "Emoción y comida: cuando comes por malestar",
    h1: "Cuando comes para calmar una emoción",
    description:
      "Comer para bajar la angustia es una estrategia, no un defecto. Distingue hambre, alivio y culpa sin dietas ni metas de peso. No es un plan alimentario.",
    answer:
      "Comer para calmarte es una forma de regular una emoción: ansiedad, aburrimiento, rabia o vacío. Funciona un rato porque distrae y porque ciertos alimentos activan una sensación de alivio. El problema no es moral. El problema es cuando esa queda como la única vía y después llega la culpa, que vuelve a pedir alivio.",
    sections: [
      {
        heading: "Hambre y alivio no se sienten igual",
        paragraphs: [
          "El hambre física suele subir de a poco, acepta más de un alimento y se calma al comer. El impulso por emoción llega rápido, pide un alimento muy concreto y no se detiene fácil en la saciedad. A veces aparece justo después de una discusión, de una reunión o de quedarte solo en la noche.",
          "No tienes que acertar siempre. Con notar la diferencia en dos o tres episodios de la semana ya tienes información. No es un diario para castigarte.",
        ],
      },
      {
        heading: "El ciclo de la culpa",
        paragraphs: [
          "Comes para bajar la tensión. Después te criticas. La crítica es otra emoción incómoda y el mismo recurso queda a la mano. Saltarte la comida siguiente para compensar suele aumentar el impulso más tarde.",
          "Esta página no propone una dieta, una cifra de peso ni una evaluación para una cirugía. Esas decisiones son médicas y nutricionales. Aquí solo se mira la función emocional del acto de comer.",
        ],
        bullets: [
          "Pregunta qué pasó en la hora previa, no solo qué comiste.",
          "Si hay hambre, come. Restringir de más también dispara el impulso.",
          "La culpa no corrige el episodio. Lo alarga.",
          "Un atracón con pérdida de control sostenida necesita evaluación, no un consejo de fuerza de voluntad.",
        ],
      },
      {
        heading: "Una pausa breve, no una prohibición",
        paragraphs: [
          "Cuando notes el impulso, espera diez minutos y ponle nombre a la emoción: estoy ansioso, estoy agotado, estoy solo. Después decide. A veces vas a comer igual. La pausa sirve para que deje de ser automático, no para ganarle una pelea a la comida.",
          "Ten a mano una alternativa corta que no sea comida ni castigo: salir a la vereda, un vaso de agua, escribir tres líneas, llamar a alguien. Si ninguna está disponible, el impulso va a ganar casi siempre. No es falta de carácter. Es falta de un plan.",
        ],
      },
      {
        heading: "Cuándo esto se queda chico",
        paragraphs: [
          "Si vomitas, usas laxantes, haces ejercicio para castigarte o el día se organiza alrededor de la comida y el cuerpo, esto supera una guía de hábitos. Los trastornos de la conducta alimentaria se evalúan con profesionales de salud, no con un artículo. En Chillán, anorexia, bulimia y atracón están en la página de [trastornos alimenticios](/psicologo-trastornos-alimenticios-chillan).",
          "Si el comer aparece junto con un ánimo muy bajo o con ansiedad que ya no te deja funcionar, mira también esas páginas del sitio. El alimento puede ser la parte visible de otra cosa.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Comer por ansiedad significa que tengo un trastorno alimentario?",
        answer:
          "No por sí solo. Se vuelve un problema clínico cuando hay pérdida de control frecuente, conductas compensatorias o un daño claro en tu salud y tu día. Ante la duda, pide una evaluación.",
      },
      {
        question: "¿Debo sacar esos alimentos de la casa?",
        answer:
          "Prohibirlos del todo suele aumentar el deseo. A algunas personas les sirve no tener el alimento más impulsivo a la vista durante un tiempo. Es un experimento, no una ley.",
      },
      {
        question: "¿Esta guía baja de peso?",
        answer:
          "No está escrita para eso y no informa resultados de peso. El foco es entender la función emocional de comer.",
      },
    ],
    related: [
      { href: "/preguntas/ansiedad-o-estres", label: "Ansiedad y estrés" },
      { href: "/guias/regulacion-emocional", label: "Cómo se regula una emoción" },
      { href: "/psicologo-trastornos-alimenticios-chillan", label: "Información sobre trastornos alimentarios" },
    ],
    sources: [DIPRECE_ANSIEDAD],
  },
  {
    cluster: "guias",
    slug: "regulacion-emocional",
    updated: "2026-10-23",
    navLabel: "Regulación emocional",
    title: "Regulación emocional: qué es y qué puedes practicar",
    h1: "Qué es la regulación emocional",
    description:
      "Regular una emoción no es borrarla. Es notar qué sientes y elegir una acción que no te deje peor. Tres palancas y cómo practicarlas en el día a día.",
    answer:
      "Regular una emoción es influir en cómo la sientes y en qué haces con ella. No es dejar de sentir rabia, miedo o pena. Es que esa emoción no sea la única que decide el mensaje que envías, la comida que tomas o la noche que te quedas despierto.",
    sections: [
      {
        heading: "Sentir y actuar no son el mismo paso",
        paragraphs: [
          "La emoción llega con una urgencia: hablar ahora, irte, comer, revisar. Esa urgencia es información, no una orden. Entre el impulso y el acto hay una ventana corta. Regular es usar esa ventana.",
          "Intentar no sentir suele fallar y suma una segunda capa: rabia por estar ansioso, vergüenza por estar triste. El objetivo más realista es sentir y hacer algo que no multiplique el daño.",
        ],
      },
      {
        heading: "Tres palancas que sí existen",
        paragraphs: [
          "El cuerpo: dormir, comer, bajar la cafeína y moverte cambian el volumen de la emoción. La atención: nombrar lo que sientes baja un poco la confusión. La acción: una conducta distinta a la automática (esperar, salir, pedir una pausa) enseña otra salida.",
          "Ninguna de las tres borra un problema real. Si la emoción viene de una deuda o de un maltrato, regularte no reemplaza resolver el hecho. Te deja en mejores condiciones para hacerlo.",
        ],
        bullets: [
          "Ponle un nombre simple: miedo, rabia, pena, vergüenza, alivio.",
          "Baja el cuerpo antes de la conversación difícil, no durante el grito.",
          "Elige una acción de 10 minutos, no un cambio de vida.",
          "Si la estrategia es siempre evitar, la emoción manda igual.",
        ],
      },
      {
        heading: "Estrategias que alivian y después cobran",
        paragraphs: [
          "Beber para soltar la pena, discutir para no sentir miedo, o trabajar hasta no pensar son regulaciones. Funcionan corto y dejan una cuenta. Verlas como estrategias, y no como tu personalidad, permite probar otra.",
          "El ejercicio de estimulación bilateral del sitio puede servir como pausa en un malestar leve. No es una técnica para una crisis ni para un recuerdo traumático. Léelo antes de usarlo.",
        ],
      },
      {
        heading: "Cómo practicar sin un programa de ocho semanas",
        paragraphs: [
          "Elige una situación repetida, por ejemplo el correo de la jefatura. Anota emoción, impulso y qué hiciste. Al día siguiente cambia solo el tercer paso. Una semana de ese registro enseña más que una lista larga de técnicas.",
          "Si la emoción es tan intensa que no hay ventana, o si viene con ideas de hacerte daño, esta práctica se queda corta. Ahí corresponde apoyo de otra persona, no más fuerza de voluntad. Si además los vínculos se vuelven el centro del malestar y las emociones cambian muy rápido, la ficha de atención es [trastorno límite de la personalidad en Chillán](/tratamiento-tlp-chillan). Esta guía no pone ese diagnóstico.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Regularme significa aguantar?",
        answer:
          "No. Aguantar es no decir nada y explotar después. Regular es elegir cuándo y cómo dices lo que necesitas, con menos daño.",
      },
      {
        question: "¿Por qué me desbordo por algo chico?",
        answer:
          "A veces el hecho es chico y el cansancio, el hambre o una historia previa ya tenían la emoción alta. El disparador no es toda la causa.",
      },
      {
        question: "¿Sirve contar hasta diez?",
        answer:
          "Puede abrir la ventana si de verdad paras. Si cuentas mientras sigues escribiendo el mensaje, no cambió la acción.",
      },
    ],
    related: [
      { href: "/guias/emocion-y-comida", label: "Comer para calmar una emoción" },
      { href: "/preguntas/por-que-la-mente-no-para", label: "Por qué la mente no para" },
      { href: "/preguntas/como-poner-un-limite", label: "Cómo poner un límite" },
      { href: "/emdr-autoadministrado", label: "Ejercicio bilateral para malestar leve" },
    ],
    sources: [NICE_ANSIEDAD],
  },
  {
    cluster: "guias",
    slug: "familiar-con-problema-de-alcohol",
    updated: "2026-12-20",
    navLabel: "Familiar con problema de alcohol",
    title: "Cómo ayudar a un familiar con problema de alcohol",
    h1: "Qué hacer si un familiar tiene un problema con el alcohol",
    description:
      "Cómo ayudar a un familiar que bebe de más: señales desde afuera, cómo hablarle en sobrio y por qué pagar, esconder o vigilar no ayuda.",
    answer:
      "Si un familiar bebe de más, el problema no se define solo por la cantidad. Importa si el alcohol ya decide el ánimo, el sueño, la plata o las peleas, y si los intentos de parar duran poco. Tú puedes anotar hechos, hablarle en sobrio y cuidar tus límites. No puedes controlar el trago de otra persona ni diagnosticarla.",
    sections: [
      {
        heading: "Señales que se ven desde afuera",
        paragraphs: [
          "La guía de NICE sobre trastornos por consumo de alcohol y la hoja de la OMS describen un patrón que se sostiene: beber más o por más tiempo del que se pensaba, no poder cortar, y seguir aunque aparezcan daños en la salud, el trabajo o los vínculos. Tú no tienes el diario de la persona. Sí puedes anotar hechos.",
          "Un hecho es distinto de un insulto. Llegó tarde tres veces esta semana, escondió botellas, pidió plata para una deuda que no explica, o al día siguiente no recuerda la pelea. Una noche aislada no alcanza para ponerle un nombre clínico. Un patrón que se repite, sí merece una conversación y, si la persona quiere, una evaluación.",
        ],
        bullets: [
          "Bebe para dormir, para calmarse o para poder estar con gente.",
          "Minimiza la cantidad o se enoja si le preguntas con calma.",
          "Cambia el humor después de tomar: irritabilidad, culpa o aislamiento.",
          "El fin de semana, o un día cualquiera, ya se organiza alrededor del próximo trago.",
        ],
      },
      {
        heading: "Cómo conversar sin convertir la casa en un juicio",
        paragraphs: [
          "Elige un momento en que la persona esté sobria y tú no estés en la peor rabia. Habla de hechos y de cómo te afecta: el domingo no pudiste dormir porque no sabías si iba a llegar. Evita la etiqueta como primera frase. Alcoholismo, dicho como insulto, suele cerrar la puerta.",
          "Puedes ofrecer una opción concreta: acompañar a una evaluación, dejar un número a mano, o leer juntos la página general sobre alcoholismo. La decisión de ir sigue siendo de la otra persona. Si dice que no, el límite tuyo igual puede existir. Cómo se formula ese límite está en [cómo poner un límite](/preguntas/como-poner-un-limite). El resto de lecturas del mismo tipo está en [guías](/guias). Si esa conversación para ti es por videollamada, el formato en Chile está en [terapia online](/terapia-online).",
        ],
        bullets: [
          "Una razón breve alcanza. Un discurso largo invita a discutir cada ejemplo.",
          "No negocies el límite en medio de la borrachera.",
          "Si hay niños en la casa, prioriza que estén cuidados esa noche.",
          "Repite la misma frase si hace falta. No armes un argumento nuevo cada vez.",
        ],
      },
      {
        heading: "Qué suele empeorar el problema",
        paragraphs: [
          "Pagar la deuda del trago, mentir en la pega o esconder las botellas para que no se note enseña que el costo lo absorbe otra persona. Es parecido a lo que ocurre cuando una familia financia la apuesta: la guía sobre [un familiar con ludopatía](/guias/familiar-con-ludopatia) recorre ese mismo nudo de plata, secreto y desgaste.",
          "Vigilar el celular toda la noche tampoco es un plan. Te agota y no le devuelve el control a quien bebe. Un límite dice lo que tú vas a hacer: no presto plata para alcohol, no cubro la ausencia en el trabajo, no sigo la pelea si hay gritos.",
        ],
      },
      {
        heading: "Tu desgaste y la alerta médica",
        paragraphs: [
          "Cuidar a alguien que bebe de más también desordena el sueño, la rabia y la culpa. Eso no se arregla con más control. Puedes bajar la activación del día con un recurso acotado, como el ejercicio de estimulación bilateral del sitio, si el malestar es leve y cotidiano. No lo uses para procesar una escena de violencia ni para reemplazar una conversación con alguien que te escuche.",
          "Cortar el alcohol de golpe puede ser peligroso si el consumo es alto. Temblores marcados, sudoración intensa, confusión o un antecedente de convulsiones al dejar de beber piden evaluación médica, no una promesa de aguantar en la casa. Si hay ideas de hacerse daño, la llamada es al *4141.",
        ],
      },
      {
        heading: "Cuando el consumo de alcohol va junto con depresión",
        paragraphs: [
          "Es común que alguien que bebe de más también ande con el ánimo por el suelo, y que ambas cosas se alimenten entre sí. El trago alivia por un rato la angustia o el vacío. Después empeora el sueño, deja culpa por lo que se dijo o se hizo, y al día siguiente el desánimo pesa más. Ese malestar invita a tomar de nuevo, y el ciclo se cierra solo.",
          "Desde afuera conviene mirar lo que se mantiene incluso en los días sin alcohol: tristeza que no se va, pérdida de interés por lo que antes le gustaba, cansancio constante, aislamiento o frases como que nada vale la pena. Puedes revisar una lista más completa en [señales de depresión](/preguntas/senales-de-depresion). No te toca resolver qué vino primero. Anotar lo que ves sirve para contarlo bien en una evaluación.",
          "Por eso importa una evaluación profesional integral, que mire el consumo y el ánimo al mismo tiempo. Atender solo el trago puede dejar la tristeza sin cuidado, y atender solo la tristeza mientras el alcohol sigue desordenando el sueño suele avanzar poco. Al proponerla, puedes nombrar las dos cosas sin etiquetas: te veo tomando más y también te veo apagado.",
          "Si la persona habla de morir, de desaparecer o de hacerse daño, la conversación sobre el alcohol pasa a segundo plano. Pregúntale directamente cómo está, no la dejes sola si el riesgo se ve cercano y llama al *4141. En una urgencia, el número es el 131. Los pasos para ese momento están en [qué hacer si un cercano habla de hacerse daño](/guias/si-un-cercano-habla-de-hacerse-dano).",
        ],
      },
      {
        heading: "Pasos concretos para ayudar sin desgastarte",
        paragraphs: [
          "Ayudar a una persona alcohólica no consiste en convencerla en una sola conversación ni en hacerte cargo de su consumo. Sirve más una secuencia corta que puedas sostener durante semanas, aunque la primera respuesta sea un no.",
          "Los límites sobre la plata y la convivencia funcionan mejor si los decides antes, los dices una vez y con calma, y después los cumples. Para darles forma, revisa [cómo poner un límite](/preguntas/como-poner-un-limite). Si notas que vives en alerta, con rabia o culpa que no bajan, la guía de [regulación emocional](/guias/regulacion-emocional) ofrece recursos para bajar la activación sin depender de cómo amaneció la otra persona.",
        ],
        bullets: [
          "Primero, elige un momento en que esté sobrio y tú tengas algo de calma, lejos de una pelea reciente.",
          "Segundo, habla desde dos o tres hechos recientes y de cómo te afectaron, sin repasar años de historia.",
          "Tercero, ofrece acompañarlo a una evaluación con una propuesta concreta, y acepta que la decisión es suya.",
          "Cuarto, define qué no vas a financiar ni a cubrir en la casa, y sostenlo aunque haya reclamos.",
          "Quinto, protege tu sueño, tus espacios y tus propios apoyos. Ayudar desde el agotamiento dura poco.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Tengo que esperar a que toque fondo?",
        answer:
          "No. Puedes hablar cuando el patrón ya se nota, aunque la persona siga trabajando. Tocar fondo no es un requisito clínico. Sí hace falta que la otra persona acepte una evaluación para que el trabajo sea con ella.",
      },
      {
        question: "¿Sirve esconder las botellas?",
        answer:
          "Quitar el alcohol de la casa puede ser parte de un plan que la persona ya aceptó. Esconderlo a escondidas, sin acuerdo, suele volverse una pelea y no corta el patrón.",
      },
      {
        question: "¿Y si no quiere hablar?",
        answer:
          "Puedes mantener el límite con la plata y con lo que estás dispuesto a cubrir. También puedes buscar orientación para ti. Forzar una sesión no reemplaza esa decisión.",
      },
      {
        question: "¿Cómo ayudar a una persona alcohólica?",
        answer:
          "Elige un momento en que esté sobria, háblale de hechos concretos y de cómo te afectan, y ofrécele acompañarla a una evaluación sin forzarla. Al mismo tiempo, define límites claros con la plata y la convivencia, y cúmplelos. Cuida también tu sueño y tus apoyos: no puedes controlar su consumo, pero sí lo que tú sostienes.",
      },
      {
        question: "¿Cómo ayudar a un familiar con problema de alcohol que además está deprimido?",
        answer:
          "El alcohol y el ánimo bajo suelen retroalimentarse: el trago alivia por un rato, pero empeora el sueño, la culpa y el desánimo. Propón una evaluación profesional integral que mire ambas cosas juntas, no solo una. Si habla de hacerse daño o de no querer seguir, la seguridad va primero: no lo dejes solo y llama al *4141.",
      },
    ],
    related: [
      { href: "/alcoholismo-chillan", label: "Alcoholismo: qué es y qué señales importan" },
      { href: "/guias/familiar-con-ludopatia", label: "Ayudar a un familiar con adicción al juego" },
      { href: "/preguntas/como-poner-un-limite", label: "Cómo poner un límite" },
      { href: "/psicologo-adicciones-chillan", label: "Información sobre adicciones" },
      { href: "/guias", label: "Guías" },
      { href: "/terapia-online", label: "Terapia online en Chile" },
    ],
    product: EMDR_PRODUCT,
    safety:
      "Si hay ideas de hacerse daño, llama al *4141 (gratuito, 24 horas). Ante temblores, confusión o un antecedente de convulsiones al dejar el alcohol, pide evaluación médica. Salud Responde atiende al 600 360 7777. En una urgencia, llama al 131.",
    sources: [NICE_ALCOHOL, OMS_ALCOHOL, MINSAL_4141, SALUD_RESPONDE],
  },
];

const QUESTION_PAGES: InfoPage[] = [
  {
    cluster: "preguntas",
    slug: "que-es-la-ansiedad-generalizada",
    updated: "2026-11-30",
    navLabel: "Ansiedad generalizada",
    title: "Ansiedad generalizada (TAG): qué es y síntomas",
    h1: "¿Qué es la ansiedad generalizada?",
    description:
      "Qué es el trastorno de ansiedad generalizada (TAG), sus síntomas más frecuentes, en qué se diferencia de un ataque de pánico y cómo se trata.",
    answer:
      "La ansiedad generalizada es una preocupación excesiva y difícil de controlar que aparece la mayor parte de los días, durante meses, y se reparte entre varios temas a la vez: trabajo, salud, familia o plata. Suele acompañarse de tensión, cansancio, irritabilidad, problemas de sueño o dificultad para concentrarse. Reconocerte en esta descripción no es un diagnóstico: eso lo hace un profesional en una evaluación.",
    sections: [
      {
        heading: "Qué es la ansiedad generalizada",
        paragraphs: [
          "El nombre clínico es trastorno de ansiedad generalizada, a veces abreviado TAG. Lo central no es un miedo puntual, sino una preocupación que se estira: termina un tema y aparece otro, y la cabeza queda anticipando lo que podría salir mal aunque no haya nada urgente delante.",
          "Muchas personas lo describen como no poder cortar la preocupación aunque sepan que es desproporcionada. Intentan razonar, distraerse o revisar todo de nuevo, y la inquietud vuelve. Con el tiempo, eso cansa y empieza a ocupar espacio en el trabajo, en las relaciones y en el descanso.",
        ],
      },
      {
        heading: "Síntomas más frecuentes de la ansiedad generalizada",
        paragraphs: [
          "Además de la preocupación, suelen aparecer señales que se mantienen en el día a día. No tienes que reconocerte en todas, y ninguna por sí sola confirma un trastorno.",
          "El cuerpo también participa: puede haber palpitaciones, sensación de falta de aire, malestar en el estómago o mandíbula y hombros apretados durante horas. El detalle de lo que se siente en cada parte del cuerpo, y cuándo conviene una revisión médica, está en [síntomas físicos de la ansiedad](/preguntas/sintomas-fisicos-de-la-ansiedad).",
        ],
        bullets: [
          "Inquietud o sensación de estar con los nervios de punta.",
          "Cansancio que no se explica solo por la actividad del día.",
          "Dificultad para concentrarse o sensación de quedar en blanco.",
          "Irritabilidad, menos paciencia con lo cotidiano.",
          "Tensión muscular sostenida.",
          "Sueño alterado: cuesta dormirse, despiertas a medianoche o no descansas.",
        ],
      },
      {
        heading: "¿Existe el ataque de ansiedad generalizada?",
        paragraphs: [
          "No como término clínico. La ansiedad generalizada no se presenta como un ataque: es una preocupación de fondo, sostenida, que acompaña buena parte de los días. Puede tener momentos más intensos, pero no funciona como una crisis que empieza y termina.",
          "Lo que llega de golpe, con miedo intenso y un pico en minutos, suele corresponder a un ataque de pánico. Esa diferencia, y lo que la gente suele querer decir con «ataque de ansiedad», está explicada en [ataque de ansiedad o de pánico](/preguntas/ataque-de-ansiedad-o-ataque-de-panico).",
        ],
      },
      {
        heading: "Ansiedad generalizada y ataques de pánico",
        paragraphs: [
          "Pueden darse juntos. Una persona puede vivir con la preocupación de fondo y, además, tener crisis de pánico puntuales. Son cuadros distintos, y la guía CG113 de NICE los aborda en un mismo documento. Si te reconoces en ambos, eso se ordena en una evaluación, no con una lista.",
        ],
      },
      {
        heading: "Diferencia con el estrés y con la preocupación normal",
        paragraphs: [
          "Preocuparse es parte de la vida: ante un problema concreto, la preocupación ayuda a prepararse y suele bajar cuando el problema se resuelve. En la ansiedad generalizada, la preocupación sigue aunque el tema cambie o se resuelva, y cuesta frenarla aunque no sirva para nada práctico.",
          "El estrés, en cambio, suele estar más ligado a una carga reconocible, como un periodo de mucho trabajo, y tiende a ceder cuando esa carga baja. La comparación completa está en [ansiedad o estrés](/preguntas/ansiedad-o-estres). Si lo que más te pesa es la cabeza que sigue dando vueltas de noche, revisa [por qué la mente no para](/preguntas/por-que-la-mente-no-para).",
        ],
      },
      {
        heading: "Cómo se trata la ansiedad generalizada",
        paragraphs: [
          "La psicoterapia es parte central del tratamiento. Guías clínicas como la de NICE recomiendan, en particular, la terapia cognitivo-conductual, que trabaja la forma en que se sostiene la preocupación y lo que se hace para manejarla. Qué implica ese enfoque está en [qué es la terapia cognitivo-conductual](/preguntas/que-es-la-terapia-cognitivo-conductual).",
          "En algunos casos también corresponde una evaluación médica o psiquiátrica para considerar medicación. Esa decisión la toma un médico, y muchas veces se combina con la terapia. El camino y los tiempos dependen de cada persona: ninguna página puede decirte cuánto vas a demorar ni qué resultado vas a tener.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Qué es el trastorno de ansiedad generalizada?",
        answer:
          "Es un cuadro de ansiedad en que la preocupación es excesiva, difícil de controlar y se mantiene la mayor parte de los días durante meses, repartida entre varios temas. Se acompaña de síntomas como tensión, cansancio o mal dormir. El diagnóstico lo hace un profesional.",
      },
      {
        question: "¿Cuáles son los síntomas de la ansiedad generalizada?",
        answer:
          "Además de la preocupación constante, suelen aparecer inquietud, cansancio, dificultad para concentrarse, irritabilidad, tensión muscular y problemas de sueño. También puede haber síntomas en el cuerpo, como palpitaciones o malestar digestivo. No hace falta tenerlos todos.",
      },
      {
        question: "¿Existe el ataque de ansiedad generalizada?",
        answer:
          "No como diagnóstico. La ansiedad generalizada es sostenida, no se presenta en forma de ataque. Cuando aparece una crisis brusca con miedo intenso que llega a su máximo en minutos, suele tratarse de un ataque de pánico.",
      },
      {
        question: "¿Se puede tener ansiedad generalizada y ataques de pánico?",
        answer:
          "Sí. Son cuadros distintos que pueden darse en la misma persona: preocupación de fondo la mayor parte del tiempo y, además, crisis puntuales de pánico. Ordenar qué está pasando corresponde a una evaluación.",
      },
      {
        question: "¿La ansiedad generalizada se cura?",
        answer:
          "Se trata, y con tratamiento suele mejorar. La psicoterapia, especialmente la terapia cognitivo-conductual, es una de las opciones que recomiendan las guías clínicas, y a veces se suma medicación indicada por un médico. Cómo evoluciona depende de cada persona.",
      },
    ],
    related: [
      { href: "/preguntas/sintomas-fisicos-de-la-ansiedad", label: "Síntomas físicos de la ansiedad" },
      { href: "/preguntas/ataque-de-ansiedad-o-ataque-de-panico", label: "Ataque de ansiedad o de pánico" },
      { href: "/preguntas/ansiedad-o-estres", label: "Ansiedad o estrés" },
      { href: "/preguntas/por-que-la-mente-no-para", label: "Por qué la mente no para" },
      { href: "/preguntas/que-es-la-terapia-cognitivo-conductual", label: "Terapia cognitivo-conductual" },
    ],
    safety:
      "Si la preocupación viene con ideas de hacerte daño, llama al *4141. Ante dolor de pecho nuevo, desmayo o falta de aire que no cede, llama al 131 o acude a un servicio de urgencia.",
    sources: [NICE_ANSIEDAD, DIPRECE_ANSIEDAD],
  },
  {
    cluster: "preguntas",
    slug: "ataque-de-ansiedad-o-ataque-de-panico",
    updated: "2026-11-28",
    navLabel: "Ataque de ansiedad o de pánico",
    title: "¿Ataque de ansiedad o de pánico? Diferencias y qué hacer",
    h1: "¿Ataque de ansiedad y ataque de pánico son lo mismo?",
    description:
      "No son lo mismo: ataque de pánico es un término clínico y ataque de ansiedad, una expresión común. Cómo se diferencian y qué hacer en el momento.",
    answer:
      "No exactamente. Ataque de pánico es un término clínico, con criterios: un miedo intenso que empieza de golpe y llega a su punto más alto en minutos. Ataque de ansiedad es una expresión de uso común, sin una definición diagnóstica propia: a veces se usa para nombrar un ataque de pánico y otras para un aumento de ansiedad más gradual, ligado a una preocupación.",
    sections: [
      {
        heading: "Qué es un ataque de pánico",
        paragraphs: [
          "Un ataque de pánico es un episodio de miedo intenso que empieza de forma brusca y llega a su máximo en minutos. El cuerpo entra en alarma: corazón acelerado, falta de aire, temblor, sudor o mareo. Suele venir con un miedo muy concreto: a morirte, a perder el control o a volverte loco.",
          "Puede aparecer frente a una situación temida o sin un desencadenante claro, incluso en reposo o de noche. Después la ola baja. La definición completa, con lo que pasa antes y después del episodio, está en [qué es un ataque de pánico](/preguntas/que-es-un-ataque-de-panico).",
        ],
      },
      {
        heading: "Qué suele querer decir «ataque de ansiedad»",
        paragraphs: [
          "No es un diagnóstico. Mucha gente usa la expresión para describir una subida de ansiedad más gradual, ligada a una preocupación o a una situación concreta: una conversación pendiente, una prueba, un problema de plata o de salud. La tensión crece a medida que se acerca el momento o que la preocupación vuelve una y otra vez.",
          "Esa subida puede durar más que un ataque de pánico, con un pico menos marcado. Otras personas, en cambio, dicen ataque de ansiedad cuando lo que vivieron fue un ataque de pánico. Por eso la etiqueta sola no alcanza: orienta más describir cómo empezó, cómo subió y qué miedo apareció.",
        ],
      },
      {
        heading: "Diferencias entre ataque de ansiedad y ataque de pánico",
        paragraphs: [
          "Son descripciones generales para orientarte, no criterios para diagnosticarte. Un mismo episodio puede tener rasgos de ambos.",
        ],
        bullets: [
          "Inicio: el ataque de pánico empieza de golpe; lo que se suele llamar ataque de ansiedad va subiendo de a poco.",
          "Curva: el pánico llega a su máximo en minutos y luego baja; la ansiedad gradual puede mantenerse más tiempo, con un pico menor.",
          "Desencadenante: el pánico puede aparecer sin un motivo claro; la ansiedad gradual suele estar ligada a una preocupación o situación reconocible.",
          "Tipo de miedo: en el pánico aparece el miedo a morir, a perder el control o a volverse loco; en la ansiedad gradual predomina la preocupación por lo que podría pasar.",
          "Qué queda después: tras un ataque de pánico puede quedar el miedo a que se repita y la atención pegada al cuerpo; tras una subida de ansiedad suele quedar cansancio y la preocupación de fondo.",
        ],
      },
      {
        heading: "Síntomas que tienen en común",
        paragraphs: [
          "En los dos el cuerpo puede reaccionar con palpitaciones, respiración corta, tensión, sudor, temblor o malestar en el estómago. Los síntomas por sí solos no dicen cuál de los dos es: importa más cómo empezó el episodio y cómo evolucionó. El listado ordenado, con lo que se siente en cada parte del cuerpo, está en [síntomas físicos de la ansiedad](/preguntas/sintomas-fisicos-de-la-ansiedad).",
          "Si es la primera vez que te pasa, o si hay dolor en el pecho, conviene descartar una causa médica antes de ponerle nombre. No es exagerar: varias de estas sensaciones se parecen a problemas del corazón o de la respiración, y esa revisión le corresponde a un médico.",
        ],
      },
      {
        heading: "Ansiedad generalizada y ataques de pánico",
        paragraphs: [
          "Pueden darse juntos. La ansiedad generalizada se describe como una preocupación sostenida, difícil de cortar, que se estira por muchos temas y se acompaña de tensión, cansancio o mal dormir. Los ataques de pánico son crisis puntuales, de minutos. Una persona puede vivir con la preocupación de fondo y, además, tener picos de pánico.",
          "La guía CG113 de NICE aborda la ansiedad generalizada y el pánico en un mismo documento, como cuadros distintos. Esta página no sirve para diagnosticar ninguno de los dos: si te reconoces en ambas descripciones, eso se ordena en una evaluación. Si lo que dudas es si tu preocupación es ansiedad o estrés, esa comparación está en [ansiedad o estrés](/preguntas/ansiedad-o-estres).",
        ],
      },
      {
        heading: "Qué hacer en el momento",
        paragraphs: [
          "Sea cual sea el nombre, en el momento ayudan cosas simples. No son un tratamiento: son formas de no alimentar la alarma con más lucha.",
          "Los pasos con más detalle están en [qué hacer en un ataque de pánico](/guias/ataque-de-panico-que-hacer). Si el dolor de pecho es intenso, aparece un desmayo o la falta de aire no cede, la prioridad es una evaluación médica de urgencia.",
        ],
        bullets: [
          "Recuerda que la ola sube y después baja. Una frase corta, del tipo esto va a bajar, le da contexto al cuerpo.",
          "Apoya los pies en el suelo y alarga la salida del aire, sin buscar una técnica perfecta.",
          "Nombra algunas cosas que ves alrededor para volver al lugar donde estás.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Un ataque de ansiedad es lo mismo que un ataque de pánico?",
        answer:
          "No siempre. Ataque de pánico es un término clínico: miedo intenso que empieza de golpe y llega a su máximo en minutos. Ataque de ansiedad es una expresión de uso común que algunas personas usan para un ataque de pánico y otras para una subida de ansiedad más gradual.",
      },
      {
        question: "¿Un ataque de ansiedad puede convertirse en uno de pánico?",
        answer:
          "Puede pasar. Una ansiedad que viene subiendo puede, en algún momento, dispararse en un pico brusco con miedo intenso. También puede bajar sin llegar a eso. Lo que distingue al pánico es el inicio brusco y el máximo en minutos.",
      },
      {
        question: "¿Se puede tener ansiedad generalizada y ataques de pánico?",
        answer:
          "Sí, pueden coexistir. La ansiedad generalizada es una preocupación sostenida en el tiempo; los ataques de pánico son crisis puntuales. Reconocerte en ambas descripciones no es un diagnóstico: eso se ordena en una evaluación.",
      },
      {
        question: "¿Cuánto dura un ataque de pánico?",
        answer:
          "El pico suele alcanzarse en minutos y luego baja. El cansancio y el miedo a que vuelva pueden quedarse después. Si los síntomas físicos intensos no bajan o hay dolor de pecho, pide evaluación médica.",
      },
      {
        question: "¿Cuándo conviene consultar?",
        answer:
          "Ante un primer episodio o dolor en el pecho, primero con un médico. Con un profesional de salud mental, cuando los ataques se repiten, cuando empiezas a evitar lugares o situaciones por miedo a que vuelvan, o cuando la ansiedad de fondo no baja entre un episodio y otro.",
      },
    ],
    related: [
      { href: "/preguntas/que-es-la-ansiedad-generalizada", label: "Ansiedad generalizada" },
      { href: "/preguntas/que-es-un-ataque-de-panico", label: "Qué es un ataque de pánico" },
      { href: "/preguntas/sintomas-fisicos-de-la-ansiedad", label: "Síntomas físicos de la ansiedad" },
      { href: "/guias/ataque-de-panico-que-hacer", label: "Qué hacer en un ataque de pánico" },
      { href: "/preguntas/ansiedad-o-estres", label: "Ansiedad o estrés" },
      { href: "/preguntas/que-es-la-terapia-cognitivo-conductual", label: "Terapia cognitivo-conductual" },
    ],
    safety:
      "Dolor de pecho nuevo o intenso, desmayo o falta de aire que no cede: llama al 131 o acude a un servicio de urgencia. Si aparecen ideas de hacerte daño, llama al *4141.",
    sources: [NICE_ANSIEDAD, DIPRECE_ANSIEDAD],
  },
    {
    cluster: "preguntas",
    slug: "que-es-la-erp-para-el-toc",
    updated: "2026-11-28",
    navLabel: "Terapia ERP para el TOC",
    title: "Terapia ERP: qué es en psicología y cómo se aplica al TOC",
    h1: "¿Qué es la terapia ERP para el TOC?",
    description:
      "En psicología, ERP es exposición con prevención de respuesta: te acercas a lo que dispara la obsesión sin hacer el ritual. Cómo se aplica al TOC y qué no es.",
    answer:
      "La terapia ERP es exposición con prevención de respuesta. En el TOC te acercas, de forma planificada, a lo que dispara la obsesión y no haces el ritual que normalmente baja la angustia. La ansiedad puede subir y bajar sin la compulsión. No es el peor miedo el primer día ni un plan para armarla sin evaluación.",
    sections: [
      {
        heading: "Por qué el ritual no cierra el tema",
        paragraphs: [
          "La obsesión trae una alarma (contaminación, daño, duda). El ritual (lavar, revisar, rezar, pedir confirmación, rumiar hasta quedar seguro) baja esa alarma. El alivio enseña que el ritual era necesario. A la siguiente, la duda vuelve más pronto.",
          "La ERP interrumpe esa clase. No discute durante horas si el peligro era real. Ensaya quedarte con la duda sin completar el ritual.",
        ],
      },
      {
        heading: "Cómo se ve en la práctica",
        paragraphs: [
          "Se arma una lista de situaciones de menor a mayor miedo. Se elige una que puedas sostener, se acuerda qué ritual no vas a hacer y se permanece ahí el tiempo pactado. No se parte por la imagen más aterradora ni se hace como castigo. Ese paso se puede conversar por videollamada si el lugar es privado y queda escrito qué ritual no vas a hacer. Cómo funciona ese proceso está en [cómo funciona la terapia psicológica online](/preguntas/como-funciona-la-terapia-psicologica-online). El mapa del formato en Chile está en [psicoterapia online](/terapia-online).",
          "La guía CG31 de NICE considera la TCC que incluye ERP como un tratamiento psicológico principal del TOC. Eso orienta la elección del método. No indica que debas diseñarte una exposición intensa sin evaluación, sobre todo si hay riesgo de daño, de contaminación grave o de horas de ritual.",
        ],
        bullets: [
          "Exposición: acercarte al disparador en un paso acordado.",
          "Prevención de respuesta: no hacer el ritual ni uno escondido.",
          "La ansiedad puede subir antes de bajar. Eso es esperable.",
          "Pedirle a alguien que te confirme que quedó bien suele ser otro ritual.",
        ],
      },
      {
        heading: "Qué no es ERP",
        paragraphs: [
          "No es exponerte al peor miedo el primer día para ver si aguantas. Tampoco es pensar en positivo ni distraerte hasta que se te pase. Si te distraes del todo, no aprendiste que podías estar con la duda.",
          "Los rituales mentales cuentan: repasar, rezar en un orden, o revisar la memoria hasta sentir certeza. Dejar de lavarte las manos y seguir rumiando una hora es una ERP a medias.",
        ],
      },
      {
        heading: "Errores frecuentes",
        paragraphs: [
          "Hacer la exposición y después compensar con un ritual más largo. Pedir que la familia participe del ritual para terminar antes. Medir el éxito solo por si la ansiedad llegó a cero. El éxito temprano es hacer el paso sin el ritual, aunque el nervio siga.",
          "Si el TOC ocupa varias horas del día, esta explicación no alcanza como plan. Sirve para reconocer el método cuando lo converses con quien te evalúe. La página de terapia ERP para el TOC en Chillán es la ficha local: esta pregunta no la reemplaza.",
        ],
      },
      {
        heading: "ERP en distintos tipos de TOC",
        paragraphs: [
          "La lógica es la misma en todos los casos: acercarte al disparador y no hacer el ritual. Lo que cambia es qué se expone y qué ritual se deja de hacer. Cada plan se arma según cómo se presenta el TOC en esa persona.",
          "Cuando las obsesiones son pensamientos, el ritual no siempre se ve: repasar, neutralizar con otra idea, buscar certeza o pedir confirmación. Por eso una parte del trabajo es aprender a reconocer esas respuestas internas antes de dejar de hacerlas. Los ejemplos de abajo son generales y no reemplazan una evaluación, sobre todo si los rituales ocupan buena parte del día.",
        ],
        bullets: [
          "Contaminación: tocar de a poco superficies u objetos que se evitan y no hacer el lavado o la limpieza extra.",
          "Comprobación: revisar la llave, el gas o la puerta una sola vez, o ninguna, y no volver a confirmar.",
          "Simetría u orden: dejar algo levemente desordenado o asimétrico y tolerar la sensación de que no está bien.",
          "Obsesiones de pensamiento puro: como el disparador es un pensamiento, se trabaja también con exposición imaginada o escrita, y se identifican los rituales mentales que reemplazan a los visibles.",
        ],
      },
      {
        heading: "ERP y terapia cognitivo-conductual",
        paragraphs: [
          "La ERP es una forma de terapia cognitivo-conductual (TCC). La guía CG31 de NICE se refiere a la TCC que incluye exposición con prevención de respuesta como tratamiento psicológico del TOC. No es una terapia aparte de la TCC, sino uno de sus métodos, pensado para el ciclo entre obsesión y ritual.",
          "Dentro de la TCC, la ERP suele acompañarse de otras piezas: entender el mapa del TOC, revisar creencias como la necesidad de certeza o la responsabilidad excesiva, y planificar los pasos entre sesiones. Qué es ese enfoque en general está en [qué es la terapia cognitivo-conductual](/preguntas/que-es-la-terapia-cognitivo-conductual). La diferencia entre obsesión y compulsión se explica en [obsesiones y compulsiones](/preguntas/obsesiones-y-compulsiones).",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Qué es la terapia ERP?",
        answer:
          "La terapia ERP, también buscada como ERP terapia, es exposición con prevención de respuesta para el TOC. Te acercas al disparador y no haces el ritual. No es el peor miedo el primer día ni un plan para hacerla sin evaluación.",
      },
      {
        question: "¿ERP y EPR son lo mismo?",
        answer:
          "Sí. En español se dice exposición con prevención de respuesta. Las siglas ERP vienen del nombre en inglés. No es otro tratamiento.",
      },
      {
        question: "¿Tengo que dejar todos los rituales el primer día?",
        answer:
          "No. Se elige un paso. Dejar todo de golpe suele llevar a abandonar y a concluir que no sirvió.",
      },
      {
        question: "¿La medicación reemplaza la ERP?",
        answer:
          "No necesariamente. En cuadros moderados o severos un médico puede indicar fármacos, a veces junto con la terapia. La decisión de medicar no se toma en una página.",
      },
      {
        question: "¿Qué significa ERP en psicología?",
        answer:
          "ERP viene del inglés Exposure and Response Prevention, que en español se dice exposición con prevención de respuesta. Es un método de la terapia cognitivo-conductual que se usa en el TOC: acercarte a lo que dispara la obsesión sin hacer el ritual.",
      },
      {
        question: "¿La ERP es lo mismo que la terapia cognitivo-conductual?",
        answer:
          "No exactamente. La ERP es una forma de terapia cognitivo-conductual, pero no abarca todo lo que es la TCC. La TCC es un enfoque más amplio; la ERP es uno de sus métodos, centrado en el ciclo entre obsesión y ritual.",
      },
      {
        question: "¿Sirve la ERP si las obsesiones son solo pensamientos?",
        answer:
          "La ERP también se aplica cuando las obsesiones son pensamientos sin rituales visibles. En esos casos se trabaja con exposición imaginada o escrita y se identifican los rituales mentales, como repasar, neutralizar o buscar certeza, para dejar de hacerlos. Cómo se adapta a cada caso se define en una evaluación.",
      },
    ],
    related: [
      { href: "/preguntas/obsesiones-y-compulsiones", label: "Obsesiones y compulsiones" },
      { href: "/preguntas/que-es-la-terapia-cognitivo-conductual", label: "Qué es la terapia cognitivo-conductual" },
      { href: "/preguntas/por-que-la-mente-no-para", label: "Por qué la mente no para" },
      { href: "/tratamiento-toc-chillan", label: "Página de atención para TOC" },
      { href: "/terapia-online", label: "Psicoterapia online" },
      { href: "/preguntas/como-funciona-la-terapia-psicologica-online", label: "Cómo funciona la terapia psicológica online" },
    ],
    sources: [NICE_TOC],
  },
  {
    cluster: "preguntas",
    slug: "emdr-autoadministrado-y-terapia",
    updated: "2026-12-06",
    navLabel: "EMDR autoadministrado y terapia",
    title: "EMDR autoadministrado: qué puede y qué no puede",
    h1: "¿El EMDR autoadministrado reemplaza la terapia?",
    description:
      "El ejercicio bilateral del sitio no reemplaza una terapia EMDR. Mira para qué malestar leve puede servir y cuándo tienes que parar. Léelo antes.",
    answer:
      "No. El ejercicio de este sitio no reemplaza una terapia EMDR ni un tratamiento para trauma o TEPT. Es una práctica de estimulación bilateral visual para emoción cotidiana o estrés leve, con la condición de que puedas parar y volver al presente.",
    sections: [
      {
        heading: "EMDR en pocas palabras",
        paragraphs: [
          "EMDR significa desensibilización y reprocesamiento por movimientos oculares. Es una psicoterapia para recuerdos que siguen activos y se hace por fases: primero se revisa tu historia y si estás estable, después se acuerdan recursos para volver al presente, luego se trabaja una memoria concreta alternando la atención con estimulación bilateral, y al final se comprueba cómo quedaste.",
          "Esta página no explica esa terapia. Trata solo del ejercicio digital del sitio, que toma el componente bilateral y nada más. La guía de EMDR desarrolla las fases y para qué se usa el procedimiento profesional.",
        ],
      },
      {
        heading: "Qué incluye el recurso y qué le falta",
        paragraphs: [
          "El ejercicio muestra un punto que se mueve y te permite ajustar la velocidad y la duración. Eso imita solo el componente bilateral. No incluye evaluación de tu historia, preparación de recursos ni el cierre que tiene un procedimiento EMDR completo.",
          "Por eso la página del recurso advierte que no lo uses en crisis, trauma complejo o un trastorno diagnosticado que te desborde. Leer esa advertencia es parte de usarlo bien.",
        ],
      },
      {
        heading: "Cuándo puede tener sentido probarlo",
        paragraphs: [
          "Un malestar moderado, con los pies en el presente: el nervio de una reunión, una discusión que ya terminó, una emoción que da vueltas y no te saca de la realidad. Reserva un rato sin interrupciones, en un lugar donde puedas detenerte.",
          "Si al pensar en el tema aparecen imágenes que no controlas, vergüenza extrema o ganas de hacerte daño, no es material para este ejercicio. Para ahí.",
        ],
        bullets: [
          "Sirve como práctica guiada y gratuita, no como sesión clínica.",
          "Parte por algo leve. No elijas el peor recuerdo para probar.",
          "Si te desorganizas, ciérralo. No completes los sets por disciplina.",
          "Un buen uso incluye leer los límites antes de apretar empezar.",
        ],
      },
      {
        heading: "Qué hacer si se pone intenso",
        paragraphs: [
          "Para el movimiento, nombra tres objetos de la pieza y apoya los pies. No sigas para ver si se te pasa dentro del ejercicio. Intensidad que crece y te desconecta es una señal de detenerte, no de aguantar.",
          "Si eso te pasa con recuerdos de accidentes, violencia o abuso, el paso siguiente es una evaluación con alguien formado en trauma, no otro intento a solas.",
        ],
      },
      {
        heading: "Cómo se relaciona con la guía de EMDR",
        paragraphs: [
          "La guía explica las fases del procedimiento profesional. Esta pregunta responde solo al recurso digital. Leer las dos evita confundir un punto en la pantalla con un tratamiento de TEPT.",
          "La guía de la OMS nombra el EMDR dentro de las terapias para adultos con TEPT cuando lo aplica personal de salud capacitado. Esa frase no se extiende a un ejercicio autónomo.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Es gratis?",
        answer:
          "Sí. El ejercicio está en el sitio y no pide pago. Que sea gratis no lo vuelve adecuado para cualquier malestar.",
      },
      {
        question: "¿Cuántos minutos lo uso?",
        answer:
          "La página del recurso habla de sets breves y de reservar unos 15 a 20 minutos si vas a hacer varios. Para y ajusta si te cansas o te activas de más.",
      },
      {
        question: "¿Puedo usarlo todas las noches para dormirme?",
        answer:
          "No está pensado como inductor del sueño ni como reemplazo de hábitos de higiene del sueño. Si el insomnio ya es el problema, mira esa guía.",
      },
      {
        question: "¿Qué es el EMDR?",
        answer:
          "Es una psicoterapia para recuerdos que siguen disparando miedo, vergüenza o imágenes como si estuvieran pasando ahora. Se hace por fases, con evaluación, preparación y cierre. La estimulación bilateral es una parte del procedimiento, no la terapia entera.",
      },
      {
        question: "¿El EMDR autoadministrado es lo mismo que una terapia EMDR?",
        answer:
          "No. El ejercicio reproduce solo la estimulación bilateral. Le faltan la evaluación de tu historia, la preparación de recursos y el cierre que tiene un procedimiento EMDR completo.",
      },
      {
        question: "¿Puedo hacer EMDR solo?",
        answer:
          "El ejercicio del sitio puedes usarlo a solas, pero solo para malestar leve y sabiendo que puedes pararlo cuando quieras. Recuerdos de trauma, accidentes, violencia o abuso piden una evaluación con alguien formado en trauma, no otro intento a solas. Si aparecen ideas de hacerte daño, deja el ejercicio y llama al *4141.",
      },
    ],
    related: [
      { href: "/guias/que-es-el-emdr", label: "Qué es el EMDR" },
      { href: "/emdr-autoadministrado/ejercicio", label: "Abrir el ejercicio" },
      { href: "/guias/higiene-del-sueno", label: "Higiene del sueño" },
      { href: "/guias/que-es-el-tept", label: "Qué es el TEPT" },
    ],
    product: EMDR_PRODUCT,
    safety:
      "Si aparecen ideas de hacerte daño, deja el ejercicio y llama al *4141. Es gratuito, confidencial y funciona las 24 horas.",
    sources: [OMS_ESTRES, MINSAL_4141],
  },
  {
    cluster: "preguntas",
    slug: "como-saber-si-es-burnout",
    updated: "2026-10-27",
    navLabel: "Cómo saber si es burnout",
    title: "Cómo saber si lo que tienes es burnout",
    h1: "Cómo saber si es burnout",
    description:
      "Tres preguntas para separar un mal mes de un burnout: si el descanso repone, si te distanciaste de la pega y si dudas de tu eficacia. Sin etiqueta.",
    answer:
      "Puede ser burnout si el agotamiento no se va con el descanso, si te distanciaste de tu trabajo con cinismo o indiferencia, y si te sientes menos capaz aunque estés echándole más horas. Una sola semana mala no completa ese cuadro. Semanas en las que el descanso ya no repone, sí se le parecen.",
    sections: [
      {
        heading: "Tres preguntas concretas",
        paragraphs: [
          "Después de un fin de semana sin pendientes, ¿vuelves con algo de energía o partes el lunes igual de vacío? ¿Te importa menos la gente a la que atiendes, enseñas o acompañas, y contestas en seco para que te dejen? ¿Sientes que tu criterio empeoró, aunque nadie te haya mostrado un error claro?",
          "Si respondes que sí a las tres y esto lleva semanas, calza con la descripción de la OMS: agotamiento, distancia mental y menor eficacia, ligados al trabajo. Sigue siendo una orientación, no un diagnóstico que te pongas solo.",
        ],
      },
      {
        heading: "Qué más se le parece",
        paragraphs: [
          "Una depresión puede quitarte energía también en la casa, en cosas que antes te gustaban y no solo en la pega. Un duelo tiene un hecho de pérdida. Un trastorno de sueño puede dejar el mismo cansancio con otra causa. Por eso la palabra burnout no cierra la evaluación.",
          "Tampoco es lo mismo que no te guste tu carrera. Puedes estar en el puesto correcto y en una carga imposible, o en el puesto incorrecto y descansado. Las dos cosas existen.",
        ],
        bullets: [
          "Mal mes: hay un pico y el descanso lo mueve.",
          "Burnout: el descanso ya no cambia el estado de base.",
          "Depresión: el vacío atraviesa áreas que no son el trabajo.",
          "Pueden superponerse. No elijas una etiqueta para evitar la otra.",
        ],
      },
      {
        heading: "Qué hacer con la respuesta",
        paragraphs: [
          "Si es un mal mes, recorta una demanda concreta y cuida el sueño una semana antes de concluir. Si se parece al burnout, mira qué parte es carga del puesto y qué parte es tu disponibilidad sin borde. Las dos se pueden conversar. Solo la segunda depende de ti. Si el horario no da para una sala, el formato para cualquier región está en [terapias online](/terapia-online).",
          "Renunciar, pedir un cambio de funciones o ir a un médico son decisiones distintas. Esta respuesta no elige por ti. Sí deja fuera la idea de que te falta carácter.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Me lo puedo autodiagnosticar?",
        answer:
          "Puedes reconocer el patrón. El nombre clínico o laboral, si hace falta para una licencia o un cambio, lo ve un profesional. La OMS no lo clasifica como enfermedad.",
      },
      {
        question: "¿Si amo mi pega, no puede ser burnout?",
        answer:
          "Puede. El compromiso alto a veces convive con una carga que ya no es sostenible. Que te importe el trabajo no te protege del agotamiento.",
      },
      {
        question: "¿Cuánto tiempo tiene que durar?",
        answer:
          "No hay un número oficial en esta página. Si el descanso dejó de reponer durante varias semanas, ya merece mirarlo en serio.",
      },
    ],
    related: [
      { href: "/guias/burnout-laboral", label: "Guía sobre burnout laboral" },
      { href: "/preguntas/duelo-o-depresion", label: "Duelo o depresión" },
      { href: "/guias/higiene-del-sueno", label: "Higiene del sueño" },
      { href: "/terapia-online", label: "Terapias online" },
    ],
    sources: [OMS_BURNOUT],
  },
  {
    cluster: "preguntas",
    slug: "que-es-el-apego-ansioso",
    updated: "2026-11-09",
    navLabel: "Qué es el apego ansioso",
    title: "Apego ansioso: señales, síntomas y cómo reconocerlo",
    h1: "¿Qué es el apego ansioso y cuáles son sus señales?",
    description:
      "Apego ansioso: señales como revisar el celular o necesitar confirmación. Mira cómo saber si tienes apego ansioso y qué hacer, sin diagnosticarte.",
    answer:
      "El apego ansioso es un patrón: cuando alguien importante se demora, se enfría o no responde, tu alarma de rechazo se enciende rápido. Entre las características están buscar cercanía, revisar señales y no quedarte tranquilo hasta tener una confirmación. Es una descripción de esa reacción, no una enfermedad ni una sentencia.",
    sections: [
      {
        heading: "Cómo se nota en el día",
        paragraphs: [
          "Un mensaje sin respuesta se vuelve una prueba. Preguntas si está todo bien más de una vez. Lees un tono seco como el inicio de un abandono. Si la otra persona pide espacio, el espacio se siente como castigo y no como aire.",
          "También puede aparecer fuera de la pareja: con amistades o en la pega, cuando el silencio de alguien con autoridad te desordena el día. El mapa del apego viene de cómo buscamos cuidado ante una amenaza, no solo del pololeo.",
        ],
      },
      {
        heading: "Cómo saber si tienes apego ansioso",
        paragraphs: [
          "No hay un examen que lo confirme. Lo que puedes mirar son señales que se repiten en tus vínculos: qué haces cuando alguien se demora, cómo interpretas un silencio y qué necesitas para calmarte.",
          "«Síntomas» es una forma de hablar. El apego ansioso no es un diagnóstico del DSM ni de la CIE. Un test en internet no reemplaza una conversación con un profesional. Si en la relación hay control, humillación o miedo, el foco es protegerte. El mapa de los estilos está en [estilos de apego en adultos](/guias/estilos-de-apego).",
        ],
        bullets: [
          "Revisas el celular más de una vez esperando respuesta.",
          "Necesitas confirmación repetida de que todo está bien.",
          "Un silencio o un tono seco lo lees como rechazo.",
          "Te cuesta calmarte si la otra persona no responde.",
          "Preguntas varias veces si está todo bien o si se va a ir.",
          "Si la otra persona pide espacio, lo vives como castigo y no como aire.",
        ],
      },
      {
        heading: "Lo que la alarma intenta conseguir",
        paragraphs: [
          "La persecución (el texto largo, la pregunta repetida, el reclamo) busca recuperar cercanía. A veces lo logra un rato. Otras veces empuja al otro a retirarse, y esa retirada confirma el miedo. El ciclo queda armado entre los dos, no solo dentro de ti.",
          "Verlo no significa que inventes el problema. A veces el otro sí está distante o poco confiable. El patrón ansioso es la velocidad y el tamaño de la historia que completas antes de tener el dato.",
        ],
        bullets: [
          "Esperar unos minutos antes del segundo mensaje.",
          "Pedir un dato concreto: ¿hablamos hoy en la noche?",
          "No revisar el celular como si fuera un examen.",
          "Contarle a alguien que no sea la persona del conflicto, si necesitas bajar la urgencia.",
        ],
      },
      {
        heading: "Qué no ayuda",
        paragraphs: [
          "Decirte que estás loco, o que por tener apego ansioso no puedes querer a nadie. Tampoco sirve un test que te encasilla y te da una lista de defectos. El nombre es útil si te muestra la próxima conducta que puedes cambiar.",
          "Si la relación tiene control, humillación o miedo, el problema no es tu estilo de apego. Ahí el paso es protegerte, no trabajar tu tolerancia a la distancia.",
          "El mapa de los otros estilos está en [estilos de apego en adultos](/guias/estilos-de-apego). Si el ciclo de buscar y retirarse ya es la discusión de la pareja, [comunicación en pareja](/guias/comunicacion-en-pareja) ordena ese circuito. Si conversas el patrón por videollamada, el formato para cualquier región está en [psicoterapia online](/terapia-online).",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Qué es el apego ansioso?",
        answer:
          "Es un patrón: cuando alguien importante se demora, se enfría o no responde, la alarma de rechazo se enciende rápido. Características: buscas cercanía, revisas señales y no te quedas tranquilo hasta tener una confirmación. No es una enfermedad ni una sentencia.",
      },
      {
        question: "¿Cuáles son los síntomas del apego ansioso?",
        answer:
          "Señales que se repiten: revisas el celular esperando respuesta, necesitas confirmación repetida y un silencio se te vuelve rechazo. También puede costarte calmarte si la otra persona no contesta. «Síntomas» es una forma de hablar: no es un diagnóstico del DSM ni de la CIE, y un test en internet no reemplaza una conversación con un profesional.",
      },
      {
        question: "¿Cuáles son las características del apego ansioso?",
        answer:
          "Un mensaje sin respuesta se vuelve una prueba, preguntas si está todo bien más de una vez y un pedido de espacio se siente como castigo. También puede aparecer con amistades o en la pega. No es solo un tema de pareja.",
      },
      {
        question: "¿Se cura?",
        answer:
          "No se habla como de una infección. Las personas pueden responder de otra forma cuando practican y cuando la relación es lo bastante estable. No hay un plazo único.",
      },
      {
        question: "¿Es lo mismo que dependencia emocional?",
        answer:
          "No siempre. La dependencia describe que tu estado queda tomado por el otro. El apego ansioso describe la alarma ante la distancia. Pueden ir juntos. La ficha que los separa de una ruptura y de una relación con control está en Chillán.",
      },
      {
        question: "¿Mi pareja tiene que cambiar para que yo esté bien?",
        answer:
          "Los dos participan del ciclo. Tú puedes cambiar tu parte (la persecución) aunque el otro no haga un proceso. Una relación sostenida en silencio o desprecio no se arregla solo con tu calma.",
      },
    ],
    related: [
      { href: "/guias/estilos-de-apego", label: "Estilos de apego en adultos" },
      { href: "/guias/comunicacion-en-pareja", label: "Comunicación en pareja" },
      { href: "/preguntas/como-poner-un-limite", label: "Cómo poner un límite" },
      { href: "/terapia-online", label: "Psicoterapia online" },
      { href: "/psicologo-ruptura-amorosa-chillan", label: "Ruptura, dependencia y relación tóxica" },
    ],
    sources: [APA_APEGO],
  },
  {
    cluster: "preguntas",
    slug: "duelo-o-depresion",
    updated: "2026-10-23",
    navLabel: "Duelo o depresión",
    title: "Duelo o depresión: cómo distinguirlos",
    h1: "¿Es duelo o depresión?",
    description:
      "El duelo duele en olas y sigue conectado con lo que perdiste. La depresión aplana más áreas de la vida. Pueden coincidir. Una guía para no apurarte.",
    answer:
      "El duelo es la respuesta a una pérdida y suele venir en olas: un día puedes funcionar y al siguiente una canción te deja en el suelo. La depresión es un estado más global, en el que el interés, la energía y la idea de valer se apagan en varias áreas, no solo cuando recuerdas a quien o a lo que perdiste. Pueden ocurrir juntas.",
    sections: [
      {
        heading: "Qué se conserva en el duelo",
        paragraphs: [
          "En un duelo, el dolor está amarrado al hecho: la persona, la relación, la salud, el país que dejaste, el trabajo. A ratos aparece calidez al recordar, o ganas de hacer algo que a esa persona le importaba. La autoestima no tiene por qué caerse entera.",
          "No hay un calendario correcto. La idea de cinco fases obligatorias (negación, rabia, negociación, tristeza y aceptación) es un relato popular, no una regla. Muchas personas no pasan por esas etapas en orden, y eso no significa que lo estén haciendo mal.",
        ],
      },
      {
        heading: "Cuándo se parece más a depresión",
        paragraphs: [
          "Cuando casi nada genera interés, cuando te criticas de forma constante, cuando el cuerpo se frena durante semanas y la pena ya no se organiza alrededor del recuerdo sino de una sensación de vacío general. También cuando aparecen ideas de que no vales o de que otros estarían mejor sin ti. Cómo mirar ánimo, interés y energía sin un test está en [cómo saber si tengo depresión](/preguntas/senales-de-depresion). Si el peso es la culpa y no solo la pena, la ficha es [sentimiento de culpa en Chillán](/psicologo-sentimiento-culpa-chillan).",
          "Esas ideas no son una parte normal que haya que aguantar en silencio. Aunque hayan empezado con una pérdida, merecen una evaluación.",
        ],
        bullets: [
          "Duelo: el dolor se enciende con recordatorios y puede haber treguas.",
          "Depresión: el aplanamiento atraviesa el día, no solo el recuerdo.",
          "Culpa de duelo: ojalá hubiera alcanzado a decirle algo.",
          "Culpa depresiva: soy una carga, no sirvo, dañé todo.",
        ],
      },
      {
        heading: "Qué puedes hacer mientras lo distingues",
        paragraphs: [
          "Mantén una rutina mínima de comida, sueño y una salida corta. Habla de la persona o del hecho con alguien que no te apure a superarlo. Evita decidir cambios grandes (mudanza, renuncia, nueva relación) en las primeras semanas si puedes postergarlos.",
          "Si no comes, no duermes nada o aparecen ideas de muerte, no esperes a tener clara la etiqueta. Pide ayuda el mismo día.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Cuánto debe durar un duelo?",
        answer:
          "No hay un plazo único. Que siga doliendo después de unos meses no demuestra por sí solo una depresión. Que no puedas funcionar en absoluto, sí pide evaluación.",
      },
      {
        question: "¿Hablar de quien murió alarga el duelo?",
        answer:
          "No. Contar recuerdos suele ser parte de integrar la pérdida. Lo que agota es que te obliguen a estar bien o que nadie pueda escuchar.",
      },
      {
        question: "¿Un duelo por una separación cuenta?",
        answer:
          "Sí. También el duelo por una salud, una migración o un proyecto. La pérdida no tiene que ser una muerte para doler en serio.",
      },
    ],
    related: [
      { href: "/preguntas/senales-de-depresion", label: "Cómo saber si tengo depresión" },
      { href: "/guias/duelo-etapas-y-mitos", label: "Etapas y mitos del duelo" },
      { href: "/guias/acompanar-a-alguien-en-duelo", label: "Cómo acompañar a alguien en duelo" },
      { href: "/preguntas/cuanto-dura-un-duelo", label: "Cuánto dura un duelo" },
      { href: "/guias/regulacion-emocional", label: "Regulación emocional" },
      { href: "/psicologo-duelo-chillan", label: "Página de atención por duelo" },
      { href: "/psicologo-depresion-chillan", label: "Página de atención por depresión" },
    ],
    safety:
      "Si piensas en hacerte daño o en querer morir, llama ahora al *4141. Es gratuito, confidencial y atiende las 24 horas desde celular o fijo.",
    sources: [MINSAL_4141, SALUD_RESPONDE],
  },
  {
    cluster: "preguntas",
    slug: "por-que-la-mente-no-para",
    navLabel: "Por qué la mente no para",
    title: "Por qué la mente no para de pensar",
    h1: "Por qué la mente no para de pensar",
    description:
      "Si tu mente no para de pensar, puede ser rumiación: dar vueltas al mismo tema sin llegar a una acción. Mira qué la echa a andar y qué la empeora.",
    answer:
      "La mente no para porque está tratando de cerrar una amenaza o una pena que no tiene un cierre claro. Eso se llama rumiación cuando das vueltas al mismo tema sin llegar a una acción. Resolver un problema tiene un paso siguiente. Rumiar se siente igual de urgente y no produce ese paso.",
    sections: [
      {
        heading: "Rumiación y problema no son iguales",
        paragraphs: [
          "Resolver suena así: mañana escribo el correo y pido el plazo. Rumiar suena así: por qué soy así, qué van a pensar, qué habría pasado si, durante cuarenta minutos y sin una acción al final. El tema puede ser real. El modo no avanza.",
          "La rumiación mantiene el ánimo bajo y la ansiedad alta porque el cerebro sigue en la escena. Intentar no pensar en eso suele traer el pensamiento de vuelta, igual que cuando te prohíbes imaginar un objeto.",
        ],
      },
      {
        heading: "Qué lo echa a andar",
        paragraphs: [
          "Cansancio, cafeína tarde, una conversación a medias y la costumbre de revisar el día en la cama. También la idea de que, si piensas un poco más, vas a quedar seguro. En el TOC esa búsqueda de certeza se vuelve un ritual mental. En la ansiedad, se vuelve anticipación.",
          "No necesitas una causa profunda para empezar a notarlo. La hora y el lugar ya te dan una pista: si siempre es de noche y en la cama, el tratamiento del hábito de la cama importa tanto como el contenido del pensamiento.",
        ],
        bullets: [
          "Ponle un límite de horario: lo veo mañana a las 9, con luz.",
          "Escribe la acción, no el ensayo de la conversación.",
          "Si no hay acción posible hoy, el tema se pospone. No se resuelve de madrugada.",
          "Sal de la cama si llevas un rato dando vueltas.",
        ],
      },
      {
        heading: "Un ensayo de diez minutos",
        paragraphs: [
          "Elige un momento del día, no la hora de dormir, y escribe durante diez minutos todo lo que la mente repite. Después subraya solo lo que tiene un paso concreto. El resto se queda en la hoja. Mañana puedes repetir. No es un diario infinito.",
          "Si al escribir aparecen ideas de hacerte daño, cierra la hoja y pide ayuda. Esa rumiación no se trata con un ejercicio de agenda.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Pensar mucho es inteligencia?",
        answer:
          "Analizar un problema puede ser útil. Dar vueltas sin una acción, de noche y con angustia, es rumiación. La diferencia está en si aparece un paso.",
      },
      {
        question: "¿Meditar lo detiene?",
        answer:
          "Una práctica de atención puede ayudarte a notar que estás rumiando. No es obligatorio ni es un curso de este sitio. Si meditar te deja peor, no insistas solo.",
      },
      {
        question: "¿Es TOC?",
        answer:
          "No por el solo hecho de pensar de más. En el TOC suele haber obsesiones y rituales para bajar la alarma. Si reconoces eso, lee la pregunta sobre la ERP.",
      },
    ],
    related: [
      { href: "/guias/higiene-del-sueno", label: "Higiene del sueño" },
      { href: "/preguntas/que-es-la-erp-para-el-toc", label: "Qué es la ERP para el TOC" },
      { href: "/preguntas/obsesiones-y-compulsiones", label: "Obsesiones y compulsiones" },
      { href: "/preguntas/procrastinacion-y-ansiedad", label: "Procrastinación y ansiedad" },
      { href: "/preguntas/ansiedad-o-estres", label: "Ansiedad y estrés" },
      { href: "/guias/regulacion-emocional", label: "Regulación emocional" },
    ],
    safety:
      "Si los pensamientos incluyen hacerte daño, llama al *4141. No uses un ejercicio a solas para eso.",
    sources: [NICE_ANSIEDAD, NICE_TOC, MINSAL_4141],
  },
  {
    cluster: "preguntas",
    slug: "como-poner-un-limite",
    navLabel: "Cómo poner un límite",
    title: "Cómo poner un límite sin sentirte culpable",
    h1: "Cómo poner un límite sin sentirte culpable",
    description:
      "Un límite dice lo que tú vas a hacer, no cómo debe portarse el otro. Una forma breve de decirlo y qué hacer con la culpa que aparece después.",
    answer:
      "Un límite es una decisión sobre tu conducta: a qué hora dejas de responder, qué tema no conversas en ese momento, qué ayuda puedes dar y cuál no. No es una orden para que el otro cambie de personalidad. La culpa aparece seguido, sobre todo si aprendiste que decir que no equivale a fallarle a alguien.",
    sections: [
      {
        heading: "Una frase que se puede decir",
        paragraphs: [
          "Prueba esta estructura: veo que necesitas esto, yo puedo hacer esta parte, y esto otro no lo voy a hacer. Por ejemplo: puedo hablar hoy veinte minutos, y no voy a seguir la conversación si hay gritos. O: el informe lo entrego el viernes, y no voy a revisarlo esta noche.",
          "Mientras más explicas, más material das para que te convenzan. Una razón breve alcanza. Repetir la misma frase, con calma, funciona mejor que un discurso nuevo cada vez.",
        ],
      },
      {
        heading: "La culpa no demuestra que esté mal",
        paragraphs: [
          "La culpa avisa que alguien puede molestarse o que tú te ves como la persona que siempre está. Es una emoción, no un veredicto. Si cada límite te hace volver atrás a los diez minutos, el otro aprende que insistir funciona.",
          "Otra cosa es el daño. Si dices que no por castigar, o si el límite esconde un desprecio, la culpa tiene otro dato. Un límite sano se puede explicar sin humillar.",
        ],
        bullets: [
          "Habla de tu conducta, no del carácter del otro.",
          "Elige un límite chico y cúmplelo una semana.",
          "No lo negocies en el momento de más rabia.",
          "Si hay miedo a una reacción violenta, prioriza seguridad antes que la frase perfecta.",
        ],
      },
      {
        heading: "En la pega y en la casa no suena igual",
        paragraphs: [
          "En la pega, un límite claro es un horario o una prioridad: esto lo hago hoy y esto queda para mañana, ¿cuál prefieres? En la casa, puede ser una tarea de cuidado: puedo ir el sábado en la tarde, y no puedo quedarme la semana entera.",
          "Si el otro se enoja, eso no anula el límite. Puedes reconocer la molestia sin retirar lo que dijiste. Me doy cuenta de que te frustra, y igual no voy a poder hoy.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Poner un límite es egoísta?",
        answer:
          "Es egoísta usar al otro. Decir qué puedes cumplir te deja disponible de verdad para esa parte, en vez de decir que sí y resentirte.",
      },
      {
        question: "¿Y si se enojan?",
        answer:
          "Es posible. Un límite no incluye la obligación de que el otro lo aplauda. Si la reacción es amenaza o violencia, el problema ya no es la frase: busca apoyo.",
      },
      {
        question: "¿Cuántas veces lo repito?",
        answer:
          "Las que hagan falta, con la misma frase. Cambiar la explicación cada vez invita a reabrir el trato.",
      },
    ],
    related: [
      { href: "/guias/regulacion-emocional", label: "Regulación emocional" },
      { href: "/guias/burnout-laboral", label: "Burnout laboral" },
      { href: "/preguntas/que-es-el-apego-ansioso", label: "Qué es el apego ansioso" },
      { href: "/psicologo-sentimiento-culpa-chillan", label: "Información sobre la culpa" },
      { href: "/guias/familiar-con-problema-de-alcohol", label: "Familiar con problema de alcohol" },
    ],
    sources: [APA_APEGO],
  },
  {
    cluster: "preguntas",
    slug: "sintomas-fisicos-de-la-ansiedad",
    updated: "2026-11-07",
    navLabel: "Síntomas físicos de la ansiedad",
    title: "Síntomas físicos de la ansiedad en el cuerpo",
    h1: "Síntomas físicos de la ansiedad: qué se siente en el cuerpo",
    description:
      "Palpitaciones, falta de aire, sudor, boca seca o tensión: qué se siente en el cuerpo con ansiedad y cuándo un síntoma pide evaluación médica.",
    answer:
      "Los síntomas físicos de la ansiedad pueden sentirse en el corazón, la respiración, el estómago, los músculos o el sueño. Palpitaciones, falta de aire, tensión y malestar digestivo están entre los que más se describen. Esas sensaciones son reales. Un síntoma no confirma por sí solo un trastorno, y un dolor de pecho nuevo o muy intenso pide una revisión médica.",
    sections: [
      {
        heading: "Qué se describe con más frecuencia",
        paragraphs: [
          "La guía NICE de ansiedad generalizada y pánico agrupa, entre otras, palpitaciones, sudor, temblor, boca seca, dificultad para respirar, molestia en el pecho, náuseas, mareo y tensión muscular. También aparecen cansancio, irritabilidad y un sueño que no repone. No tienes que cumplir la lista entera.",
          "El cuerpo entra en alarma aunque el peligro no esté delante. Por eso puedes tener el pulso rápido sentado en la pega, o el estómago revuelto antes de una conversación. Nombrar la sensación no la borra. Te permite no tratarla, de entrada, como una prueba de que algo catastrófico ya está pasando.",
        ],
        bullets: [
          "Corazón acelerado o latidos que notas de golpe.",
          "Aire corto, suspiro frecuente o pecho apretado.",
          "Estómago, náusea o diarrea cuando sube la preocupación.",
          "Mandíbula, hombros o manos tensas durante horas.",
        ],
      },
      {
        heading: "Ansiedad del día y ataque de pánico",
        paragraphs: [
          "La ansiedad puede quedarse como fondo: preocupación difícil de cortar, cuerpo inquieto, evitación. Un ataque de pánico es un pico de minutos, con miedo intenso y síntomas físicos muy marcados. Si el pico es lo que te asusta, la guía de qué hacer en el momento y la pregunta sobre el ataque ordenan esa diferencia.",
          "Que el episodio baje no demuestra que fue solo ansiedad, ni que fue un infarto. Si el dolor de pecho es nuevo, se va al brazo, viene con desmayo o no cede, la evaluación es médica. La psicología no reemplaza esa revisión.",
        ],
      },
      {
        heading: "Qué puedes hacer cuando el cuerpo ya está encendido",
        paragraphs: [
          "Baja el ritmo de una cosa a la vez. Apoya los pies en el suelo, alarga la salida del aire y nombra tres objetos que ves. No es un tratamiento. Es una forma de no alimentar la alarma con más lucha. La guía de regulación emocional explica por qué aguantar en silencio y explotar después no es lo mismo que bajar la activación. Si después conversas esto por videollamada, el formato en Chile está en [terapia online](/terapia-online) y la hora, paso a paso, en [cómo es una sesión de psicología online](/preguntas/como-es-una-sesion-de-psicologia-online).",
          "Si el malestar es leve y de un día cargado, el ejercicio de estimulación bilateral del sitio sirve para conocer esa sensación en un marco acotado. No lo uses en medio de un pánico que no puedes guardar, ni para un recuerdo de trauma. La propia página del ejercicio lo dice.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Cuáles son los síntomas físicos de la ansiedad?",
        answer:
          "Los que más se describen son palpitaciones, falta de aire, tensión muscular, malestar digestivo y un sueño que no repone. No tienes que cumplir la lista entera. Un dolor de pecho nuevo, intenso o que no cede se mira con un médico antes de ponerle el nombre de ansiedad.",
      },
      {
        question: "¿Si me late el corazón tengo ansiedad?",
        answer:
          "Puede ser una alarma de ansiedad y puede ser otra cosa. Un episodio nuevo, intenso o con dolor de pecho se mira con un médico. La etiqueta viene después, no antes de descartar lo urgente.",
      },
      {
        question: "¿Respirar profundo siempre ayuda?",
        answer:
          "A algunas personas les baja la activación. A otras, fijarse en la respiración la sube. Prueba con calma, en un momento que no sea el peor, y quédate con lo que tu cuerpo tolera.",
      },
      {
        question: "¿Estos síntomas significan que necesito medicación?",
        answer:
          "No se deduce de una lista. Hay personas que trabajan la ansiedad con terapia y hay casos en que un médico evalúa un fármaco. Esta página no indica medicamentos.",
      },
    ],
    related: [
      { href: "/preguntas/que-es-la-ansiedad-generalizada", label: "Ansiedad generalizada" },
      { href: "/psicologo-ansiedad-chillan", label: "Ansiedad: qué es y cómo se trabaja" },
      { href: "/guias/regulacion-emocional", label: "Cómo se regula una emoción" },
      { href: "/preguntas/ansiedad-o-estres", label: "Ansiedad o estrés" },
      { href: "/guias/ataque-de-panico-que-hacer", label: "Qué hacer en un ataque de pánico" },
      { href: "/preguntas/que-es-un-ataque-de-panico", label: "Qué es un ataque de pánico" },
      { href: "/preguntas/ataque-de-ansiedad-o-ataque-de-panico", label: "Ataque de ansiedad o de pánico" },
      { href: "/terapia-online", label: "Psicoterapia online" },
      { href: "/preguntas/como-es-una-sesion-de-psicologia-online", label: "Cómo es una sesión de psicología online" },
    ],
    product: EMDR_PRODUCT,
    safety:
      "Dolor de pecho nuevo, desmayo o falta de aire que no cede: llama al 131 o acude a urgencia. Si hay ideas de hacerte daño, llama al *4141. Salud Responde atiende al 600 360 7777.",
    sources: [NICE_ANSIEDAD, DIPRECE_ANSIEDAD, MINSAL_4141],
  },
  {
    cluster: "preguntas",
    slug: "senales-de-baja-autoestima",
    updated: "2026-10-28",
    navLabel: "Señales de autoestima baja",
    title: "Autoestima baja: qué es, señales y cuándo consultar",
    h1: "Señales de autoestima baja",
    description:
      "La autoestima baja se nota al evitar, compararte y descartar un logro. Cómo se reconoce, de dónde suele venir, qué hacer esta semana y cuándo consultar.",
    answer:
      "La autoestima baja es un modo repetido de leerte como menos capaz o menos digno de cuidado. No es un defecto de carácter ni un test de internet. Las señales se notan en lo que haces: evitas, te disculpas de más, te comparas y descartas un logro apenas aparece. Una lista no diagnostica.",
    sections: [
      {
        heading: "Cómo se reconocen",
        paragraphs: [
          "La crítica suele sonar como un hecho: si me equivoco en esto, confirmo que no sirvo. El elogio se explica por suerte o por lástima. Pedir algo cuesta más que ceder, y ceder después deja rabia. No hace falta que todas las señales estén presentes.",
          "También se ve en el cuerpo y en la agenda: hombros tensos antes de hablar, revisar el mensaje diez veces, no postular, no decir que no. La guía de [regulación emocional](/guias/regulacion-emocional) ayuda a separar la emoción del veredicto. La culpa de decir que no no demuestra que el límite esté mal: de eso habla [cómo poner un límite](/preguntas/como-poner-un-limite).",
        ],
        bullets: [
          "Compararte y salir siempre perdiendo, aunque el dato no alcance.",
          "Evitar una tarea para no sentir la vergüenza de hacerla mal.",
          "Pedir perdón por ocupar espacio, una pregunta o un descanso.",
          "Quedarte en relaciones o pegas donde el trato ya te achica.",
        ],
      },
      {
        heading: "Causas generales",
        paragraphs: [
          "A veces el modo viene de una historia de crítica, de comparación constante o de un entorno donde equivocarse se pagaba caro. A veces aparece junto a ánimo bajo o ansiedad, y a veces no. Esta página no atribuye una causa única ni un origen familiar obligatorio.",
          "No es modestia. La modestia puede reconocer un límite real. La autoestima baja convierte un error chico en una identidad. Un día inseguro después de una mala noticia tampoco es el patrón: el patrón es la lectura que se repite cuando las pruebas cambian y la conclusión sobre ti no cambia.",
        ],
      },
      {
        heading: "Qué puedes hacer esta semana",
        paragraphs: [
          "Anota tres momentos en que la frase sobre ti fue más dura que el hecho. Al lado, escribe qué hiciste: evitaste, te adelantaste a pedir perdón, o seguiste. No tienes que corregirlo todo el mismo día. Ver la secuencia ya es información.",
          "Si la autocrítica te deja el cuerpo muy activo por un malestar leve, el [ejercicio bilateral](/emdr-autoadministrado) del sitio es un recurso para esa activación cotidiana. No procesa una historia de humillación grave ni reemplaza una evaluación. Si la crítica incluye hacerte daño, deja el ejercicio y llama.",
        ],
      },
      {
        heading: "Cuándo consultar",
        paragraphs: [
          "Conviene conversarlo si el modo ya te saca de postular, de decir que no o de quedarte en vínculos donde el trato te achica, y si eso lleva semanas. Una lista leída de noche no alcanza como plan. Qué puedes esperar de esa conversación es mirar el patrón: el hecho, la frase dura sobre ti y lo que hiciste después. No es un puntaje ni un elogio frente al espejo.",
          "La página de [baja autoestima en Chillán](/psicologo-baja-autoestima-chillan) cuenta cómo se plantea ese trabajo, incluido el perfeccionismo y el impostor, que se le parecen y no son lo mismo. Esta pregunta se queda en las señales. No fija un plazo. Si no puedes ir a una sala, el formato de [psicólogo online](/terapia-online) explica la videollamada en Chile. Cómo funciona ese proceso está en [cómo funciona la terapia psicológica online](/preguntas/como-funciona-la-terapia-psicologica-online). Cómo es una hora está en [cómo es una sesión de psicología online](/preguntas/como-es-una-sesion-de-psicologia-online). Si la duda es si ese formato puede servir, está en [¿la terapia online funciona?](/preguntas/la-terapia-online-funciona).",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Qué es la autoestima baja?",
        answer:
          "Es un modo repetido de leerte como menos capaz o menos digno de cuidado. Se nota al evitar, compararte y descartar un logro. No es, por sí sola, un diagnóstico.",
      },
      {
        question: "¿La baja autoestima es una enfermedad?",
        answer:
          "No es, por sí sola, un diagnóstico. Puede acompañar ansiedad, ánimo bajo u otras dificultades. Una evaluación mira el conjunto, no una frase suelta.",
      },
      {
        question: "¿Elogiarme frente al espejo lo cambia?",
        answer:
          "Una frase bonita que no te crees suele durar poco. Sirve más registrar el hecho, la crítica y la conducta que la siguió, y practicar una acción distinta en un caso chico.",
      },
      {
        question: "¿Un día inseguro cuenta como señal?",
        answer:
          "Un día después de una mala noticia no es el patrón. La señal es la lectura que se repite aunque el hecho cambie.",
      },
    ],
    related: [
      { href: "/psicologo-baja-autoestima-chillan", label: "Baja autoestima: cómo se trabaja" },
      { href: "/guias/regulacion-emocional", label: "Regulación emocional" },
      { href: "/preguntas/como-poner-un-limite", label: "Cómo poner un límite" },
      { href: "/preguntas/por-que-la-mente-no-para", label: "Por qué la mente no para" },
      { href: "/primera-consulta-psicologo-chillan", label: "Qué ocurre en una primera consulta" },
      { href: "/terapia-online", label: "Psicólogo online: terapia online en Chile" },
      { href: "/preguntas/como-funciona-la-terapia-psicologica-online", label: "Cómo funciona la terapia psicológica online" },
      { href: "/preguntas/como-es-una-sesion-de-psicologia-online", label: "Cómo es una sesión de psicología online" },
      { href: "/preguntas/la-terapia-online-funciona", label: "¿La terapia online funciona?" },
    ],
    product: EMDR_PRODUCT,
    safety:
      "Si la autocrítica incluye ideas de hacerte daño, llama al *4141. Salud Responde atiende al 600 360 7777. Esta lectura no reemplaza esa llamada.",
    sources: [NHS_AUTOESTIMA, MINSAL_4141],
  },
  {
    cluster: "preguntas",
    slug: "obsesiones-y-compulsiones",
    updated: "2026-10-27",
    navLabel: "Obsesiones y compulsiones",
    title: "Obsesiones y compulsiones: cómo distinguirlas en el TOC",
    h1: "Obsesiones y compulsiones en el TOC",
    description:
      "Obsesiones y compulsiones no son lo mismo: la obsesión alarma y la compulsión intenta bajar esa alarma. Cómo distinguirlas, sin un test ni un diagnóstico.",
    answer:
      "En el TOC, la obsesión es el pensamiento, la imagen o el impulso que llega sin que lo invites y sube la alarma. La compulsión es lo que haces, con las manos o con la mente, para bajar esa alarma. No son lo mismo: una es la duda y la otra es el intento de cerrarla.",
    sections: [
      {
        heading: "Cómo se ve una obsesión",
        paragraphs: [
          "Llega sola y se siente urgente. Puede ser una imagen de contaminación, una duda de si cerraste la puerta, un impulso que te asusta o la idea de que vas a hacer daño. No la elegiste. Tratar de empujarla fuera suele devolverla más fuerte.",
          "Pensar mucho en un problema no alcanza para llamarlo obsesión. En la rumiación das vueltas a un tema y no aparece un paso. En la obsesión del TOC la alarma pide un acto concreto para quedar seguro. Si lo que se repite es la mente de noche, sin ritual, la pregunta sobre por qué la mente no para está más cerca.",
        ],
      },
      {
        heading: "Cómo se ve una compulsión",
        paragraphs: [
          "Es el acto que baja la alarma un rato: lavar, revisar, rezar en un orden, pedir que alguien te confirme que quedó bien, o repasar la memoria hasta sentir certeza. El alivio enseña que el acto era necesario. A la siguiente, la duda vuelve más pronto.",
          "Un ritual mental cuenta. Dejar de lavarte las manos y seguir rumiando una hora no corta la compulsión: la cambia de lugar. La guía NICE CG31 trata la exposición con prevención de respuesta como parte de la TCC para el TOC. Esta página solo distingue las dos piezas. El método está en la pregunta sobre la ERP.",
        ],
        bullets: [
          "Obsesión: la alarma. Compulsión: lo que haces para apagarla.",
          "Pedir confirmación a la familia suele ser otra compulsión.",
          "Evitar el disparador también mantiene el circuito.",
          "Una lista leída en internet no pone el nombre de TOC.",
        ],
      },
      {
        heading: "Por qué se encadenan",
        paragraphs: [
          "La obsesión abre una amenaza y la compulsión la cierra en falso. El cerebro registra que, sin el ritual, el peligro seguía. Por eso la siguiente obsesión pide el mismo acto, o uno más largo. Discutir durante horas si el peligro era real alimenta la duda.",
          "La ERP ensaya quedarte con la duda sin completar el ritual, en un paso acordado. No se parte por la imagen más aterradora. Si el TOC ocupa varias horas del día, esta distinción no alcanza como plan. Sirve para reconocer las dos partes cuando lo converses con quien te evalúe. Si esa conversación es por videollamada, el formato en Chile está en [terapia psicológica online](/terapia-online).",
        ],
      },
      {
        heading: "Qué no corresponde a un ejercicio suelto",
        paragraphs: [
          "Una obsesión no se trabaja con un punto que se mueve en la pantalla. El ejercicio bilateral del sitio es para malestar leve y cotidiano, y la propia página pide que lo pares si aparecen imágenes que no puedes guardar. No es un tratamiento del TOC ni de un trauma.",
          "Si el malestar es una preocupación del día, sin ritual, puedes leer la guía de regulación emocional. Si aparecen ideas de hacerte daño, deja cualquier ejercicio y llama.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Pensar mucho es una obsesión?",
        answer:
          "No por sí solo. La obsesión del TOC trae alarma y empuja a un ritual para bajarla. Dar vueltas sin un acto de cierre se parece más a la rumiación.",
      },
      {
        question: "¿Un ritual mental cuenta como compulsión?",
        answer:
          "Sí. Repasar, rezar en un orden o revisar la memoria hasta quedar seguro es una compulsión, aunque nadie lo vea.",
      },
      {
        question: "¿Esto se trabaja con ERP?",
        answer:
          "La ERP es el método en que te acercas al disparador y no haces el ritual. La pregunta sobre la ERP lo explica. La página de Chillán es la de atención. Ninguna de las dos diagnostica.",
      },
    ],
    related: [
      { href: "/preguntas/que-es-la-erp-para-el-toc", label: "Qué es la ERP para el TOC" },
      { href: "/tratamiento-toc-chillan", label: "Terapia ERP para el TOC en Chillán" },
      { href: "/preguntas/por-que-la-mente-no-para", label: "Por qué la mente no para" },
      { href: "/preguntas/que-es-la-terapia-cognitivo-conductual", label: "Qué es la terapia cognitivo-conductual" },
      { href: "/guias/regulacion-emocional", label: "Regulación emocional" },
      { href: "/terapia-online", label: "Terapia psicológica online" },
    ],
    safety:
      "Si hay ideas de hacerte daño o de querer morir, llama al *4141 (gratuito, 24 horas). Salud Responde atiende al 600 360 7777. En una urgencia, llama al 131. Esta lectura no reemplaza esa llamada.",
    sources: [NICE_TOC, MINSAL_4141, SALUD_RESPONDE],
  },
  {
    cluster: "preguntas",
    slug: "procrastinacion-y-ansiedad",
    updated: "2026-10-19",
    navLabel: "Procrastinación y ansiedad",
    title: "Procrastinación y ansiedad: por qué postergas la tarea",
    h1: "Procrastinación y ansiedad",
    description:
      "Postergar puede ir con ansiedad: evitas el malestar de empezar, no solo la tarea. Qué mantiene el circuito y qué puedes mirar en un paso chico.",
    answer:
      "A veces postergas porque la tarea trae una emoción que no quieres sentir: vergüenza de hacerla mal, miedo a empezar o la presión de que tiene que salir perfecta. La ansiedad y la postergación se empujan. No es solo desorden ni un horario que te falta.",
    sections: [
      {
        heading: "Cómo se arma el circuito",
        paragraphs: [
          "Ves la tarea y el cuerpo se apura: el pecho, la mandíbula o la cabeza. Abres otra cosa más fácil. El alivio es inmediato y la tarea queda más grande. Al día siguiente el mismo roce parte más alto, porque ahora también está la culpa de haberla dejado.",
          "El circuito se parece al de una evitación. No hace falta un diagnóstico para notarlo. Hace falta ver qué emoción aparece justo antes de cambiar de pestaña.",
        ],
        bullets: [
          "La tarea chica se siente enorme cuando el miedo es a hacerla mal.",
          "Empezar por el correo, el aseo o el celular baja la alarma un rato.",
          "La culpa llega después y vuelve más difícil sentarte.",
          "Un plazo más corto no corta el circuito si la emoción sigue igual.",
        ],
      },
      {
        heading: "Ansiedad y la tarea que crece",
        paragraphs: [
          "La ansiedad del día puede ser una preocupación que no se suelta. Aquí se engancha con una acción concreta que evitas. Si además la mente rumia de noche el mismo pendiente, la pregunta sobre por qué la mente no para ordena esa parte. Son piezas distintas del mismo cansancio.",
          "Perfeccionismo y postergación se acompañan seguido: si solo cuenta el resultado impecable, empezar se siente como un examen. Un borrador feo de diez minutos es un dato, no una prueba de capacidad.",
        ],
      },
      {
        heading: "Un paso chico, no un sistema nuevo",
        paragraphs: [
          "Elige una tarea que quepa en diez minutos y escribe la primera acción visible: abrir el archivo, una frase, el enunciado. Pon un temporizador. Cuando suene, te detienes aunque quede el resto. El aprendizaje es que pudiste estar con el malestar un rato, no que terminaste el semestre.",
          "Si al sentarte el cuerpo queda muy activado por un malestar leve, el ejercicio bilateral del sitio es un recurso para esa activación cotidiana. No es para una crisis, un trauma ni una obsesión con ritual. Léelo antes de abrirlo.",
        ],
      },
      {
        heading: "Cuándo el patrón pide otra mirada",
        paragraphs: [
          "Si la postergación ya te saca de los estudios, de la pega o del sueño durante semanas, esta explicación no alcanza como plan. La página de procrastinación en los estudios en Chillán describe ese motivo. Esta pregunta se queda en el circuito.",
          "Si junto con evitar aparecen ideas de hacerte daño, o dejas de comer y de dormir, pide ayuda el mismo día. Un temporizador no es la herramienta para eso.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Postergar es pereza?",
        answer:
          "La pereza es una palabra suelta. En este circuito hay una emoción incómoda justo antes de cambiar de tarea, y un alivio corto después. Mirar esa secuencia es más útil que el apodo.",
      },
      {
        question: "¿Es ansiedad o es el hábito de dejarlo para después?",
        answer:
          "Pueden ir juntos. La ansiedad sube al ver la tarea y el hábito es la salida que ya conoces. Separarlos ayuda a elegir un paso chico en vez de pelear con el carácter.",
      },
      {
        question: "¿El ejercicio bilateral sirve para ponerme a estudiar?",
        answer:
          "Sirve, si acaso, para un malestar leve antes de empezar. No ordena la materia ni reemplaza una evaluación cuando el patrón ya te limita la semana.",
      },
    ],
    related: [
      { href: "/psicologo-procrastinacion-estudios-chillan", label: "Procrastinación en los estudios" },
      { href: "/preguntas/por-que-la-mente-no-para", label: "Por qué la mente no para" },
      { href: "/psicologo-ansiedad-chillan", label: "Ansiedad: qué es y cómo se trabaja" },
      { href: "/preguntas/ansiedad-o-estres", label: "Ansiedad o estrés" },
      { href: "/guias/regulacion-emocional", label: "Regulación emocional" },
    ],
    product: EMDR_PRODUCT,
    safety:
      "Si hay ideas de hacerte daño, llama al *4141. Es gratuito, confidencial y atiende las 24 horas. Salud Responde atiende al 600 360 7777. En una urgencia, llama al 131.",
    sources: [NICE_ANSIEDAD, MINSAL_4141, SALUD_RESPONDE],
  },
  {
    cluster: "preguntas",
    slug: "senales-de-depresion",
    updated: "2026-10-20",
    navLabel: "Señales de depresión",
    title: "Cómo saber si tengo depresión: señales, no un test",
    h1: "Cómo saber si tengo depresión",
    description:
      "Cómo saber si lo que sientes se parece a depresión: ánimo, interés y energía bajos durante semanas, qué no alcanza para llamarlo así y cuándo consultar.",
    answer:
      "No hay un test en esta página que te diga si tienes depresión. Lo que se mira es si el ánimo, el interés o la energía vienen bajos la mayor parte de los días, durante semanas, y si eso ya cambia el sueño, la comida, la pega o los vínculos. Un mal día, o una pena pegada a una pérdida, no alcanza para poner el nombre.",
    sections: [
      {
        heading: "Qué suele describir quien consulta",
        paragraphs: [
          "La hoja informativa de la OMS sobre la depresión habla de un ánimo bajo o de una pérdida de interés y de placer que se sostiene en el tiempo, junto con menos energía. En la vida diaria eso se parece a despertar sin ganas, a que las cosas que antes te importaban no muevan nada, y a un cansancio que no se explica solo por una mala noche.",
          "También puede cambiar el sueño (mucho o casi nada), el apetito, la concentración y la idea que tienes de ti. Una autocrítica constante, o la sensación de ser una carga, entra en esa descripción. Una coincidencia con este párrafo no confirma un diagnóstico.",
        ],
        bullets: [
          "El ánimo bajo ocupa la mayor parte del día, no solo un rato.",
          "El interés cae en varias áreas, no solo en una tarea que te carga.",
          "La energía no vuelve con un fin de semana de descanso.",
          "El patrón se mide en semanas, no en una tarde difícil.",
        ],
      },
      {
        heading: "Qué no alcanza para llamarlo depresión",
        paragraphs: [
          "Una semana pesada en la pega, una pelea o un examen pueden bajarte el ánimo y eso no es, por sí solo, una depresión. Si al bajar la exigencia vuelves a comer, a dormir y a interesarte, estás más cerca del estrés que de un cuadro depresivo. La pregunta sobre ansiedad o estrés ordena esa diferencia cuando la alarma es lo que predomina.",
          "Tampoco sirve una lista leída de noche para ponerte el nombre. Anotar duración, sueño e interés te da un lenguaje más preciso si después conversas con alguien. No reemplaza esa conversación.",
        ],
      },
      {
        heading: "Duelo y depresión no son la misma pena",
        paragraphs: [
          "El duelo duele en olas y sigue conectado con lo que perdiste. La depresión aplana más áreas, incluso cuando no hay un recordatorio. Pueden coincidir. La pregunta de duelo o depresión recorre esa distinción con más calma. Esta página se queda en las señales del ánimo bajo.",
          "Si la pena empezó con una pérdida y ya no puedes funcionar en absoluto, no esperes a tener clara la etiqueta. Pide ayuda el mismo día.",
        ],
      },
      {
        heading: "Malestar leve y lo que este sitio no reemplaza",
        paragraphs: [
          "Si lo que tienes es un malestar leve del día, sin semanas de ánimo caído y sin ideas de hacerte daño, el ejercicio de estimulación bilateral del sitio es un recurso para esa activación cotidiana. Léelo antes de abrirlo. No es un tratamiento de la depresión, no procesa un trauma y no sirve en una crisis.",
          "Cuando el patrón ya cambia el sueño, la pega o los vínculos durante semanas, la página de depresión en Chillán es la de atención. Esta pregunta no reserva una hora ni promete un plazo.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Una lista de internet diagnostica depresión?",
        answer:
          "No. Orienta qué mirar: duración, interés, energía y cómo está el día. El nombre lo pone una evaluación, no una coincidencia con un párrafo.",
      },
      {
        question: "¿Es depresión o es duelo?",
        answer:
          "El duelo se enciende con la pérdida y puede tener treguas. La depresión aplana más áreas de la vida. Pueden ir juntas. La otra pregunta lo distingue con más detalle.",
      },
      {
        question: "¿El ejercicio bilateral sirve si creo que estoy deprimido?",
        answer:
          "Solo si el malestar es leve y cotidiano. No trata una depresión de semanas, un trauma ni una crisis. Si hay ideas de hacerte daño, deja el ejercicio y llama.",
      },
    ],
    related: [
      { href: "/psicologo-depresion-chillan", label: "Depresión: información y atención en Chillán" },
      { href: "/preguntas/duelo-o-depresion", label: "Duelo o depresión" },
      { href: "/preguntas/por-que-la-mente-no-para", label: "Por qué la mente no para" },
      { href: "/guias/regulacion-emocional", label: "Regulación emocional" },
      { href: "/emdr-autoadministrado", label: "Ejercicio bilateral para un malestar leve" },
    ],
    product: EMDR_PRODUCT,
    safety:
      "Si hay ideas de hacerte daño o de querer morir, llama ahora al *4141. Es gratuito, confidencial y atiende las 24 horas. Salud Responde atiende al 600 360 7777. En una urgencia, llama al 131. Esta lectura no reemplaza esa llamada.",
    sources: [OMS_DEPRESION, MINSAL_4141, SALUD_RESPONDE],
  },
  {
    cluster: "preguntas",
    slug: "que-es-un-trauma-psicologico",
    updated: "2026-10-25",
    navLabel: "Qué es un trauma psicológico",
    title: "Trauma psicológico: qué es y en qué difiere del TEPT",
    h1: "Qué es un trauma psicológico",
    description:
      "Un trauma psicológico es la marca de un hecho que la alarma no archivó. En qué se diferencia del TEPT, cómo se reconoce y cuándo conviene consultar.",
    answer:
      "Un trauma psicológico es la marca que deja un hecho que superó lo que podías integrar en ese momento: una amenaza, violencia, un accidente, o haber visto que otra persona estaba en peligro. El hecho ya pasó y la alarma, la imagen o la vergüenza siguen. No todo momento difícil es un trauma, y no todo trauma es un trastorno de estrés postraumático.",
    sections: [
      {
        heading: "Cómo se reconoce",
        paragraphs: [
          "Un despido, una pelea o una decepción duelen y no por eso son un trauma. El trauma se parece más a esto: el sistema de alarma no archivó el hecho. Un ruido, un olor, una fecha o una cercanía física traen la escena, o te dejan en guardia como si todavía estuviera pasando.",
          "La gravedad la miras por el efecto en tu semana, no por si otra persona lo consideraría suficiente. Un mal día de pega, sin esa alarma, no entra en esta definición.",
        ],
        bullets: [
          "El recuerdo vuelve solo, en imágenes, sueños o en el cuerpo.",
          "Evitas lugares, conversaciones o personas para no activarte.",
          "La vergüenza o la culpa se sienten presentes, no como un dato viejo.",
          "Un hecho difícil que ya quedó archivado no es, por sí solo, este nombre.",
        ],
      },
      {
        heading: "Causas generales",
        paragraphs: [
          "Puede dejar marca un abuso, violencia en la casa, un asalto, un accidente o haber presenciado que otra persona estaba en peligro. No hace falta que el hecho haya salido en las noticias.",
          "Tampoco todo hecho grave deja un trauma. Hay personas que lo atraviesan y el recuerdo no toma la semana. El nombre no se pone por el tamaño del hecho, sino por cómo quedó la alarma. Esta página no da una cifra ni una causa única.",
        ],
      },
      {
        heading: "Qué puedes hacer, y qué no",
        paragraphs: [
          "Si al leer esto la alarma sube mucho, cierra la página. No hace falta terminar el texto para demostrar que puedes. Anotar, cuando estés más estable, si el recuerdo vuelve solo y qué evitas te da un lenguaje para una conversación. No es una evaluación.",
          "El [ejercicio de estimulación bilateral](/emdr-autoadministrado) es para un estrés leve del día, sin imágenes que no puedes guardar. No lo uses para reprocesar un abuso, un accidente, un TEPT o una crisis. Si la escena vuelve y no puedes dejarla, la propia página pide que lo pares.",
          "La guía de la OMS de 2013 nombra, para adultos con TEPT, terapias centradas en el trauma, entre ellas la cognitivo-conductual y el EMDR, cuando las aplica personal de salud capacitado. El EMDR no es un punto en una pantalla. Las fases están en [qué es la terapia EMDR](/guias/que-es-el-emdr).",
        ],
      },
      {
        heading: "Cuándo consultar",
        paragraphs: [
          "Conviene conversarlo si el recuerdo organiza la semana, si evitas cada vez más o si la vergüenza se siente de ahora. El TEPT es el cuadro en que esa marca limita la vida. [Qué es el TEPT](/guias/que-es-el-tept) recorre esas señales. No son sinónimos.",
          "Qué hace quien evalúa un recuerdo activo está en [qué hace un especialista en estrés postraumático](/preguntas/que-hace-un-especialista-en-estres-postraumatico). La atención con EMDR en Chillán está en [terapia EMDR en Chillán](/terapia-emdr-chillan). La ficha local del cuadro es [estrés postraumático en Chillán](/estres-postraumatico-chillan). Si el hecho fue un abuso en la infancia, la pregunta [cómo ayuda la terapia tras un abuso en la infancia](/preguntas/como-ayuda-la-terapia-tras-abuso-en-la-infancia) sigue desde ahí, sin pedir el relato completo.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Todo hecho grave deja un trauma?",
        answer:
          "No. Hay personas que atraviesan un hecho grave y el recuerdo no toma el control de la semana. El nombre no se pone por el tamaño del hecho, sino por cómo quedó la alarma.",
      },
      {
        question: "¿Trauma y TEPT son lo mismo?",
        answer:
          "No. El trauma es la marca del hecho. El TEPT es un cuadro en que esa marca sigue limitando la vida. La guía de TEPT lo distingue. Esta página no diagnostica.",
      },
      {
        question: "¿Puedo usar el ejercicio bilateral si el tema es un trauma?",
        answer:
          "No para reprocesar ese recuerdo. El ejercicio es para un malestar leve y cotidiano. Si aparecen imágenes que no puedes guardar, páralo.",
      },
    ],
    related: [
      { href: "/guias/que-es-el-tept", label: "Qué es el TEPT" },
      { href: "/preguntas/que-hace-un-especialista-en-estres-postraumatico", label: "Qué hace un especialista en estrés postraumático" },
      { href: "/guias/que-es-el-emdr", label: "Qué es el EMDR" },
      { href: "/terapia-emdr-chillan", label: "EMDR en Chillán: página de atención" },
      { href: "/estres-postraumatico-chillan", label: "Estrés postraumático en Chillán" },
      { href: "/preguntas/emdr-autoadministrado-y-terapia", label: "Límites del ejercicio bilateral" },
      { href: "/emdr-autoadministrado", label: "Ejercicio bilateral para un malestar leve" },
      { href: "/preguntas/como-ayuda-la-terapia-tras-abuso-en-la-infancia", label: "Terapia tras un abuso en la infancia" },
    ],
    product: EMDR_PRODUCT,
    safety:
      "Si hay ideas de hacerte daño o de querer morir, llama al *4141 (gratuito, 24 horas). Salud Responde atiende al 600 360 7777. En una urgencia, llama al 131. Esta lectura no reemplaza esa llamada.",
    sources: [OMS_ESTRES, MINSAL_4141, SALUD_RESPONDE],
  },
  {
    cluster: "preguntas",
    slug: "como-ayuda-la-terapia-tras-abuso-en-la-infancia",
    updated: "2026-11-03",
    navLabel: "Terapia tras maltrato o abuso",
    title: "Terapia para adultos tras maltrato o abuso en la infancia",
    h1: "¿Cómo ayuda la terapia a un adulto que vivió maltrato o abuso en la infancia?",
    description:
      "Cómo puede acompañar la terapia a un adulto que vivió maltrato o abuso en la infancia: sin el relato completo, sin un plazo y a tu ritmo.",
    answer:
      "La terapia puede acompañar a un adulto que vivió maltrato o abuso en la infancia cuando la vergüenza, las imágenes o la guardia alta siguen en la semana. No pide el relato completo el primer día y no promete un plazo ni un resultado. Esta pregunta explica eso. No diagnostica y no abre una ciudad.",
    sections: [
      {
        heading: "Qué puede quedar años después",
        paragraphs: [
          "Un maltrato o un abuso, también sexual, puede dejar la alarma encendida: el hecho ya pasó y vuelven imágenes, sueños o una vergüenza que se siente de ahora. Aquí cuentan el maltrato físico, el maltrato emocional (gritos, humillación, amenazas), la negligencia y el abuso sexual. Ninguno pesa más que otro en esta lectura. No todo momento difícil es un trauma, y no todo trauma es un trastorno de estrés postraumático. La pregunta de qué es un trauma psicológico separa esas palabras. La guía de TEPT sigue con el cuadro.",
          "Que haya ocurrido en la infancia no cierra el tema en la adultez. Tampoco lo convierte, por sí solo, en un diagnóstico. Sirve notar si el recuerdo organiza la semana. El nombre lo pone una evaluación, no esta lectura.",
        ],
        bullets: [
          "No tienes que contar el hecho con todo el detalle para empezar a hablar.",
          "Puedes parar. Eso es parte de la conversación, no una falla.",
          "La culpa o la vergüenza pueden sentirse presentes aunque el hecho haya sido de otra persona.",
          "Una coincidencia con este párrafo no confirma un TEPT.",
        ],
      },
      {
        heading: "Qué puede hacer una conversación, y qué no",
        paragraphs: [
          "El ritmo lo marcas tú. En la página de atención el orden que se nombra es este: primero un poco más de calma, y el trabajo del recuerdo cuando tú lo decides. No hay obligación de entrar al peor momento el primer día.",
          "El secreto profesional se mantiene. La excepción que esa página ya escribe es un riesgo vital o un menor en peligro actual. Esta pregunta no agrega otra.",
          "No hay un número de horas que sirva para todos ni una promesa de cómo vas a terminar. Si buscas la atención en Chillán, esa es otra URL. Esta se queda en la explicación.",
        ],
      },
      {
        heading: "TEPT, EMDR y el ejercicio del sitio",
        paragraphs: [
          "La guía de la OMS de 2013 sobre condiciones relacionadas con el estrés nombra, para adultos con TEPT, terapias centradas en el trauma. Entre ellas están la terapia cognitivo-conductual focalizada en el trauma y el EMDR, cuando las aplica personal de salud capacitado. Que una guía las nombre no dice cuál te corresponde ni en cuántas horas.",
          "El EMDR no es un punto que se mueve en una pantalla. El procedimiento completo incluye evaluación, preparación y cierre. Las fases están en la guía de qué es el EMDR. La página de EMDR en Chillán es la de atención con ese método. No certifica un resultado.",
          "El ejercicio de estimulación bilateral del sitio es para un malestar leve. No lo uses para reprocesar un abuso, un accidente o un TEPT. Si aparecen imágenes que no puedes guardar, la propia página pide que lo pares.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Tengo que contar lo que pasó?",
        answer:
          "No. Puedes hablar de lo que puedas y parar cuando quieras. El relato completo no es la entrada.",
      },
      {
        question: "¿Si fue en la infancia y ahora soy adulto, igual se conversa?",
        answer:
          "Sí se puede conversar. Que el hecho haya sido en la infancia no cierra el tema. Esta lectura no pone un plazo ni un resultado.",
      },
      {
        question: "¿Puedo usar el ejercicio bilateral para este recuerdo?",
        answer:
          "No para reprocesarlo. El ejercicio es para un malestar leve. Si la escena vuelve y no puedes dejarla, páralo.",
      },
      {
        question: "¿Y si fue maltrato y no abuso sexual?",
        answer:
          "También se puede conversar. El maltrato físico, el emocional y la negligencia son motivos para hablarlo, igual que el abuso sexual. No necesitas ordenar los hechos ni probar que fue grave para pedir una evaluación.",
      },
    ],
    related: [
      { href: "/psicologo-abuso-sexual-chillan", label: "Atención en Chillán por abuso sexual" },
      { href: "/superar-trauma-infancia-chillan", label: "Trauma de infancia en Chillán" },
      { href: "/preguntas/que-es-un-trauma-psicologico", label: "Qué es un trauma psicológico" },
      { href: "/guias/que-es-el-tept", label: "Qué es el TEPT" },
      { href: "/guias/que-es-el-emdr", label: "Qué es el EMDR" },
      { href: "/terapia-emdr-chillan", label: "EMDR en Chillán: página de atención" },
      { href: "/preguntas/emdr-autoadministrado-y-terapia", label: "Límites del ejercicio bilateral" },
      { href: "/preguntas/como-funciona-la-terapia-psicologica-online", label: "Cómo funciona la terapia online" },
    ],
    product: EMDR_PRODUCT,
    safety:
      "Si hay ideas de hacerte daño o de querer morir, llama al *4141 (gratuito, 24 horas). Salud Responde atiende al 600 360 7777. En una urgencia, llama al 131. La página de atención también deja Fono Denuncia (600 400 0101) y Fono Familia (149). Esta lectura no reemplaza esa llamada.",
    sources: [OMS_ESTRES, MINSAL_4141, SALUD_RESPONDE],
  },
  {
    cluster: "preguntas",
    slug: "como-es-una-sesion-de-psicologia-online",
    updated: "2026-12-02",
    navLabel: "Cómo es la hora",
    crumbParent: { label: "Terapia online", href: "/terapia-online" },
    title: "¿Cómo es una sesión de psicología online? Paso a paso",
    h1: "¿Cómo es una sesión de psicología online?",
    description:
      "Una sesión de psicología online es una videollamada de 50 minutos, paso a paso: enlace, lugar privado y un cierre. No es un chat ni una urgencia.",
    answer:
      "Una sesión de psicología online es una videollamada de 50 minutos. Antes llega un enlace. Entras desde un lugar con puerta, con cámara y micrófono. La hora parte por un punto de la semana, se queda en ese punto y cierra con un paso para los días que vienen. No es un chat ni una urgencia.",
    sections: [
      {
        heading: "1. Antes de la hora",
        paragraphs: [
          "El enlace llega antes, de Zoom, Google Meet u otra videollamada. Prueba cámara y micrófono. Elige una pieza con puerta, donde la conversación no tenga público. Si la casa es ruidosa, unos audífonos ayudan. Deja los avisos del celular en silencio.",
          "Conviene estar sentado, no en un traslado. Si entras a mitad de un viaje, la hora se gasta en acomodarte. Llegas con un punto de la semana: una situación, un pensamiento que se repitió o algo que intentaste.",
        ],
      },
      {
        heading: "2. Al entrar",
        paragraphs: [
          "Te conectas a la hora desde un computador, una tablet o un celular. Se confirma que se escucha y que nadie más está en la pieza. La hora son 50 minutos, los mismos de una sesión presencial.",
          "El secreto profesional es el mismo que en una sala. Lo que cambia es tu entorno: si alguien puede oír desde el pasillo, la reserva baja aunque la otra persona no esté en la misma ciudad.",
        ],
      },
      {
        heading: "3. Durante los 50 minutos",
        paragraphs: [
          "Los primeros minutos se van en comprobar que se escucha y que estás a solas. Después la conversación se queda en el punto que trajiste. Hacia el final anotas un paso chico. No hay un guion de minutos que sirva para todas las horas: el orden es ese. No es un recuento de toda la vida ni un chat que sigue después.",
          "Se ve parte del lenguaje del cuerpo, según el encuadre de la cámara. Si la conexión se corta, en la página de atención está escrito que se retoma o se reprograma sin un cobro extra por ese corte. Esta ficha describe una hora. Cómo se retoma el mismo hilo la semana siguiente es otra pregunta.",
        ],
      },
      {
        heading: "4. Al cerrar",
        paragraphs: [
          "La hora tiene cierre. Puedes anotar un paso para los días que vienen: algo concreto, no un propósito enorme. Después se corta la llamada. No queda un chat abierto para seguir la sesión por mensajes.",
          "Cómo se organiza el proceso de una semana a la otra está en [cómo funciona la terapia psicológica online](/preguntas/como-funciona-la-terapia-psicologica-online). El mapa para cualquier región está en [psicoterapia online](/terapia-online).",
        ],
      },
      {
        heading: "5. Qué no es esta hora",
        paragraphs: [
          "No reemplaza una urgencia médica ni una crisis con riesgo. Si hay ideas de hacerte daño, esa llamada es el *4141, Salud Responde o el 131, no una sesión programada.",
          "Tampoco explica cómo funciona la terapia psicológica online de una semana a la otra. Esa respuesta está en [cómo funciona la terapia psicológica online](/preguntas/como-funciona-la-terapia-psicologica-online): la continuidad, el paso entre sesiones y qué pide la modalidad. Aquí solo está el recorrido de una videollamada.",
          "Tampoco responde si el formato puede servir: eso está en [¿la terapia online funciona?](/preguntas/la-terapia-online-funciona). El mapa del formato está en [terapia online](/terapia-online). La atención local, con sala en Chillán, es [psicólogo online en Chillán](/psicologo-online-chillan). Esta ficha se queda en cómo es la hora.",
        ],
      },
      {
        heading: "6. Si se corta la conexión o te interrumpen",
        paragraphs: [
          "Si la imagen se congela o se cae la llamada, vuelve a entrar con el mismo enlace. Muchas veces basta con eso. Si la conexión sigue inestable, apagar la cámara un rato puede ayudar a que pase el audio. Si te cuesta escuchar, dilo apenas pase: repetir una frase es mejor que adivinarla.",
          "Conviene preguntar al principio qué se hace si pasa, y no resolverlo en medio del corte. Si la hora no se puede retomar, en la página de atención está escrito que se retoma o se reprograma sin un cobro extra por ese corte. Esta ficha no agrega otras reglas.",
          "Si alguien entra a la pieza o golpea la puerta, avisa y pausa. No hace falta seguir hablando como si nada: la conversación se retoma cuando vuelves a estar a solas. Si pasa seguido, vale la pena revisar el lugar o el horario. Lo que toca a privacidad, plataformas y datos está en [¿es segura la terapia online?](/guias/terapia-online-es-segura).",
        ],
      },
      {
        heading: "7. Primera hora y horas siguientes",
        paragraphs: [
          "La primera hora suele incluir ponerse de acuerdo en el motivo de consulta: qué te trae, qué te gustaría que cambie y cómo se va a trabajar. También es un buen momento para preguntar lo práctico, por ejemplo qué hacer si se corta la conexión.",
          "Las horas siguientes retoman el hilo. Traes un punto de la semana, a veces el paso que anotaste la vez anterior, y la conversación sigue desde ahí. No hay una estructura fija que se repita igual cada semana ni un número de horas que sirva para todos.",
          "Cómo se sostiene ese hilo de una semana a otra está en [cómo funciona la terapia psicológica online](/preguntas/como-funciona-la-terapia-psicologica-online). Cuánto puede durar un proceso completo es otra pregunta: [cuánto dura una terapia psicológica](/preguntas/cuanto-dura-una-terapia-psicologica).",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Cómo es una sesión de psicología online?",
        answer:
          "Es una videollamada de 50 minutos. Llega un enlace, entras desde un lugar privado y la hora cierra con un paso para la semana. No es un chat ni una urgencia.",
      },
      {
        question: "¿Qué plataforma se usa?",
        answer:
          "Zoom, Google Meet u otra videollamada. El enlace se envía antes de la hora. No hace falta instalar algo distinto de lo que ya uses para una reunión.",
      },
      {
        question: "¿Es igual de reservada que una sala?",
        answer:
          "El secreto profesional se mantiene. La reserva de tu lado depende del lugar: puerta, audífonos si hace falta, y que nadie más esté en la pieza.",
      },
      {
        question: "¿Puedo estar en otra región de Chile?",
        answer:
          "La videollamada es para quien está en Chile, con horario compatible, conexión y un lugar privado. La consulta presencial está en Chillán. Esta página no abre sedes en otras ciudades.",
      },
      {
        question: "¿Cuánto dura una sesión de psicología online?",
        answer:
          "Dura 50 minutos, lo mismo que una sesión presencial. Cuánto dura un proceso completo es otra pregunta, que se responde en la ficha sobre cuánto dura una terapia psicológica.",
      },
      {
        question: "¿Qué necesito para una sesión por videollamada?",
        answer:
          "Una conexión estable, cámara, micrófono y un lugar privado, idealmente una pieza con puerta. Si la casa es ruidosa o hay gente cerca, unos audífonos ayudan. Sirve un computador, una tablet o un celular.",
      },
      {
        question: "¿Qué pasa si se corta internet en plena sesión?",
        answer:
          "Vuelve a entrar con el mismo enlace. Si no se puede seguir, la página de atención indica que se retoma o se reprograma sin un cobro extra por ese corte.",
      },
    ],
    related: [
      { href: "/terapia-online", label: "Terapia online" },
      { href: "/preguntas/como-funciona-la-terapia-psicologica-online", label: "¿Cómo funciona la terapia psicológica online?" },
      { href: "/preguntas/la-terapia-online-funciona", label: "¿La terapia online funciona?" },
      { href: "/psicologo-online-chillan", label: "Psicólogo online en Chillán" },
      { href: "/terapia-online-vs-presencial-chillan", label: "Online y presencial" },
      { href: "/guias/terapia-online-es-segura", label: "¿Es segura la terapia online?" },
      { href: "/preguntas/cuanto-dura-una-terapia-psicologica", label: "¿Cuánto dura una terapia psicológica?" },
    ],
    safety:
      "Una videollamada no es una urgencia. Si hay ideas de hacerte daño o de querer morir, llama ahora al *4141. Es gratuito, confidencial y atiende las 24 horas. Salud Responde atiende al 600 360 7777. En una urgencia, llama al 131.",
    sources: [MINSAL_4141, SALUD_RESPONDE],
  },
  {
    cluster: "preguntas",
    slug: "como-funciona-la-terapia-psicologica-online",
    updated: "2026-11-23",
    navLabel: "Cómo funciona el proceso",
    crumbParent: { label: "Terapia online", href: "/terapia-online" },
    title: "Cómo funciona la terapia psicológica online",
    h1: "¿Cómo funciona la terapia psicológica online?",
    description:
      "Cómo funciona la terapia online en Chile por videollamada: coordinas una hora, recibes un enlace, te conectas desde un lugar privado y sigues cada semana.",
    answer:
      "La terapia psicológica online funciona por videollamada, como un proceso entre semanas: coordinas una hora, recibes un enlace, te conectas en un lugar privado y retomas el mismo hilo la semana siguiente. El minuto a minuto de esa hora está en [cómo es una sesión de psicología online](/preguntas/como-es-una-sesion-de-psicologia-online). El mapa para cualquier región está en [terapia online y psicoterapia online](/terapia-online).",
    sections: [
      {
        heading: "De una semana a la siguiente",
        paragraphs: [
          "Partes por un tema que puedas nombrar. En la hora se trabaja ese punto. Al cerrar puedes anotar un paso chico para los días que vienen. La semana siguiente se retoma qué pasó con ese paso, no se empieza de cero cada vez.",
          "Sin esa continuidad, la videollamada se parece a una conversación suelta. El formato pide tratar la hora como una cita: llegar, quedarte el tiempo y volver. Al inicio, lo más habitual es una vez por semana. El plazo total no es el mismo para todo el mundo y esta página no lo fija.",
        ],
        bullets: [
          "Varias horas con el mismo tema, no una conversación suelta.",
          "Un paso entre sesiones, concreto y revisable.",
          "Al volver se mira qué pasó con ese paso.",
          "El minuto a minuto de una sola hora está en la otra pregunta.",
        ],
      },
      {
        heading: "Qué pide la modalidad, no el minuto a minuto",
        paragraphs: [
          "Para que el proceso ocurra hacen falta internet que no se corte cada minuto, cámara, micrófono y una pieza con puerta cada vez que te conectas. Computador, tablet o celular alcanzan. Si compartes pieza y no hay forma de hablar con reserva, el formato deja de cuidar la confidencialidad y la continuidad se traba.",
          "El enlace, la entrada, los 50 minutos y el cierre de una sola hora no se explican aquí. Eso es [cómo es una sesión de psicología online](/preguntas/como-es-una-sesion-de-psicologia-online). Esta pregunta responde cómo funciona la terapia psicológica online: un proceso entre semanas.",
        ],
      },
      {
        heading: "Qué cambia respecto de una sala",
        paragraphs: [
          "No hay traslado. La privacidad depende de tu casa u oficina, no de una sala ya reservada. Se ve parte del lenguaje del cuerpo. En un malestar muy intenso, la videollamada pide un lugar seguro. La sala puede sentirse más contenida si prefieres salir de la casa.",
          "El secreto profesional es el mismo. La comparación está en [terapia online y presencial](/terapia-online-vs-presencial-chillan). Si la duda es si el formato puede servir, está en [¿la terapia online funciona?](/preguntas/la-terapia-online-funciona).",
        ],
      },
      {
        heading: "Qué no responde esta pregunta",
        paragraphs: [
          "No dice si te va a servir. No describe el minuto a minuto. No pone un precio. La boleta y el reembolso Isapre, sin copiar un monto, están en [reembolso Isapre en la terapia online](/preguntas/reembolso-isapre-terapia-online). El formato para cualquier región de Chile está en [terapias online](/terapia-online). La atención con sala en Chillán es [psicólogo online en Chillán](/psicologo-online-chillan).",
          "La videollamada es para quien está en Chile. Esta ficha no abre sedes en otras ciudades. Qué revisar antes de decidir con quién atenderte está en [cómo elegir psicólogo online en Chile](/guias/como-elegir-psicologo-online).",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Cómo funciona la terapia psicológica online?",
        answer:
          "Como un proceso por videollamada: hora con inicio y cierre, un enlace, un lugar privado y un paso que se retoma la semana siguiente. No es un chat ni una sesión única suelta.",
      },
      {
        question: "¿Puedo alternar online y presencial?",
        answer:
          "Sí, si hay una sala a la que puedas ir. La videollamada y la consulta en Chillán se pueden alternar. El trabajo sigue siendo el mismo proceso, con otra puerta de entrada.",
      },
      {
        question: "¿Dónde está el paso a paso de la hora?",
        answer:
          "En la pregunta de cómo es una sesión de psicología online. Esta página se queda en el proceso entre semanas.",
      },
      {
        question: "¿Qué pasa si se corta internet?",
        answer:
          "En la página de atención está escrito que se retoma la conexión o se reprograma, sin un cobro extra por ese corte.",
      },
    ],
    related: [
      { href: "/terapia-online", label: "Terapias online" },
      { href: "/preguntas/como-es-una-sesion-de-psicologia-online", label: "¿Cómo es una sesión de psicología online?" },
      { href: "/preguntas/reembolso-isapre-terapia-online", label: "Reembolso Isapre en la terapia online" },
      { href: "/preguntas/la-terapia-online-funciona", label: "¿La terapia online funciona?" },
      { href: "/psicologo-online-chillan", label: "Psicólogo online en Chillán" },
      { href: "/terapia-online-vs-presencial-chillan", label: "Terapia online y presencial" },
    ],
    safety:
      "Una videollamada no es una urgencia. Si hay ideas de hacerte daño o de querer morir, llama ahora al *4141. Es gratuito, confidencial y atiende las 24 horas. Salud Responde atiende al 600 360 7777. En una urgencia, llama al 131.",
    sources: [MINSAL_4141, SALUD_RESPONDE],
  },
  {
    cluster: "preguntas",
    slug: "que-hace-un-especialista-en-estres-postraumatico",
    updated: "2026-11-26",
    navLabel: "Especialista en TEPT",
    title: "¿Qué hace un especialista en estrés postraumático?",
    h1: "¿Qué hace un especialista en TEPT?",
    description:
      "Qué mira un especialista en TEPT: si el recuerdo sigue activo, la evitación y la alerta. Qué terapias nombra la OMS. Guía informativa, no un directorio.",
    answer:
      "Un especialista en TEPT, o en estrés postraumático, evalúa si un recuerdo sigue activo y limita la semana, y conoce terapias centradas en el trauma. No pone ese nombre porque leíste una lista. Qué es el cuadro está en [qué es el TEPT](/guias/que-es-el-tept). Esta pregunta se queda en qué hace esa persona.",
    sections: [
      {
        heading: "Qué mira en una evaluación",
        paragraphs: [
          "Mira si el hecho ya pasó y el cuerpo sigue reaccionando como si estuviera pasando: imágenes, pesadillas o la sensación de estar otra vez ahí; si evitas lugares, conversaciones o personas; si la alerta no baja; y si eso ya cambia el sueño, la pega o los vínculos. Un susto fuerte de unos días no alcanza, por sí solo, para el nombre.",
          "Tampoco hace falta que el hecho sea una guerra o un accidente. La guía de TEPT recuerda que también se describe después de violencia, abuso, un asalto o haber presenciado que otra persona estaba en peligro. La evaluación escucha el efecto, no el tamaño de la noticia.",
        ],
        bullets: [
          "El recuerdo vuelve solo y organiza parte del día.",
          "La evitación crece para no activarse.",
          "La alerta se queda: sobresalto, sueño liviano, guardia alta.",
          "Una coincidencia con este párrafo no confirma el diagnóstico.",
        ],
      },
      {
        heading: "Qué terapias se nombran, sin un resultado prometido",
        paragraphs: [
          "La guía de la OMS de 2013 sobre condiciones relacionadas con el estrés nombra, para adultos con TEPT, terapias centradas en el trauma. Entre ellas están la terapia cognitivo-conductual focalizada en el trauma y el EMDR, cuando las aplica personal de salud capacitado. Que una guía las nombre no dice cuál te corresponde ni en cuántas horas.",
          "El EMDR no es un punto que se mueve en una pantalla. El procedimiento completo incluye evaluación, preparación y cierre. Las fases están en la guía de EMDR. La página de EMDR en Chillán es la de atención con ese método. No certifica un resultado.",
          "Esas terapias también se describen por videollamada cuando hay un lugar privado y continuidad. Eso ya está en la guía de [qué es el TEPT](/guias/que-es-el-tept). El formato en Chile está en [psicoterapia online](/terapia-online). Esta pregunta no certifica a quien escribe ni abre una sede.",
        ],
      },
      {
        heading: "Psicólogo o psiquiatra para el estrés postraumático",
        paragraphs: [
          "Las dos búsquedas aparecen juntas, pero no son el mismo oficio. El psiquiatra es médico. Evalúa, diagnostica y puede indicar fármacos. El psicólogo evalúa y hace psicoterapia. No receta.",
          "Las terapias centradas en el trauma que nombra la OMS son psicoterapias. Las aplica personal de salud capacitado, y un psicólogo con esa formación puede hacerlas. Si el sueño, el ánimo o la alerta pesan mucho, a veces se suma una evaluación psiquiátrica. A veces los dos trabajan en conjunto, cada uno en lo suyo.",
          "La diferencia general está en [psicólogo o psiquiatra](/guias/psicologo-o-psiquiatra). Esta sección no decide por ti a cuál ir primero.",
        ],
      },
      {
        heading: "Qué preguntar al buscar un psicólogo para estrés postraumático",
        paragraphs: [
          "Preguntar no es desconfiar. Es parte de elegir. Estas preguntas sirven con cualquier profesional. No recomiendan a nadie, tampoco a quien escribe este sitio.",
          "Una respuesta clara no garantiza un resultado. Una respuesta vaga también te da información.",
        ],
        bullets: [
          "¿Qué formación tienes en terapias centradas en el trauma, como la terapia cognitivo-conductual focalizada en el trauma o el EMDR?",
          "¿Cómo evalúas antes de proponer un tratamiento?",
          "¿Cómo preparas antes de trabajar el recuerdo?",
          "¿Qué pasa si en una sesión me desbordo?",
          "¿Atiendes por videollamada? ¿Qué pides del lugar donde me conecto para que sea privado?",
        ],
      },
      {
        heading: "Qué no hace esta lectura",
        paragraphs: [
          "No certifica a quien escribe el sitio ni publica un registro. No dice que un hecho grave siempre deje un TEPT. No usa el ejercicio de estimulación bilateral para reprocesar un trauma: ese recurso es para un malestar leve y la propia página pide pararlo si la escena vuelve y no puedes dejarla.",
          "La ficha local de estrés postraumático en Chillán es otra URL, ya sobre esa atención. Esta pregunta explica el oficio de la búsqueda. La guía explica el cuadro.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Qué hace un especialista en TEPT?",
        answer:
          "Evalúa si un recuerdo sigue activo y limita la semana, y conoce terapias centradas en el trauma. Especialista en TEPT y especialista en estrés postraumático nombran esa misma búsqueda. No es un directorio ni un certificado de quien escribe esta página.",
      },
      {
        question: "¿Esas terapias se describen por videollamada?",
        answer:
          "Sí, cuando hay un lugar privado y continuidad. La guía de qué es el TEPT ya lo dice. El formato en Chile está en la página de psicoterapia online. Esta pregunta no certifica a quien escribe.",
      },
      {
        question: "¿Especialista en TEPT y especialista en estrés postraumático es la misma búsqueda?",
        answer:
          "Sí. TEPT significa trastorno de estrés postraumático. Las dos frases piden a alguien que evalúe un recuerdo que sigue activo. La guía define el cuadro. Esta pregunta dice qué hace esa persona.",
      },
      {
        question: "¿Esta página dice si quien escribe es especialista?",
        answer:
          "No. No certifica títulos ni un registro. Explica qué suele pedir la búsqueda y enlaza la guía, el método y la atención en Chillán.",
      },
      {
        question: "¿Puedo usar el ejercicio bilateral si creo que tengo TEPT?",
        answer:
          "No para reprocesar ese recuerdo. El ejercicio es para un malestar leve. Si aparecen imágenes que no puedes guardar, páralo.",
      },
      {
        question: "¿Un psicólogo puede tratar el estrés postraumático?",
        answer:
          "Puede evaluarlo y hacer psicoterapia. Las terapias centradas en el trauma que nombra la OMS son psicoterapias que aplica personal de salud capacitado. El psicólogo no receta fármacos. Que pueda tratarlo no promete un resultado.",
      },
      {
        question: "¿Psicólogo o psiquiatra para el TEPT?",
        answer:
          "Son oficios distintos. El psiquiatra es médico y puede indicar fármacos. El psicólogo evalúa y hace psicoterapia. A veces trabajan en conjunto. La guía de psicólogo o psiquiatra explica la diferencia general.",
      },
      {
        question: "¿Cómo sé si un psicólogo trabaja con trauma?",
        answer:
          "Puedes preguntarle. Qué formación tiene en terapias centradas en el trauma, cómo evalúa, cómo prepara antes de trabajar el recuerdo y qué hace si te desbordas. Esta página no certifica a nadie.",
      },
    ],
    related: [
      { href: "/guias/que-es-el-tept", label: "Qué es el TEPT" },
      { href: "/terapia-online", label: "Psicoterapia online" },
      { href: "/terapia-emdr-chillan", label: "EMDR en Chillán: página de atención" },
      { href: "/estres-postraumatico-chillan", label: "Estrés postraumático en Chillán" },
      { href: "/guias/que-es-el-emdr", label: "Qué es el EMDR" },
      { href: "/preguntas/que-es-un-trauma-psicologico", label: "Qué es un trauma psicológico" },
      { href: "/preguntas/emdr-autoadministrado-y-terapia", label: "Límites del ejercicio bilateral" },
      { href: "/guias/psicologo-o-psiquiatra", label: "Psicólogo o psiquiatra" },
      { href: "/preguntas/como-ayuda-la-terapia-tras-abuso-en-la-infancia", label: "Terapia tras un abuso en la infancia" },
    ],
    product: EMDR_PRODUCT,
    safety:
      "Si hay ideas de hacerte daño o de querer morir, llama al *4141 (gratuito, 24 horas). Salud Responde atiende al 600 360 7777. En una urgencia, llama al 131. Esta lectura no reemplaza esa llamada.",
    sources: [OMS_ESTRES, MINSAL_4141, SALUD_RESPONDE],
  },
  {
    cluster: "preguntas",
    slug: "reembolso-isapre-terapia-online",
    updated: "2026-10-27",
    navLabel: "Reembolso Isapre online",
    title: "¿Cómo funciona el reembolso Isapre en la terapia online?",
    h1: "¿Cómo funciona el reembolso Isapre en la terapia online?",
    description:
      "Con la boleta de honorarios, sin convenio directo: sirve para videollamada y sala. El porcentaje y el tope los define tu plan; confírmalos en tu Isapre.",
    answer:
      "Un psicólogo con reembolso Isapre, en lo que este sitio ya publica para la terapia online, no tiene convenio directo: emite boleta de honorarios el mismo día y tú la presentas en tu Isapre. El porcentaje lo define tu plan, no esta página. La videollamada y la sala usan esa misma boleta.",
    sections: [
      {
        heading: "Qué ya está escrito sobre la boleta",
        paragraphs: [
          "No hay convenio directo. La boleta de honorarios es el documento con el que se pide el reembolso. La boleta electrónica se emite el mismo día de la sesión y llega al correo. Con eso se puede pedir el reembolso de inmediato.",
          "El orden que esas fichas ya publican es este: pagas la sesión directo, recibes la boleta al terminar, la subes al portal de tu Isapre y el reembolso sale según tu plan.",
        ],
      },
      {
        heading: "Terapia online y la sala",
        paragraphs: [
          "Las fichas dicen que las Isapres aceptan el reembolso tanto de la sesión presencial como de la [terapia online](/terapia-online), y que la boleta indica el servicio. No dicen que la videollamada tenga una regla distinta ni que toda Isapre pague lo mismo. Hay que mirarlo en el portal o en la cartola.",
          "El formato de la videollamada, para cualquier región, está en [terapia online](/terapia-online). Esta pregunta no abre sedes en otras ciudades.",
        ],
      },
      {
        heading: "El porcentaje que las fichas ya nombran",
        paragraphs: [
          "En la ficha de reembolso ya publicada se dice que, en general, las Isapres reembolsan entre el 50% y el 80% del valor de la sesión, con un tope en UF definido por la cobertura. Hay que confirmarlo en la cartola o en el portal. No es un número nuevo de esta página.",
          "Esa ficha nombra Colmena, Cruz Blanca, Banmédica, Vida Tres, Consalud, Nueva Masvida y otras, y dice que la boleta es aceptada por las Isapres del país. Esta pregunta no agrega nombres ni condiciones.",
          "También dice que, para atención psicológica particular, no pide orden médica ni derivación.",
        ],
      },
      {
        heading: "Qué no dice esta pregunta",
        paragraphs: [
          "No copia un precio. No inventa una norma nacional ni un convenio que las fichas no tengan. Los pasos de la boleta y el reembolso en la consulta local están en [psicólogo con Isapre en Chillán](/psicologo-isapre-chillan). El mapa del formato sigue en [terapia online](/terapia-online).",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Cómo funciona el reembolso Isapre en la terapia online?",
        answer:
          "Con la boleta: no hay convenio directo, se emite el mismo día y la presentas en tu Isapre. Las fichas dicen que sirve para la videollamada y para la sala. El porcentaje lo define tu plan.",
      },
      {
        question: "¿Hay convenio directo con la Isapre?",
        answer:
          "No. La ficha de Isapre ya publicada dice que no hay convenio directo y que la boleta de honorarios es lo que permite pedir el reembolso.",
      },
      {
        question: "¿Cuánto reembolsa la Isapre?",
        answer:
          "Depende del plan. Las fichas nombran, en general, entre el 50% y el 80% del valor de la sesión, con un tope en UF, y piden confirmarlo en la cartola o el portal. Esta página no fija otro número.",
      },
      {
        question: "¿Necesito orden médica?",
        answer:
          "No, para atención psicológica particular, según la ficha de reembolso. No pide orden médica ni derivación.",
      },
    ],
    related: [
      { href: "/terapia-online", label: "Terapia online" },
      { href: "/preguntas/como-funciona-la-terapia-psicologica-online", label: "¿Cómo funciona la terapia psicológica online?" },
      { href: "/preguntas/como-es-una-sesion-de-psicologia-online", label: "¿Cómo es una sesión de psicología online?" },
      { href: "/psicologo-isapre-chillan", label: "Ficha local: psicólogo con Isapre en Chillán" },
    ],
    sources: [
      {
        label: "Ficha de este sitio: psicólogo con Isapre en Chillán, con la boleta, los pasos y sin convenio directo",
        href: "/psicologo-isapre-chillan",
      },
    ],
  },
];

INFORMATIONAL_PAGES.push(...QUESTION_PAGES);

export function pagesByCluster(cluster: InfoPage["cluster"]): InfoPage[] {
  return INFORMATIONAL_PAGES.filter((page) => page.cluster === cluster);
}

export function findInformationalPage(
  cluster: InfoPage["cluster"],
  slug: string,
): InfoPage | undefined {
  return INFORMATIONAL_PAGES.find((page) => page.cluster === cluster && page.slug === slug);
}

export function informationalPath(page: Pick<InfoPage, "cluster" | "slug">): string {
  return `/${page.cluster}/${page.slug}`;
}

const READING_BY_PATH: Record<string, InfoLink[]> = {
  "/psicologo-ansiedad-chillan": [
    { href: "/preguntas/sintomas-fisicos-de-la-ansiedad", label: "Síntomas físicos de la ansiedad" },
    { href: "/preguntas/ansiedad-o-estres", label: "Ansiedad o estrés" },
    { href: "/guias/ataque-de-panico-que-hacer", label: "Qué hacer en un ataque de pánico" },
    { href: "/guias/regulacion-emocional", label: "Cómo se regula una emoción" },
    { href: "/guias", label: "Guías" },
    { href: "/preguntas", label: "Preguntas" },
  ],
  "/agendar": [
    { href: "/primera-consulta-psicologo-chillan", label: "Qué esperar de la primera consulta" },
    { href: "/preguntas/cuanto-dura-una-terapia-psicologica", label: "Cuánto dura una terapia" },
    { href: "/guias", label: "Guías" },
    { href: "/preguntas", label: "Preguntas" },
  ],
  "/psicologo-adulto-chillan": [
    { href: "/guias/regulacion-emocional", label: "Cómo se regula una emoción" },
    { href: "/preguntas/ansiedad-o-estres", label: "Ansiedad o estrés" },
    { href: "/guias", label: "Guías" },
    { href: "/preguntas", label: "Preguntas" },
  ],
  "/primera-consulta-psicologo-chillan": [
    { href: "/preguntas/cuanto-dura-una-terapia-psicologica", label: "Cuánto dura una terapia" },
    { href: "/preguntas/que-es-la-terapia-cognitivo-conductual", label: "Qué es la terapia cognitivo-conductual" },
    { href: "/guias/psicologo-o-psiquiatra", label: "Psicólogo o psiquiatra" },
    { href: "/guias", label: "Guías" },
    { href: "/preguntas", label: "Preguntas" },
  ],
  "/psicologo-abuso-sexual-chillan": [
    { href: "/preguntas/como-ayuda-la-terapia-tras-abuso-en-la-infancia", label: "Terapia tras un abuso en la infancia" },
    { href: "/preguntas/que-es-un-trauma-psicologico", label: "Qué es un trauma psicológico" },
    { href: "/guias/que-es-el-tept", label: "Qué es el TEPT" },
    { href: "/guias/que-es-el-emdr", label: "Qué es el EMDR" },
    { href: "/preguntas/emdr-autoadministrado-y-terapia", label: "Límites del ejercicio bilateral" },
    { href: "/guias/si-un-cercano-habla-de-hacerse-dano", label: "Si un cercano habla de hacerse daño" },
    { href: "/guias", label: "Guías" },
    { href: "/preguntas", label: "Preguntas" },
  ],
  "/psicologo-baja-autoestima-chillan": [
    { href: "/preguntas/senales-de-baja-autoestima", label: "Señales de autoestima baja" },
    { href: "/preguntas/procrastinacion-y-ansiedad", label: "Procrastinación y ansiedad" },
    { href: "/guias/regulacion-emocional", label: "Cómo se regula una emoción" },
    { href: "/preguntas/como-poner-un-limite", label: "Cómo poner un límite" },
    { href: "/guias", label: "Guías" },
    { href: "/preguntas", label: "Preguntas" },
  ],
  "/psicologo-bipolaridad-chillan": [
    { href: "/guias/psicologo-o-psiquiatra", label: "Psicólogo o psiquiatra" },
    { href: "/preguntas/duelo-o-depresion", label: "Duelo o depresión" },
    { href: "/guias", label: "Guías" },
    { href: "/preguntas", label: "Preguntas" },
  ],
  "/psicologo-crisis-de-panico-chillan": [
    { href: "/guias/ataque-de-panico-que-hacer", label: "Qué hacer en un ataque de pánico" },
    { href: "/preguntas/que-es-un-ataque-de-panico", label: "Qué es un ataque de pánico" },
    { href: "/preguntas/ansiedad-o-estres", label: "Ansiedad o estrés" },
  ],
  "/psicologo-fobia-social-chillan": [
    { href: "/preguntas/por-que-la-mente-no-para", label: "Por qué la mente no para" },
    { href: "/preguntas/ansiedad-o-estres", label: "Ansiedad o estrés" },
    { href: "/guias/regulacion-emocional", label: "Regulación emocional" },
  ],
  "/psicologo-hipocondria-chillan": [
    { href: "/preguntas/ansiedad-o-estres", label: "Ansiedad o estrés" },
    { href: "/guias/psicologo-o-psiquiatra", label: "Psicólogo o psiquiatra" },
  ],
  "/terapia-de-pareja-chillan": [
    { href: "/guias/comunicacion-en-pareja", label: "Guía: comunicación en pareja" },
    { href: "/guias", label: "Guías" },
    { href: "/preguntas", label: "Preguntas" },
    { href: "/guias/estilos-de-apego", label: "Guía: estilos de apego" },
    { href: "/preguntas/que-es-el-apego-ansioso", label: "Qué es el apego ansioso" },
    { href: "/preguntas/como-poner-un-limite", label: "Cómo poner un límite" },
    { href: "/psicologo-ruptura-amorosa-chillan", label: "Si la relación ya terminó o hay control" },
  ],
  "/terapia-emdr-chillan": [
    { href: "/preguntas/que-hace-un-especialista-en-estres-postraumatico", label: "Qué hace un especialista en estrés postraumático" },
    { href: "/preguntas/que-es-un-trauma-psicologico", label: "Qué es un trauma psicológico" },
    { href: "/guias/que-es-el-tept", label: "Guía: qué es el TEPT" },
    { href: "/guias/que-es-el-emdr", label: "Guía: qué es el EMDR" },
    { href: "/guias", label: "Guías" },
    { href: "/preguntas", label: "Preguntas" },
    { href: "/preguntas/emdr-autoadministrado-y-terapia", label: "Qué puede el ejercicio de EMDR" },
    { href: "/emdr-autoadministrado", label: "Ejercicio bilateral gratuito" },
    { href: "/preguntas/como-ayuda-la-terapia-tras-abuso-en-la-infancia", label: "Terapia tras un abuso en la infancia" },
  ],
  "/estres-postraumatico-chillan": [
    { href: "/preguntas/que-hace-un-especialista-en-estres-postraumatico", label: "Qué hace un especialista en estrés postraumático" },
    { href: "/guias/que-es-el-tept", label: "Guía: qué es el TEPT" },
    { href: "/guias", label: "Guías" },
    { href: "/preguntas", label: "Preguntas" },
    { href: "/guias/que-es-el-emdr", label: "Guía: qué es el EMDR" },
    { href: "/preguntas/emdr-autoadministrado-y-terapia", label: "Límites del EMDR autoadministrado" },
  ],
  "/tratamiento-toc-chillan": [
    { href: "/preguntas/que-es-la-erp-para-el-toc", label: "Qué es la ERP para el TOC" },
    { href: "/preguntas/obsesiones-y-compulsiones", label: "Obsesiones y compulsiones" },
    { href: "/guias", label: "Guías" },
    { href: "/preguntas", label: "Preguntas" },
    { href: "/preguntas/que-es-la-terapia-cognitivo-conductual", label: "Qué es la terapia cognitivo-conductual" },
  ],
  "/terapia-online": [
    { href: "/preguntas/como-es-una-sesion-de-psicologia-online", label: "¿Cómo es una sesión de psicología online?" },
    { href: "/preguntas/como-funciona-la-terapia-psicologica-online", label: "¿Cómo funciona la terapia psicológica online?" },
    { href: "/preguntas/reembolso-isapre-terapia-online", label: "Reembolso Isapre en la terapia online" },
    { href: "/preguntas/la-terapia-online-funciona", label: "¿La terapia online funciona?" },
    { href: "/psicologo-online-chillan", label: "Psicólogo online en Chillán" },
    { href: "/terapia-online-vs-presencial-chillan", label: "Online y presencial" },
  ],
  "/psicologo-online-chillan": [
    { href: "/preguntas/como-es-una-sesion-de-psicologia-online", label: "¿Cómo es una sesión de psicología online?" },
    { href: "/preguntas/como-funciona-la-terapia-psicologica-online", label: "¿Cómo funciona la terapia psicológica online?" },
    { href: "/terapia-online", label: "Terapia online en Chile" },
    { href: "/preguntas/la-terapia-online-funciona", label: "¿La terapia online funciona?" },
    { href: "/consulta-psicologica-precio-chillan", label: "Valor publicado de la sesión" },
    { href: "/terapia-online-vs-presencial-chillan", label: "Online y presencial" },
  ],
  "/psicologo-estres-laboral-chillan": [
    { href: "/guias/burnout-laboral", label: "Guía: burnout laboral" },
    { href: "/preguntas/como-saber-si-es-burnout", label: "Cómo saber si es burnout" },
    { href: "/preguntas/como-poner-un-limite", label: "Cómo poner un límite" },
    { href: "/psicologo-acoso-laboral-chillan", label: "Acoso laboral" },
  ],
  "/psicologo-ruptura-amorosa-chillan": [
    { href: "/preguntas/que-es-el-apego-ansioso", label: "Qué es el apego ansioso" },
    { href: "/preguntas/como-poner-un-limite", label: "Cómo poner un límite" },
    { href: "/guias/duelo-etapas-y-mitos", label: "Etapas y mitos del duelo" },
  ],
  "/psicologo-duelo-chillan": [
    { href: "/preguntas/duelo-o-depresion", label: "Duelo o depresión" },
    { href: "/guias/duelo-etapas-y-mitos", label: "Etapas y mitos del duelo" },
    { href: "/guias/acompanar-a-alguien-en-duelo", label: "Cómo acompañar a alguien en duelo" },
    { href: "/preguntas/cuanto-dura-un-duelo", label: "Cuánto dura un duelo" },
  ],
  "/psicologo-depresion-chillan": [
    { href: "/preguntas/senales-de-depresion", label: "Cómo saber si tengo depresión" },
    { href: "/preguntas/duelo-o-depresion", label: "Duelo o depresión" },
    { href: "/preguntas/por-que-la-mente-no-para", label: "Por qué la mente no para" },
    { href: "/guias", label: "Guías" },
    { href: "/preguntas", label: "Preguntas" },
  ],
  "/tratamiento-insomnio-chillan": [
    { href: "/guias/higiene-del-sueno", label: "Guía: higiene del sueño" },
    { href: "/preguntas/por-que-la-mente-no-para", label: "Por qué la mente no para" },
  ],
  "/psicologo-procrastinacion-estudios-chillan": [
    { href: "/preguntas/procrastinacion-y-ansiedad", label: "Procrastinación y ansiedad" },
    { href: "/preguntas/por-que-la-mente-no-para", label: "Por qué la mente no para" },
    { href: "/guias/regulacion-emocional", label: "Regulación emocional" },
    { href: "/guias", label: "Guías" },
    { href: "/preguntas", label: "Preguntas" },
  ],
  "/psicologo-cognitivo-conductual-chillan": [
    { href: "/preguntas/que-es-la-terapia-cognitivo-conductual", label: "Qué es la terapia cognitivo-conductual" },
    { href: "/preguntas/cuanto-dura-una-terapia-psicologica", label: "Cuánto dura una terapia" },
    { href: "/guias/ataque-de-panico-que-hacer", label: "Qué hacer en un ataque de pánico" },
    { href: "/preguntas/que-es-un-ataque-de-panico", label: "Qué es un ataque de pánico" },
    { href: "/preguntas/ansiedad-o-estres", label: "Ansiedad o estrés" },
    { href: "/preguntas/que-es-la-erp-para-el-toc", label: "Qué es la ERP para el TOC" },
  ],
  "/psicologo-obesidad-chillan": [
    { href: "/guias/emocion-y-comida", label: "Guía: emoción y comida" },
    { href: "/guias/regulacion-emocional", label: "Regulación emocional" },
    { href: "/guias", label: "Guías" },
    { href: "/preguntas", label: "Preguntas" },
  ],
  "/psicologo-trastornos-alimenticios-chillan": [
    { href: "/guias/emocion-y-comida", label: "Guía: emoción y comida" },
  ],
  "/emdr-autoadministrado": [
    { href: "/guias/que-es-el-tept", label: "Guía: qué es el TEPT" },
    { href: "/emdr-autoadministrado/ejercicio", label: "Abrir el ejercicio bilateral" },
    { href: "/guias/que-es-el-emdr", label: "Guía: qué es el EMDR" },
    { href: "/preguntas/emdr-autoadministrado-y-terapia", label: "Qué puede y qué no puede el ejercicio" },
    { href: "/guias", label: "Guías" },
    { href: "/preguntas", label: "Preguntas" },
  ],
};

export function readingLinksFor(path: string): InfoLink[] {
  return READING_BY_PATH[path] ?? [];
}
