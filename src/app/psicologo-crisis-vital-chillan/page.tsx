import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { OrganicSeoScripts } from "@/app/components/OrganicSeoScripts";
import { getTwitterDescription } from "@/lib/schemas";
import { waHref } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Psicólogo Crisis Vital en Chillán | Gonzalo Pedrosa",
  description:
    "Psicólogo especializado en crisis vitales en Chillán. Acompañamiento en momentos de cambio, pérdida o transiciones difíciles de la vida.",
  alternates: {
    canonical: "/psicologo-crisis-vital-chillan",
  },
  openGraph: {
    locale: "es_CL",
    siteName: "Gonzalo Pedrosa - Psicólogo",
    title: "Psicólogo Crisis Vital en Chillán | Gonzalo Pedrosa",
    description: "Psicólogo especializado en crisis vitales en Chillán. Acompañamiento en momentos de cambio, pérdida o transiciones difíciles de la vida.",
    url: "https://www.gonzalopedrosa.cl/psicologo-crisis-vital-chillan",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Retrato de Gonzalo Pedrosa, psicólogo clínico" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Psicólogo Crisis Vital en Chillán",
    description: getTwitterDescription("Psicólogo especializado en crisis vitales en Chillán. Acompañamiento en momentos de cambio, pérdida o transiciones difíciles de la vida."),
    images: ["/og.png"],
  },
};



const psicologo_crisis_vital_chillanFAQs = [
  {
    question: "¿Es normal tener crisis a cierta edad?",
    answer:
      "Sí, las transiciones de una etapa a otra suelen generar crisis. Es parte del desarrollo humano. Lo importante es cómo las atraviesas.",
  },
  {
    question: "¿Es diferente a la depresión?",
    answer:
      "Pueden coexistir. La crisis vital es un momento de cuestionamiento; la depresión es un cuadro clínico. Si hay síntomas depresivos, también los trabajamos.",
  },
  {
    question: "¿Cuánto dura una crisis vital?",
    answer:
      "Varía mucho. Algunas personas la resuelven en meses, otras tardan más. La terapia puede acelerar el proceso y hacerlo menos doloroso.",
  },
];

const breadcrumbItems = [
  { label: "Inicio", href: "/" },
  { label: "Psicólogo Crisis Vital Chillán" },
];

