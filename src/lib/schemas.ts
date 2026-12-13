// src/lib/schemas.ts
// Schemas reutilizables para SEO programático

import {
  CLINICAL_STATS,
  healthProviderIdentifierSchema,
  HEALTH_PROVIDER_REGISTRY_NAME,
  toCanonicalUrl,
} from "@/lib/site-config";
import { getContentPublished } from "@/lib/content-published";

export const SITE_URL = "https://www.gonzalopedrosa.cl";

const CHILLAN_ADDRESS = {
  "@type": "PostalAddress",
  addressLocality: "Chillán",
  addressRegion: "Región de Ñuble",
  addressCountry: "CL",
} as const;

/**
 * Sitio web. Sirve de `isPartOf` para páginas y artículos.
 */
export const websiteSchema = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: "Gonzalo Pedrosa, psicólogo clínico",
  inLanguage: "es-CL",
  publisher: { "@id": `${SITE_URL}/#servicio` },
} as const;

/**
 * Persona real del sitio: nombre, registro RNPI y atención en Chillán.
 * schema.org no tiene un tipo `Psychologist`: el oficio va en `hasOccupation`.
 * Sin sameAs: el repo no publica un perfil social ni una ficha personal del
 * registro, solo la portada.
 */
export const personSchema = {
  "@type": "Person",
  "@id": `${SITE_URL}/#persona`,
  name: "Gonzalo Pedrosa",
  jobTitle: "Psicólogo clínico",
  hasOccupation: {
    "@type": "Occupation",
    name: "Psicólogo clínico",
    occupationLocation: { "@type": "City", name: "Chillán" },
  },
  description: `Psicólogo clínico en Chillán, con más de ${CLINICAL_STATS.yearsExperience} años de experiencia en terapia cognitivo-conductual, presencial y online. ${HEALTH_PROVIDER_REGISTRY_NAME}.`,
  image: `${SITE_URL}/yo.png`,
  url: `${SITE_URL}/perfil`,
  worksFor: { "@id": `${SITE_URL}/#servicio` },
  identifier: healthProviderIdentifierSchema,
  knowsAbout: [
    "Ansiedad",
    "Depresión",
    "Terapia cognitivo-conductual",
    "Crisis de pánico",
    "TOC",
    "EMDR",
    "Estrés",
  ],
  knowsLanguage: "es",
} as const;

/**
 * Consulta psicológica (MedicalBusiness, subtipo de LocalBusiness).
 * `ProfessionalService` está deprecado en schema.org.
 * Sin geopin ni sameAs: no hay calle ni perfil social publicados en el repo.
 * Sin aggregateRating: Google no muestra estrellas de reseñas sobre el propio
 * negocio y el sitio no enlaza la fuente de la cifra. Si se confirma una ficha
 * real (p. ej. Google Business Profile), agregar `sameAs: ["<URL>"]` acá.
 */
export const localBusinessSchema = {
  "@type": "MedicalBusiness",
  "@id": `${SITE_URL}/#servicio`,
  name: "Gonzalo Pedrosa - Psicólogo",
  image: `${SITE_URL}/yo.png`,
  url: `${SITE_URL}/`,
  telephone: "+56968257817",
  priceRange: "$35.000",
  currenciesAccepted: "CLP",
  paymentAccepted: "Transferencia bancaria, efectivo, tarjeta de débito o crédito",
  address: CHILLAN_ADDRESS,
  identifier: healthProviderIdentifierSchema,
  founder: { "@id": `${SITE_URL}/#persona` },
  areaServed: [
    {
      "@type": "City",
      name: "Chillán",
      sameAs: "https://www.wikidata.org/wiki/Q203727",
    },
    { "@type": "Country", name: "Chile" },
  ],
  description:
    "Atención psicológica profesional para ansiedad, depresión, estrés y más. Sesiones online y presenciales en Chillán.",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "19:00",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Atención psicológica",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: `Sesión de psicoterapia individual (${CLINICAL_STATS.sessionMinutes} minutos)`,
          serviceType: "Psicoterapia cognitivo-conductual",
          description: `Sesión de psicoterapia de ${CLINICAL_STATS.sessionMinutes} minutos, online o presencial`,
        },
        price: String(CLINICAL_STATS.sessionPriceClp),
        priceCurrency: "CLP",
      },
    ],
  },
};

/**
 * Genera BreadcrumbList Schema
 */
export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: item.href ? toCanonicalUrl(item.href) : undefined,
    })),
  };
}

/**
 * Service de una página de servicio. El prestador es el negocio
 * (`/#servicio`, MedicalBusiness del layout), no la persona.
 * Con `path`, el nodo lleva `url` y un `@id` propio (`<url>#service`; no
 * `#servicio`, para no confundirlo con el del negocio en la portada).
 */
