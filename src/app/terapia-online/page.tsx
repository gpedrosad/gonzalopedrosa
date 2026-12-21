import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/app/components/JsonLd";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { IntentClusterSection } from "@/app/components/IntentClusterSection";
import { RelatedReading } from "@/app/components/RelatedReading";
import { Button } from "../components/Button";
import {
  ONLINE_CLUSTER,
  getClusterBreadcrumb,
} from "@/lib/intent-clusters";
import {
  SITE_URL,
  getBreadcrumbSchema,
  getServiceSchema,
  getPageFAQSchema,
  getTwitterDescription,
} from "@/lib/schemas";

const description =
  "Qué es la psicoterapia online en Chile: sesiones por videollamada con psicólogo clínico desde cualquier región, cómo se cuida la privacidad y qué esperar.";

export const metadata: Metadata = {
  title: "Terapia online en Chile: psicoterapia por videollamada",
  description,
  alternates: {
    canonical: "/terapia-online",
  },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: {
    locale: "es_CL",
    siteName: "Gonzalo Pedrosa - Psicólogo",
    title: "Terapia online en Chile: psicoterapia por videollamada",
    description,
    url: `${SITE_URL}/terapia-online`,
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Retrato de Gonzalo Pedrosa, psicólogo clínico" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terapia online en Chile: psicoterapia por videollamada",
    description: getTwitterDescription(description),
    images: ["/og.png"],
  },
};

const breadcrumbItems = getClusterBreadcrumb(
  ONLINE_CLUSTER,
  "/terapia-online",
);

const terapiaOnlineFAQs = [
  {
    question: "¿Cómo empiezo la terapia online?",
    answer:
      "Escríbeme por WhatsApp o desde la página de agendar, cuéntame en pocas palabras el motivo de consulta y acordamos un horario. Antes de la hora te envío el enlace de la videollamada. Respondo dentro de 24 horas hábiles.",
  },
  {
    question: "¿Qué necesito para la videollamada?",
    answer:
      "Un computador, tablet o celular con cámara y micrófono, una conexión estable y un espacio privado, con puerta, donde nadie más escuche. Si la casa es ruidosa, unos audífonos ayudan.",
  },
  {
    question: "¿Cuánto dura y cuánto cuesta una sesión online?",
    answer:
      "La sesión dura 50 minutos y cuesta $35.000, el mismo valor que la sesión presencial en Chillán. Trabajo con terapia cognitivo-conductual.",
  },
  {
    question: "¿El reembolso Isapre aplica a la terapia online?",
    answer:
      "Sí. La boleta sirve para la videollamada y para la sala, sin convenio directo con la Isapre. El porcentaje y el tope los define tu plan, así que conviene confirmarlos en tu Isapre.",
  },
  {
    question: "¿Puedo combinar la videollamada con sesiones presenciales?",
    answer:
      "Sí. Si puedes ir a la consulta del centro de Chillán, puedes alternar sesiones presenciales y por videollamada. El valor es el mismo.",
  },
  {
    question: "¿La terapia online es un chat o sirve para una urgencia?",
    answer:
      "No. Es una sesión por videollamada, con una hora acordada y un psicólogo clínico al otro lado. No es un chat ni un servicio de urgencia.",
  },
];

const faqSchema = getPageFAQSchema(terapiaOnlineFAQs);
const breadcrumbSchema = getBreadcrumbSchema(breadcrumbItems);
const serviceSchema = getServiceSchema({
  serviceType: "Terapia online y psicoterapia online en Chile",
  path: "/terapia-online",
  areaServed: "Chile",
  description:
    "Psicoterapia por videollamada para cualquier región de Chile, con un psicólogo clínico. Sesiones de 50 minutos.",
});

