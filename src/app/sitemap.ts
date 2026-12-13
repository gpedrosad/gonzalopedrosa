import { MetadataRoute } from "next";
import { guides as questionGuides } from "@/app/preguntas/_content/guides";
import { discoverIndexableRoutes } from "@/lib/discover-organic-routes";
import { INFORMATIONAL_PAGES, informationalPath } from "@/lib/informational-content";
import { ORGANIC_SITEMAP_ENTRIES, type OrganicSitemapEntry } from "@/lib/organic-routes";
import { CONTENT_LASTMOD, toCanonicalUrl } from "@/lib/site-config";

export const dynamic = "force-static";

const defaultEntry = (route: string): OrganicSitemapEntry => ({
  route,
  changeFrequency: "monthly",
  priority: route.startsWith("/guias") || route.startsWith("/preguntas") ? 0.7 : 0.6,
  lastModified: CONTENT_LASTMOD,
});

/**
 * Fecha `updated` declarada en el contenido de guías y preguntas. El lastmod
 * usa la más reciente entre esta y `lastModified` de organic-routes, para que
 * una edición de contenido no quede con la fecha vieja en el sitemap.
 */
const contentUpdatedByRoute = new Map<string, string>();
for (const page of INFORMATIONAL_PAGES) {
  if (page.updated) contentUpdatedByRoute.set(informationalPath(page), page.updated);
}
for (const guide of questionGuides) {
  if (guide.updated) contentUpdatedByRoute.set(guide.path, guide.updated);
}

/** Fechas ISO `YYYY-MM-DD`: la comparación de strings sirve como orden. */
const latestDate = (...dates: Array<string | undefined>): string | undefined =>
  dates.filter((date): date is string => Boolean(date)).sort().at(-1);

export default function sitemap(): MetadataRoute.Sitemap {
  const discovered = new Set(discoverIndexableRoutes(process.cwd()));
  const known = ORGANIC_SITEMAP_ENTRIES.filter((entry) => discovered.has(entry.route));
  const knownRoutes = new Set(known.map((entry) => entry.route));
  const extras = [...discovered]
    .filter((route) => !knownRoutes.has(route))
    .sort((a, b) => a.localeCompare(b, "es"))
    .map(defaultEntry);

  return [...known, ...extras].map((entry) => ({
    url: toCanonicalUrl(entry.route),
    lastModified: new Date(
      latestDate(entry.lastModified, contentUpdatedByRoute.get(entry.route)) ??
        CONTENT_LASTMOD,
    ),
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