export default function PsicologoCrisisVitalChillanPage() {
  return (
    <>
      <OrganicSeoScripts
        path="/psicologo-crisis-vital-chillan"
        breadcrumbItems={breadcrumbItems}
        faqs={psicologo_crisis_vital_chillanFAQs}
        serviceType="Psicología Crisis Vital"
        serviceDescription={"Psicólogo especializado en crisis vitales en Chillán. Acompañamiento en momentos de cambio, pérdida o transiciones difíciles de la vida."}
      />
      <main style={{ maxWidth: 640, margin: "0 auto", padding: "4rem 1.5rem", fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>
      <Breadcrumb items={breadcrumbItems} />
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
        <Image src="/yo.png" alt="Retrato de Gonzalo Pedrosa, psicólogo clínico" width={56} height={56} sizes="56px" style={{ borderRadius: "9999px", objectFit: "cover" }} priority />
        <div>
          <p style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#999", marginBottom: "0.125rem" }}>Chillán, Chile</p>
          <p style={{ fontWeight: 500, color: "#000" }}>Gonzalo Pedrosa</p>
        </div>
      </div>

      <h1 style={{ fontSize: "2.5rem", fontWeight: 700, letterSpacing: "-0.03em", marginBottom: "1rem", lineHeight: 1.1 }}>
        Psicólogo Crisis Vital en Chillán
      </h1>

      <p style={{ fontSize: "1.125rem", color: "#666", marginBottom: "3rem", lineHeight: 1.6 }}>
        Las crisis vitales son momentos de quiebre donde lo que era ya no
        funciona. Pueden ser dolorosas, pero también son oportunidades de
        crecimiento y transformación.
      </p>

      <section style={{ marginBottom: "3rem" }}>
        <h2 style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#999", marginBottom: "1rem" }}>
          Situaciones que pueden gatillar una crisis
        </h2>
        <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: "0.5rem" }}>
          {[
            "Pérdida de un ser querido",
            "Separación o divorcio",
            "Pérdida de empleo o cambio laboral importante",
            "Diagnóstico de enfermedad",
            "Crisis de los 30, 40 o 50",
            "Nido vacío (hijos que se van)",
            "Jubilación o cambio de etapa vital",
            "Cuestionamiento del sentido de la vida",
          ].map((item, i) => (
            <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", padding: "0.75rem 1rem", backgroundColor: "#fafafa", borderRadius: "8px", fontSize: "0.9375rem", color: "#444" }}>
              <span style={{ color: "#000", flexShrink: 0 }}>—</span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section style={{ marginBottom: "3rem" }}>
        <h2 style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#999", marginBottom: "1rem" }}>
          Síntomas de una crisis vital
        </h2>
        <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: "0.5rem" }}>
          {[
            "Sensación de vacío o falta de sentido",
            "Cuestionamiento de decisiones pasadas",
            "Ansiedad sobre el futuro",
            "Sensación de estar perdido/a",
            "Cambios en el sueño o apetito",
            "Dificultad para disfrutar como antes",
            "Preguntas existenciales recurrentes",
          ].map((item, i) => (
            <li key={i} style={{ display: "flex", alignItems: "center", gap: "0.75rem", color: "#444", fontSize: "0.9375rem" }}>
              <span style={{ color: "#000" }}>•</span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section style={{ marginBottom: "3rem" }}>
        <h2 style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#999", marginBottom: "1rem" }}>
          Cómo te puedo ayudar
        </h2>
        <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: "0.5rem" }}>
          {[
            "Contención emocional en el momento difícil",
            "Espacio para procesar lo que estás viviendo",
            "Clarificar qué es lo que realmente quieres",
            "Tomar decisiones importantes con más claridad",
            "Encontrar nuevo sentido y dirección",
            "Reconstruirte después de la crisis",
          ].map((item, i) => (
            <li key={i} style={{ display: "flex", alignItems: "center", gap: "0.75rem", color: "#444", fontSize: "0.9375rem" }}>
              <span style={{ color: "#000" }}>✓</span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section style={{ marginBottom: "3rem" }}>
        <h2 style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#999", marginBottom: "1rem" }}>
          Preguntas frecuentes
        </h2>
        <div style={{ display: "grid", gap: "0.5rem" }}>
          <details style={{ padding: "1rem", border: "1px solid #eaeaea", borderRadius: "12px" }}>
            <summary style={{ cursor: "pointer", fontWeight: 500, color: "#000" }}>¿Es normal tener crisis a cierta edad?</summary>
            <p style={{ marginTop: "0.75rem", color: "#666", lineHeight: 1.6, fontSize: "0.9375rem" }}>
              Sí, las transiciones de una etapa a otra suelen generar crisis.
              Es parte del desarrollo humano. Lo importante es cómo las
              atraviesas.
            </p>
          </details>

          <details style={{ padding: "1rem", border: "1px solid #eaeaea", borderRadius: "12px" }}>
            <summary style={{ cursor: "pointer", fontWeight: 500, color: "#000" }}>¿Es diferente a la depresión?</summary>
            <p style={{ marginTop: "0.75rem", color: "#666", lineHeight: 1.6, fontSize: "0.9375rem" }}>
              Pueden coexistir. La crisis vital es un momento de
              cuestionamiento; la{" "}
              <Link href="/psicologo-depresion-chillan" style={{ color: "#000", textDecoration: "underline" }}>
                depresión
              </Link>{" "}
              es un cuadro clínico. Si hay síntomas depresivos, también los
              trabajamos.
            </p>
          </details>

          <details style={{ padding: "1rem", border: "1px solid #eaeaea", borderRadius: "12px" }}>
            <summary style={{ cursor: "pointer", fontWeight: 500, color: "#000" }}>¿Cuánto dura una crisis vital?</summary>
            <p style={{ marginTop: "0.75rem", color: "#666", lineHeight: 1.6, fontSize: "0.9375rem" }}>
              Varía mucho. Algunas personas la resuelven en meses, otras tardan
              más. La terapia puede acelerar el proceso y hacerlo menos
              doloroso.
            </p>
          </details>
        </div>
      </section>

      <section style={{ padding: "2rem", backgroundColor: "#000", borderRadius: "16px", marginBottom: "3rem", textAlign: "center" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "0.75rem", color: "#fff" }}>
          Cada crisis es una oportunidad
        </h2>
        <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: "1.5rem", fontSize: "0.9375rem" }}>
          No tienes que atravesarla solo/a.
        </p>
        <a href={waHref("crisis vital")} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 1.5rem", backgroundColor: "#fff", color: "#000", borderRadius: "9999px", textDecoration: "none", fontWeight: 500, fontSize: "0.875rem" }}>
          Agendar sesión →
        </a>
      </section>

      <nav style={{ paddingTop: "2rem", borderTop: "1px solid #eaeaea" }}>
        <p style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#999", marginBottom: "0.75rem" }}>Servicios relacionados</p>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {[
            { label: "Duelo", href: "/psicologo-duelo-chillan" },
            { label: "Depresión", href: "/psicologo-depresion-chillan" },
            { label: "Ansiedad", href: "/psicologo-ansiedad-chillan" },
            { label: "Ruptura y dependencia", href: "/psicologo-ruptura-amorosa-chillan" },
          ].map((item, i) => (
            <Link key={i} href={item.href} style={{ color: "#666", fontSize: "0.875rem", textDecoration: "none", padding: "0.375rem 0.75rem", border: "1px solid #eaeaea", borderRadius: "9999px" }}>
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </main>
    </>
  );
}




