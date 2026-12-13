import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { OrganicSeoScripts } from "@/app/components/OrganicSeoScripts";
import { getTwitterDescription } from "@/lib/schemas";
import { waHref } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terapia para el control de la ira en Chillán | Pedrosa",
  description:
    "Terapia para el control de la ira en Chillán. Aprende a manejar la rabia, la impulsividad y las reacciones explosivas de forma efectiva.",
  alternates: {
    canonical: "/terapia-control-ira-chillan",
  },
  openGraph: {
    locale: "es_CL",
    siteName: "Gonzalo Pedrosa - Psicólogo",
    title: "Terapia Control de Ira en Chillán | Gonzalo Pedrosa",
    description: "Aprende a manejar la rabia y la impulsividad de forma efectiva con terapia profesional.",
    url: "https://www.gonzalopedrosa.cl/terapia-control-ira-chillan",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Retrato de Gonzalo Pedrosa, psicólogo clínico" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Control de Ira en Chillán",
    description: getTwitterDescription("Maneja la rabia y las reacciones explosivas con terapia."),
    images: ["/og.png"],
  },
};


const terapia_control_ira_chillanFAQs = [
  {
    question: "¿La ira se puede aprender a regular?",
    answer:
      "Sí. Con técnicas de regulación emocional, identificación de disparadores y comunicación asertiva se reduce la frecuencia e intensidad de los estallidos.",
  },
  {
    question: "¿Necesito medicación?",
    answer:
      "No siempre. La TCC es el primer abordaje. Si hay impulsividad severa, evaluamos derivación a psiquiatra.",
  },
  {
    question: "¿Atienden hombres con problemas de ira?",
    answer:
      "Sí. Es uno de los motivos frecuentes de consulta masculina en Chillán y online.",
  },
];

const breadcrumbItems = [
  { label: "Inicio", href: "/" },
  { label: "Terapia Control Ira Chillán" },
];

export default function TerapiaControlIraChillanPage() {
  return (
    <>
      <OrganicSeoScripts
        path="/terapia-control-ira-chillan"
        online
        breadcrumbItems={breadcrumbItems}
        faqs={terapia_control_ira_chillanFAQs}
        serviceType="Terapia Control de Ira"
        serviceDescription="Terapia para el control de la ira en Chillán. Manejo de rabia e impulsividad con enfoque cognitivo-conductual."
      />
      <main style={{ maxWidth: 640, margin: "0 auto", padding: "4rem 1.5rem", fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>
      <Breadcrumb items={breadcrumbItems} />
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
        <Image src="/yo.png" alt="Retrato de Gonzalo Pedrosa, psicólogo clínico" width={64} height={64} sizes="64px" style={{ borderRadius: "9999px", objectFit: "cover" }} priority />
        <div>
          <p style={{ fontWeight: 600, marginBottom: "0.125rem" }}>Gonzalo Pedrosa</p>
          <p style={{ fontSize: "0.875rem", color: "#666" }}>Psicólogo Clínico · +7 años de experiencia</p>
        </div>
      </div>

      <p style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#999", marginBottom: "0.75rem" }}>Chillán, Chile</p>

      <h1 style={{ fontSize: "2.5rem", fontWeight: 700, letterSpacing: "-0.03em", marginBottom: "1rem", lineHeight: 1.1 }}>
        Terapia Control de Ira en Chillán
      </h1>

      <p style={{ fontSize: "1.125rem", color: "#666", marginBottom: "3rem", lineHeight: 1.6 }}>
        La ira es una emoción normal, pero cuando se sale de control puede
        dañar tus relaciones, trabajo y bienestar. La terapia te enseña a
        manejarla de forma saludable.
      </p>

      <section style={{ marginBottom: "3rem" }}>
        <h2 style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#999", marginBottom: "1rem" }}>
          Señales de problemas con la ira
        </h2>
        <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: "0.5rem" }}>
          {[
            "Reacciones explosivas desproporcionadas",
            "Dificultad para calmarte una vez que te enojas",
            "Arrepentimiento frecuente por cosas que dijiste o hiciste",
            "Problemas en relaciones por tu forma de reaccionar",
            "Agresividad verbal o física",
            "Irritabilidad constante",
            "Resentimiento acumulado",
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
          Qué trabajamos
        </h2>
        <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: "0.5rem" }}>
          {[
            "Identificar los disparadores de tu ira",
            "Técnicas de regulación emocional",
            "Comunicación asertiva (expresar sin agredir)",
            "Manejo de la frustración",
            "Entender qué hay debajo de la rabia",
            "Reparar relaciones dañadas",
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
            <summary style={{ cursor: "pointer", fontWeight: 500, color: "#000" }}>¿Puedo aprender a controlar mi ira?</summary>
            <p style={{ marginTop: "0.75rem", color: "#666", lineHeight: 1.6, fontSize: "0.9375rem" }}>
              Sí. La ira es una emoción que se puede aprender a regular. Con las
              técnicas adecuadas puedes responder en vez de reaccionar.
            </p>
          </details>

          <details style={{ padding: "1rem", border: "1px solid #eaeaea", borderRadius: "12px" }}>
            <summary style={{ cursor: "pointer", fontWeight: 500, color: "#000" }}>¿Esto significa que no voy a enojarme nunca?</summary>
            <p style={{ marginTop: "0.75rem", color: "#666", lineHeight: 1.6, fontSize: "0.9375rem" }}>
              No. El objetivo no es eliminar la ira (es imposible y no sería
              sano), sino manejarla para que no te controle ni dañe a otros.
            </p>
          </details>

          <details style={{ padding: "1rem", border: "1px solid #eaeaea", borderRadius: "12px" }}>
            <summary style={{ cursor: "pointer", fontWeight: 500, color: "#000" }}>¿Es necesario que venga mi pareja?</summary>
            <p style={{ marginTop: "0.75rem", color: "#666", lineHeight: 1.6, fontSize: "0.9375rem" }}>
              No necesariamente. El trabajo es contigo. Si más adelante tiene
              sentido incorporar a tu pareja, lo evaluamos. También ofrezco{" "}
              <Link href="/terapia-de-pareja-chillan" style={{ color: "#000", textDecoration: "underline" }}>terapia de pareja</Link>.
            </p>
          </details>
        </div>
      </section>

      <section style={{ padding: "2rem", backgroundColor: "#000", borderRadius: "16px", marginBottom: "3rem", textAlign: "center" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "0.75rem", color: "#fff" }}>
          Recupera el control
        </h2>
        <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: "1.5rem", fontSize: "0.9375rem" }}>
          No tienes que seguir dañando lo que más quieres.
        </p>
        <a href={waHref("control de la ira")} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 1.5rem", backgroundColor: "#fff", color: "#000", borderRadius: "9999px", textDecoration: "none", fontWeight: 500, fontSize: "0.875rem" }}>
          Agendar sesión →
        </a>
      </section>

      <nav style={{ paddingTop: "2rem", borderTop: "1px solid #eaeaea" }}>
        <p style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#999", marginBottom: "0.75rem" }}>Servicios relacionados</p>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {[
            { label: "Psicólogo adultos", href: "/psicologo-adulto-chillan" },
            { label: "Manejo frustración", href: "/psicologo-manejo-frustracion-chillan" },
            { label: "Terapia de pareja", href: "/terapia-de-pareja-chillan" },
            { label: "Estrés laboral", href: "/psicologo-estres-laboral-chillan" },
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

