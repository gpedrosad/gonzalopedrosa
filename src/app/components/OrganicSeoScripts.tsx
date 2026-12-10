import { JsonLd } from "@/app/components/JsonLd";
import {
  getBreadcrumbSchema,
  getServiceSchema,
  getPageFAQSchema,
  type BreadcrumbItem,
} from "@/lib/schemas";

interface OrganicSeoScriptsProps {
  breadcrumbItems: BreadcrumbItem[];
  faqs: Array<{ question: string; answer: string }>;
  serviceType: string;
  serviceDescription: string;
  /** Ciudad de la atención presencial ("Chile" = todo el país). */
  areaServed?: string;
  /** Ruta canónica de la página: da `url` y `@id` al Service. */
  path?: string;
  /** La página ofrece la atención también online (suma Chile a areaServed). */
  online?: boolean;
  /** Nombre del servicio. Por defecto, `serviceType`. */
  serviceName?: string;
}

/** Schemas SEO para landings orgánicas (no usar en Ads).
 * El negocio (MedicalBusiness) vive solo en el layout (`ld-professional`);
 * el Service lo referencia como `provider`.
 */
export function OrganicSeoScripts({
  breadcrumbItems,
  faqs,
  serviceType,
  serviceDescription,
  areaServed = "Chillán",
  path,
  online,
  serviceName,
}: OrganicSeoScriptsProps) {
  const breadcrumbSchema = getBreadcrumbSchema(breadcrumbItems);
  const serviceSchema = getServiceSchema({
    serviceType,
    name: serviceName,
    description: serviceDescription,
    areaServed,
    path,
    online,
  });
  const faqSchema = getPageFAQSchema(faqs);

  return (
    <>
      <JsonLd id="breadcrumb" data={breadcrumbSchema as Record<string, unknown>} />
      <JsonLd id="service" data={serviceSchema as Record<string, unknown>} />
      <JsonLd id="faq-schema" data={faqSchema as Record<string, unknown>} />
    </>
  );
}
