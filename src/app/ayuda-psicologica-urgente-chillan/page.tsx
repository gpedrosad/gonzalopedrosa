import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { OrganicSeoScripts } from "@/app/components/OrganicSeoScripts";
import { getTwitterDescription } from "@/lib/schemas";

export const metadata: Metadata = {
  title: "Ayuda psicológica urgente en Chillán | Gonzalo Pedrosa",
  description:
    "Ayuda psicológica urgente en Chillán. Si estás en crisis emocional y necesitas hablar con un profesional, contáctame. Atención presencial u online.",
  alternates: {
    canonical: "/ayuda-psicologica-urgente-chillan",
  },
  openGraph: {
    locale: "es_CL",
    siteName: "Gonzalo Pedrosa - Psicólogo",
    title: "Ayuda psicológica urgente en Chillán | Gonzalo Pedrosa",
    description:
      "Ayuda psicológica urgente en Chillán. Si estás en crisis emocional y necesitas hablar con un profesional, contáctame. Atención presencial u online.",
    url: "https://www.gonzalopedrosa.cl/ayuda-psicologica-urgente-chillan",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Retrato de Gonzalo Pedrosa, psicólogo clínico" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayuda psicológica urgente en Chillán | Gonzalo Pedrosa",
    description: getTwitterDescription(
      "Ayuda psicológica urgente en Chillán. Si estás en crisis emocional y necesitas hablar con un profesional, contáctame. Atención presencial u online.",
    ),
    images: ["/og.png"],
  },
};


const ayuda_psicologica_urgente_chillanFAQs = [
  {
    question: "¿Atienden crisis psicológicas el mismo día?",
    answer:
      "Intento priorizar casos urgentes según disponibilidad. Escríbeme por WhatsApp con una breve descripción y te indico el primer horario posible.",
  },
  {
    question: "¿Qué hago si hay riesgo de autolesión?",
    answer:
      "Si hay riesgo vital, llama a Salud Responde (600 360 7777), Fono de la Esperanza (717 200 200) o urgencias (131). La terapia complementa, no reemplaza, atención de emergencia.",
  },
  {
    question: "¿La sesión puede ser online?",
    answer:
      "Sí. En crisis emocional la videollamada suele ser más rápida de coordinar que el desplazamiento presencial.",
  },
];

const breadcrumbItems = [
  { label: "Inicio", href: "/" },
  { label: "Ayuda Psicológica Urgente Chillán" },
];