export default function TerapiaOnlinePage() {
  return (
    <>
      <JsonLd id="breadcrumb" data={breadcrumbSchema as Record<string, unknown>} />
      <JsonLd id="service" data={serviceSchema as Record<string, unknown>} />
      <JsonLd id="faq-schema" data={faqSchema as Record<string, unknown>} />
      <main
        style={{
          maxWidth: 640,
          margin: "0 auto",
          padding: "4rem 1.5rem",
          fontFamily:
            'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        }}
      >
        <Breadcrumb items={breadcrumbItems} />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "1.5rem",
          }}
        >
          <Image
            src="/yo.png"
            alt="Retrato de Gonzalo Pedrosa, psicólogo clínico"
            width={56}
            height={56}
            sizes="56px"
            style={{
              borderRadius: "9999px",
              objectFit: "cover",
            }}
          priority
        />
          <div>
            <p style={{ fontWeight: 500, color: "#000" }}>Gonzalo Pedrosa</p>
            <p style={{ fontSize: "0.875rem", color: "#666" }}>
              Psicólogo · Chillán
            </p>
          </div>
        </div>

        <section
          style={{
            marginBottom: "1.5rem",
            padding: "1rem 1.25rem",
            backgroundColor: "#fafafa",
            borderRadius: "12px",
          }}
        >
          <p style={{ fontSize: "0.8125rem", color: "#444", lineHeight: 1.6, margin: 0 }}>
            Videollamada para cualquier región de Chile · TCC · Boleta Isapre ·
            También{" "}
            <Link href="/psicologo-online-chillan" style={{ color: "#000", textDecoration: "underline" }}>
              presencial en Chillán
            </Link>
          </p>
        </section>

        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            marginBottom: "1rem",
            lineHeight: 1.1,
          }}
        >
          Terapia online y psicoterapia online en Chile
        </h1>

        <p
          style={{
            fontSize: "1.125rem",
            color: "#666",
            marginBottom: "1.5rem",
            lineHeight: 1.6,
          }}
        >
          Terapia psicológica por videollamada para cualquier región de Chile,
          con un psicólogo clínico que trabaja con terapia cognitivo-conductual.
          Sesiones de 50 minutos a $35.000 y boleta para reembolso Isapre. No
          es un chat ni un servicio de urgencia. Si vives en Chillán o cerca,
          también puedes venir a la{" "}
          <Link href="/psicologo-online-chillan" style={{ color: "#000", textDecoration: "underline" }}>
            consulta presencial en Chillán
          </Link>
          .
        </p>

        <section style={{ marginBottom: "2.5rem" }}>
          <h2
            style={{
              fontSize: "1.35rem",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              marginBottom: "0.75rem",
              lineHeight: 1.3,
            }}
          >
            {terapiaOnlineFAQs[0].question}
          </h2>
          <p style={{ color: "#444", lineHeight: 1.7, margin: 0 }}>
            {terapiaOnlineFAQs[0].answer}
          </p>
        </section>

        <section style={{ marginBottom: "2.5rem" }}>
          <h2
            style={{
              fontSize: "1.35rem",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              marginBottom: "0.75rem",
              lineHeight: 1.3,
            }}
          >
            {terapiaOnlineFAQs[1].question}
          </h2>
          <p style={{ color: "#444", lineHeight: 1.7, margin: 0 }}>
            {terapiaOnlineFAQs[1].answer}
          </p>
        </section>

        <section style={{ marginBottom: "2.5rem" }}>
          <h2
            style={{
              fontSize: "1.35rem",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              marginBottom: "0.75rem",
              lineHeight: 1.3,
            }}
          >
            {terapiaOnlineFAQs[2].question}
          </h2>
          <p style={{ color: "#444", lineHeight: 1.7, margin: 0 }}>
            {terapiaOnlineFAQs[2].answer}
          </p>
        </section>

        <section style={{ marginBottom: "2.5rem" }}>
          <h2
            style={{
              fontSize: "1.35rem",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              marginBottom: "0.75rem",
              lineHeight: 1.3,
            }}
          >
            Antes de tu primera sesión
          </h2>
          <p style={{ color: "#444", lineHeight: 1.7, margin: "0 0 0.75rem" }}>
            Si quieres saber más antes de reservar:
          </p>
          <ul style={{ margin: 0, paddingLeft: "1.2rem", color: "#444", lineHeight: 1.7 }}>
            <li>
              <Link href="/preguntas/como-funciona-la-terapia-psicologica-online" style={{ color: "#000", textDecoration: "underline" }}>
                ¿Cómo funciona la terapia psicológica online?
              </Link>
              : el proceso, de una semana a la siguiente.
            </li>
            <li>
              <Link href="/preguntas/como-es-una-sesion-de-psicologia-online" style={{ color: "#000", textDecoration: "underline" }}>
                ¿Cómo es una sesión de psicología online?
              </Link>
              : la hora, paso a paso.
            </li>
            <li>
              <Link href="/preguntas/la-terapia-online-funciona" style={{ color: "#000", textDecoration: "underline" }}>
                ¿La terapia online funciona?
              </Link>
              : qué se puede decir de la evidencia, y qué no.
            </li>
          </ul>
        </section>

        <section style={{ marginBottom: "2.5rem" }}>
          <h2
            style={{
              fontSize: "1.35rem",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              marginBottom: "0.75rem",
              lineHeight: 1.3,
            }}
          >
            Guías para decidir con calma
          </h2>
          <p style={{ color: "#444", lineHeight: 1.7, margin: "0 0 0.75rem" }}>
            Tres lecturas cortas sobre el formato online:
          </p>
          <ul style={{ margin: 0, paddingLeft: "1.2rem", color: "#444", lineHeight: 1.7 }}>
            <li>
              <Link href="/guias/como-elegir-psicologo-online" style={{ color: "#000", textDecoration: "underline" }}>
                Cómo elegir psicólogo online en Chile
              </Link>
              : qué mirar antes de agendar.
            </li>
            <li>
              <Link href="/guias/terapia-online-es-segura" style={{ color: "#000", textDecoration: "underline" }}>
                ¿Es segura la terapia online?
              </Link>
              : confidencialidad, plataforma y límites.
            </li>
            <li>
              <Link href="/guias/terapia-online-o-presencial" style={{ color: "#000", textDecoration: "underline" }}>
                Terapia online o presencial
              </Link>
              : criterios prácticos para elegir el formato.
            </li>
          </ul>
        </section>

        <section style={{ marginBottom: "2.5rem" }}>
          <h2
            style={{
              fontSize: "1.35rem",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              marginBottom: "0.75rem",
              lineHeight: 1.3,
            }}
          >
            Cuándo conviene la consulta presencial
          </h2>
          <p style={{ color: "#444", lineHeight: 1.7, margin: 0 }}>
            La videollamada funciona si tienes un horario compatible, una
            conexión estable y un lugar donde nadie más escuche. Si te cuesta
            conseguir ese espacio, o vives en Chillán o cerca, la sesión
            presencial en el centro de la ciudad puede ser más cómoda. Para
            comparar con calma, revisa{" "}
            <Link href="/terapia-online-vs-presencial-chillan" style={{ color: "#000", textDecoration: "underline" }}>
              terapia online y presencial
            </Link>
            .
          </p>
        </section>

        <section style={{ marginBottom: "2.5rem" }}>
          <h2
            style={{
              fontSize: "1.35rem",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              marginBottom: "0.75rem",
              lineHeight: 1.3,
            }}
          >
            {terapiaOnlineFAQs[3].question}
          </h2>
          <p style={{ color: "#444", lineHeight: 1.7, margin: "0 0 0.75rem" }}>
            {terapiaOnlineFAQs[3].answer}
          </p>
          <p style={{ color: "#444", lineHeight: 1.7, margin: 0 }}>
            <Link
              href="/preguntas/reembolso-isapre-terapia-online"
              style={{ color: "#000", textDecoration: "underline" }}
            >
              Reembolso Isapre en la terapia online
            </Link>
            {" "}
            explica qué revisar en tu plan y cómo pedir el reembolso.
          </p>
        </section>

        <div
          style={{
            display: "flex",
            gap: "0.75rem",
            flexWrap: "wrap",
            marginBottom: "3rem",
          }}
        >
          <Button href="/agendar">Agendar sesión</Button>
          <Link
            href="/psicologo-online-chillan"
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "0.75rem 1.25rem",
              border: "1px solid #e5e5e5",
              borderRadius: "9999px",
              textDecoration: "none",
              fontWeight: 500,
              fontSize: "0.875rem",
              color: "#000",
            }}
          >
            Psicólogo online en Chillán
          </Link>
        </div>

        <section style={{ marginBottom: "3rem" }}>
          <h2
            style={{
              fontSize: "0.75rem",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "#999",
              marginBottom: "1rem",
            }}
          >
            Preguntas frecuentes
          </h2>

          <div style={{ display: "grid", gap: "0.5rem" }}>
            {terapiaOnlineFAQs.slice(4).map((faq, index) => (
              <details
                key={index}
                style={{
                  padding: "1rem",
                  border: "1px solid #eaeaea",
                  borderRadius: "12px",
                }}
              >
                <summary
                  style={{ cursor: "pointer", fontWeight: 500, color: "#000" }}
                >
                  {faq.question}
                </summary>
                <p
                  style={{
                    marginTop: "0.75rem",
                    color: "#666",
                    lineHeight: 1.6,
                    fontSize: "0.9375rem",
                  }}
                >
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <RelatedReading currentPath="/terapia-online" />

        <IntentClusterSection currentPath="/terapia-online" />
      </main>
    </>
  );
}