export function getServiceSchema(params: {
  serviceType: string;
  description: string;
  /** Nombre del servicio. Por defecto, `serviceType`. */
  name?: string;
  /** Ruta de la página, p. ej. "/psicologo-ansiedad-chillan". */
  path?: string;
  /** URL absoluta. Se mantiene por compatibilidad: preferir `path`. */
  url?: string;
  /** Ciudad de la atención presencial ("Chile" = todo el país). */
  areaServed?: string;
  /** true: el servicio también se ofrece por videollamada a todo Chile. */
  online?: boolean;
}) {
  const url = params.path ? toCanonicalUrl(params.path) : params.url;
  // "Chile" no es una ciudad: se trata como el país (todo el territorio).
  const city =
    params.areaServed && params.areaServed !== "Chile"
      ? { "@type": "City", name: params.areaServed }
      : undefined;
  const country = { "@type": "Country", name: "Chile" };
  const areaServed = city
    ? params.online
      ? [city, country]
      : city
    : country;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": url ? `${url}#service` : undefined,
    name: params.name ?? params.serviceType,
    serviceType: params.serviceType,
    url,
    provider: {
      "@id": `${SITE_URL}/#servicio`,
    },
    areaServed,
    description: params.description,
    offers: {
      "@type": "Offer",
      price: String(CLINICAL_STATS.sessionPriceClp),
      priceCurrency: "CLP",
      url: toCanonicalUrl("/agendar"),
    },
  };
}

/**
 * Genera FAQPage Schema solo con las FAQs visibles en la página (mejor para rich results).
 */
export function getPageFAQSchema(customFAQs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: customFAQs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * Genera WebPage Schema para páginas de servicio.
 */
export function getWebPageSchema(params: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}${params.path}#webpage`,
    name: params.name,
    description: params.description,
    url: `${SITE_URL}${params.path}`,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#persona` },
    inLanguage: "es-CL",
  };
}

/**
 * La portada nombra a la misma persona que el layout (`/#persona`).
 * Sin sameAs: no hay perfil social ni ficha personal del registro en el sitio.
 */
export function getHomeEntityWebPageSchema(params: { name: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/#webpage`,
    url: `${SITE_URL}/`,
    name: params.name,
    description: params.description,
    inLanguage: "es-CL",
    mainEntity: { "@id": `${SITE_URL}/#persona` },
    about: { "@id": `${SITE_URL}/#persona` },
  };
}

/** Perfil de la misma persona. El @id no cambia respecto de la portada. */
export function getProfilePageSchema(params: { name: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/perfil#webpage`,
    url: `${SITE_URL}/perfil`,
    name: params.name,
    description: params.description,
    inLanguage: "es-CL",
    mainEntity: { "@id": `${SITE_URL}/#persona` },
    about: { "@id": `${SITE_URL}/#persona` },
  };
}

/**
 * Artículo informativo (guías y preguntas). Única función para las 3
 * plantillas: `GuiaArticle`, `QuestionGuide` e `InformationalArticle`.
 * No incluye oferta de sesión.
 *
 * `datePublished` es la primera publicación (`CONTENT_PUBLISHED`, sacada del
 * historial git) y no cambia con cada edición. `dateModified` es la fecha
 * `updated` del contenido; nunca queda antes de la publicación.
 */
export function getArticleSchema(params: {
  headline: string;
  description: string;
  path: string;
  /** Fecha `updated` del contenido (YYYY-MM-DD). */
  dateModified?: string;
  /** Solo si se quiere forzar; por defecto sale de `CONTENT_PUBLISHED`. */
  datePublished?: string;
}) {
  const url = toCanonicalUrl(params.path);
  const published =
    params.datePublished ?? getContentPublished(params.path) ?? params.dateModified;
  const modified =
    params.dateModified && (!published || params.dateModified > published)
      ? params.dateModified
      : published;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: params.headline,
    description: params.description,
    inLanguage: "es-CL",
    datePublished: published,
    dateModified: modified,
    image: `${SITE_URL}/og.png`,
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/#persona`,
      name: personSchema.name,
      url: personSchema.url,
    },
    publisher: {
      "@type": "MedicalBusiness",
      "@id": `${SITE_URL}/#servicio`,
      name: localBusinessSchema.name,
      url: localBusinessSchema.url,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };
}

/**
 * Metadata optimizada para Twitter (máximo 200 caracteres)
 */
export function getTwitterDescription(description: string, maxLength = 200): string {
  if (description.length <= maxLength) {
    return description;
  }

  // Truncar en el último espacio antes del límite
  const truncated = description.substring(0, maxLength);
  const lastSpace = truncated.lastIndexOf(" ");

  return lastSpace > 0 ? truncated.substring(0, lastSpace) : truncated;
}