export default function AyudaPsicologicaUrgenteChillanPage() {
  return (
    <>
      <OrganicSeoScripts
        path="/ayuda-psicologica-urgente-chillan"
        online
        breadcrumbItems={breadcrumbItems}
        faqs={ayuda_psicologica_urgente_chillanFAQs}
        serviceType="Ayuda Psicológica Urgente"
        serviceDescription="Ayuda psicológica urgente en Chillán. Atención prioritaria en crisis emocional, presencial u online."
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

      <section style={{ padding: "1.25rem", backgroundColor: "#fef2f2", borderRadius: "12px", marginBottom: "2rem", border: "1px solid #fecaca" }}>
        <p style={{ fontWeight: 600, color: "#991b1b", marginBottom: "0.5rem", fontSize: "0.9375rem" }}>🚨 Si hay riesgo vital</p>
        <p style={{ color: "#7f1d1d", fontSize: "0.875rem", lineHeight: 1.6, marginBottom: "0.75rem" }}>
          Si estás pensando en hacerte daño o quitarte la vida, llama ahora:
        </p>
        <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: "0.375rem", color: "#7f1d1d", fontSize: "0.875rem" }}>
          <li><strong>Salud Responde:</strong> 600 360 7777</li>
          <li><strong>Fono de la Esperanza:</strong> 717 200 200</li>
          <li><strong>Urgencias:</strong> 131</li>
        </ul>
      </section>

      <h1 style={{ fontSize: "2.5rem", fontWeight: 700, letterSpacing: "-0.03em", marginBottom: "1rem", lineHeight: 1.1 }}>
        Ayuda Psicológica Urgente en Chillán
      </h1>

      <p style={{ fontSize: "1.125rem", color: "#666", marginBottom: "3rem", lineHeight: 1.6 }}>
        Si estás pasando por una crisis emocional y necesitas hablar con un
        profesional lo antes posible, puedo intentar darte una hora pronto. Si
        quien habla de hacerse daño es un cercano, la guía{" "}
        <Link href="/guias/si-un-cercano-habla-de-hacerse-dano" style={{ color: "#000", textDecoration: "underline" }}>
          si un cercano habla de hacerse daño
        </Link>{" "}
        dice cómo preguntar y qué números de este sitio usar.
      </p>

      <section style={{ marginBottom: "3rem" }}>
        <h2 style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#999", marginBottom: "1rem" }}>
          Situaciones de urgencia
        </h2>
        <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: "0.5rem" }}>
          {[
            "Crisis de ansiedad o pánico intensas",
            "Crisis emocional por una noticia o evento",
            "Ruptura o pérdida reciente",
            "Desborde emocional que no puedes manejar",
            "Pensamientos muy negativos o desesperanza",
            "Necesidad urgente de hablar con alguien",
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
          Cómo funciona
        </h2>
        <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: "0.5rem" }}>
          {[
            "Escríbeme por WhatsApp explicando brevemente qué pasa",
            "Intentaré darte hora lo antes posible según disponibilidad",
            "Sesión puede ser presencial u online",
            "Si no tengo disponibilidad, te orientaré sobre alternativas",
          ].map((item, i) => (
            <li key={i} style={{ display: "flex", alignItems: "center", gap: "0.75rem", color: "#444", fontSize: "0.9375rem" }}>
              <span style={{ color: "#000" }}>✓</span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section style={{ padding: "1.25rem", backgroundColor: "#fef3c7", borderRadius: "12px", marginBottom: "2.5rem", border: "1px solid #fcd34d" }}>
        <p style={{ fontWeight: 600, color: "#92400e", marginBottom: "0.5rem", fontSize: "0.9375rem" }}>⚠️ Importante</p>
        <p style={{ color: "#78350f", fontSize: "0.875rem", lineHeight: 1.6 }}>
          No ofrezco atención 24/7. Si escribes fuera de horario, responderé
          cuando pueda. Para emergencias fuera de horario, usa las líneas de
          crisis arriba mencionadas.
        </p>
      </section>

      <section style={{ marginBottom: "3rem" }}>
        <h2 style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#999", marginBottom: "1rem" }}>
          Preguntas frecuentes
        </h2>
        <div style={{ display: "grid", gap: "0.5rem" }}>
          {ayuda_psicologica_urgente_chillanFAQs.map((faq) => (
            <details key={faq.question} style={{ padding: "1rem", border: "1px solid #eaeaea", borderRadius: "12px" }}>
              <summary style={{ cursor: "pointer", fontWeight: 500, color: "#000" }}>
                {faq.question}
              </summary>
              <p style={{ marginTop: "0.75rem", color: "#666", lineHeight: 1.6, fontSize: "0.9375rem" }}>
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section style={{ padding: "2rem", backgroundColor: "#000", borderRadius: "16px", marginBottom: "3rem", textAlign: "center" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "0.75rem", color: "#fff" }}>
          ¿Necesitas hablar?
        </h2>
        <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: "1.5rem", fontSize: "0.9375rem" }}>
          Escríbeme y buscaremos un espacio pronto.
        </p>
        <a href="https://wa.me/56968257817" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 1.5rem", backgroundColor: "#fff", color: "#000", borderRadius: "9999px", textDecoration: "none", fontWeight: 500, fontSize: "0.875rem" }}>
          WhatsApp →
        </a>
      </section>

      <nav style={{ paddingTop: "2rem", borderTop: "1px solid #eaeaea" }}>
        <p style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#999", marginBottom: "0.75rem" }}>Servicios relacionados</p>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {[
            { label: "Hora hoy", href: "/hora-psicologo-chillan-hoy" },
            { label: "Crisis de pánico", href: "/psicologo-crisis-de-panico-chillan" },
            { label: "Ansiedad", href: "/psicologo-ansiedad-chillan" },
            { label: "Depresión", href: "/psicologo-depresion-chillan" },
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

