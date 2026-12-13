import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/app/components/Breadcrumb";
import { OrganicSeoScripts } from "@/app/components/OrganicSeoScripts";
import { getTwitterDescription } from "@/lib/schemas";
import { RelatedReading } from "@/app/components/RelatedReading";
import { waHref } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Trastornos alimenticios en Chillán: anorexia y bulimia",
  description:
    "Anorexia, bulimia, atracón y otras relaciones con la comida en Chillán. Señales de alerta y cuándo sumar nutrición o psiquiatría. No es una dieta.",
  alternates: {
    canonical: "/psicologo-trastornos-alimenticios-chillan",
  },
  openGraph: {
    locale: "es_CL",
    siteName: "Gonzalo Pedrosa - Psicólogo",
    title: "Trastornos alimenticios en Chillán: anorexia y bulimia",
    description: "Anorexia, bulimia, atracón y otras relaciones con la comida en Chillán. Señales de alerta y cuándo sumar nutrición o psiquiatría. No es una dieta.",
    url: "https://www.gonzalopedrosa.cl/psicologo-trastornos-alimenticios-chillan",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Retrato de Gonzalo Pedrosa, psicólogo clínico" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trastornos alimenticios en Chillán: anorexia y bulimia",
    description: getTwitterDescription("Anorexia, bulimia, atracón y otras relaciones con la comida en Chillán. Señales de alerta y cuándo sumar nutrición o psiquiatría. No es una dieta."),
    images: ["/og.png"],
  },
};



const psicologo_trastornos_alimenticios_chillanFAQs = [
  {
    question: "¿Solo atiendes casos graves?",
    answer:
      "No. También trabajo con personas que tienen una relación problemática con la comida sin llegar a un diagnóstico completo. La prevención es importante.",
  },
  {
    question: "¿Necesito ver también a un nutricionista?",
    answer:
      "Generalmente sí, especialmente en casos más severos. El trabajo conjunto psicólogo-nutricionista es lo más efectivo.",
  },
  {
    question: "¿Qué pasa si hay una recaída?",
    answer:
      "Una recaída puede formar parte del proceso. Lo útil es retomar la conversación y mirar qué pasó, sin tratarla como un fracaso cerrado.",
  },
  {
    question: "¿Cuánto dura el proceso?",
    answer:
      "No se mide en una sesión. En anorexia y bulimia suele hablarse de meses, a veces más. No hay un plazo único en esta página.",
  },
];

const breadcrumbItems = [
  { label: "Inicio", href: "/" },
  { label: "Psicólogo Trastornos Alimenticios Chillán" },
];

export default function PsicologoTrastornosAlimenticiosChillanPage() {
  return (
    <>
      <OrganicSeoScripts
        path="/psicologo-trastornos-alimenticios-chillan"
        breadcrumbItems={breadcrumbItems}
        faqs={psicologo_trastornos_alimenticios_chillanFAQs}
        serviceType="Psicología Trastornos Alimenticios"
        serviceDescription={"Anorexia, bulimia, atracón y otras relaciones con la comida en Chillán. Señales de alerta. No es una dieta."}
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
        Trastornos alimenticios en Chillán: anorexia, bulimia y atracón
      </h1>

      <p style={{ fontSize: "1.125rem", color: "#666", marginBottom: "3rem", lineHeight: 1.6 }}>
        Anorexia, bulimia, atracón y otras relaciones con la comida caben en
        esta página. No es una dieta ni una meta de peso. Cómo se come para
        calmar una emoción, sin un plan alimentario, está en la guía de{" "}
        <Link href="/guias/emocion-y-comida" style={{ color: "#000", textDecoration: "underline" }}>
          emoción y comida
        </Link>
        . La{" "}
        <Link href="/psicologo-obesidad-chillan" style={{ color: "#000", textDecoration: "underline" }}>
          obesidad
        </Link>{" "}
        y la{" "}
        <Link href="/psicologo-obesidad-chillan#evaluacion-bariatrica" style={{ color: "#000", textDecoration: "underline" }}>
          evaluación para manga o bypass
        </Link>{" "}
        están en la misma ficha.
      </p>

      <section style={{ padding: "1.25rem", backgroundColor: "#fef3c7", borderRadius: "12px", marginBottom: "2.5rem", border: "1px solid #fcd34d" }}>
        <p style={{ fontWeight: 600, color: "#92400e", marginBottom: "0.5rem", fontSize: "0.9375rem" }}>⚠️ Importante</p>
        <p style={{ color: "#78350f", fontSize: "0.875rem", lineHeight: 1.6 }}>
          Los trastornos alimenticios severos se miran con más de un profesional
          (psicología, psiquiatría, nutrición). Si hay riesgo vital, como una
          desnutrición severa o conductas purgativas extremas, hace falta
          atención médica urgente. Salud Responde: 600 360 7777.
        </p>
      </section>

      <section style={{ marginBottom: "3rem" }}>
        <h2 style={{ fontSize: "1.35rem", fontWeight: 600, letterSpacing: "-0.02em", marginBottom: "0.75rem", lineHeight: 1.3 }}>
          Señales de anorexia y de bulimia
        </h2>
        <div style={{ display: "grid", gap: "1rem" }}>
          <div style={{ padding: "1rem", backgroundColor: "#fafafa", borderRadius: "8px" }}>
            <p style={{ fontWeight: 600, marginBottom: "0.5rem", color: "#000" }}>Anorexia</p>
            <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: "0.25rem" }}>
              {["Restricción severa de comida", "Miedo intenso a engordar", "Verse con más peso del que marca la balanza", "Ejercicio que ya no se puede parar"].map((item) => (
                <li key={item} style={{ fontSize: "0.875rem", color: "#666" }}>• {item}</li>
              ))}
            </ul>
          </div>
          <div style={{ padding: "1rem", backgroundColor: "#fafafa", borderRadius: "8px" }}>
            <p style={{ fontWeight: 600, marginBottom: "0.5rem", color: "#000" }}>Bulimia</p>
            <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: "0.25rem" }}>
              {["Atracones de comida", "Vómitos autoprovocados", "Uso de laxantes o diuréticos", "Ayunos o ejercicio para compensar"].map((item) => (
                <li key={item} style={{ fontSize: "0.875rem", color: "#666" }}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section style={{ marginBottom: "3rem" }}>
        <h2 style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#999", marginBottom: "1rem" }}>
          Trastornos que trato
        </h2>
        <div style={{ display: "grid", gap: "0.75rem" }}>
          {[
            { tipo: "Anorexia nerviosa", desc: "Restricción alimentaria, miedo intenso a subir de peso." },
            { tipo: "Bulimia nerviosa", desc: "Atracones seguidos de conductas compensatorias." },
            { tipo: "Trastorno por atracón", desc: "Episodios de comer en exceso sin control." },
            { tipo: "Otros TCANE", desc: "Relación problemática con comida que no cumple todos los criterios." },
          ].map((item, i) => (
            <div key={i} style={{ padding: "1rem", backgroundColor: "#fafafa", borderRadius: "8px" }}>
              <p style={{ fontWeight: 600, marginBottom: "0.25rem", color: "#000" }}>{item.tipo}</p>
              <p style={{ fontSize: "0.875rem", color: "#666" }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: "3rem" }}>
        <h2 style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#999", marginBottom: "1rem" }}>
          Enfoque de tratamiento
        </h2>
        <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: "0.5rem" }}>
          {[
            "Entender la función del trastorno en tu vida",
            "Trabajo en imagen corporal",
            "Regulación emocional (la comida como regulador)",
            "Identificar y cambiar pensamientos distorsionados",
            "Reconstruir una relación sana con la comida",
            "Trabajar autoestima y autocrítica",
            "Abordar traumas o experiencias relacionadas",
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
            <summary style={{ cursor: "pointer", fontWeight: 500, color: "#000" }}>¿Solo atiendes casos graves?</summary>
            <p style={{ marginTop: "0.75rem", color: "#666", lineHeight: 1.6, fontSize: "0.9375rem" }}>
              No. También trabajo con personas que tienen una relación
              problemática con la comida sin llegar a un diagnóstico completo.
              La prevención es importante.
            </p>
          </details>

          <details style={{ padding: "1rem", border: "1px solid #eaeaea", borderRadius: "12px" }}>
            <summary style={{ cursor: "pointer", fontWeight: 500, color: "#000" }}>¿Necesito ver también a un nutricionista?</summary>
            <p style={{ marginTop: "0.75rem", color: "#666", lineHeight: 1.6, fontSize: "0.9375rem" }}>
              Generalmente sí, especialmente en casos más severos. El trabajo
              conjunto psicólogo-nutricionista es lo más efectivo.
            </p>
          </details>

          <details style={{ padding: "1rem", border: "1px solid #eaeaea", borderRadius: "12px" }}>
            <summary style={{ cursor: "pointer", fontWeight: 500, color: "#000" }}>¿Qué pasa si hay una recaída?</summary>
            <p style={{ marginTop: "0.75rem", color: "#666", lineHeight: 1.6, fontSize: "0.9375rem" }}>
              Una recaída puede formar parte del proceso. Lo útil es retomar la
              conversación y mirar qué pasó, sin tratarla como un fracaso cerrado.
            </p>
          </details>

          <details style={{ padding: "1rem", border: "1px solid #eaeaea", borderRadius: "12px" }}>
            <summary style={{ cursor: "pointer", fontWeight: 500, color: "#000" }}>¿Cuánto dura el proceso?</summary>
            <p style={{ marginTop: "0.75rem", color: "#666", lineHeight: 1.6, fontSize: "0.9375rem" }}>
              No se mide en una sesión. En anorexia y bulimia suele hablarse de
              meses, a veces más. No hay un plazo único en esta página.
            </p>
          </details>
        </div>
      </section>

      <section style={{ padding: "2rem", backgroundColor: "#000", borderRadius: "16px", marginBottom: "3rem", textAlign: "center" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "0.75rem", color: "#fff" }}>
          Da el primer paso
        </h2>
        <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: "1.5rem", fontSize: "0.9375rem" }}>
          La recuperación es posible. Pide ayuda.
        </p>
        <a href={waHref("trastornos alimenticios")} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 1.5rem", backgroundColor: "#fff", color: "#000", borderRadius: "9999px", textDecoration: "none", fontWeight: 500, fontSize: "0.875rem" }}>
          Agendar sesión →
        </a>
      </section>

      <nav style={{ paddingTop: "2rem", borderTop: "1px solid #eaeaea" }}>
        <p style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#999", marginBottom: "0.75rem" }}>Servicios relacionados</p>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {[
            { label: "Obesidad", href: "/psicologo-obesidad-chillan" },
            { label: "Autoestima", href: "/psicologo-baja-autoestima-chillan" },
            { label: "Ansiedad", href: "/psicologo-ansiedad-chillan" },
          ].map((item, i) => (
            <Link key={i} href={item.href} style={{ color: "#666", fontSize: "0.875rem", textDecoration: "none", padding: "0.375rem 0.75rem", border: "1px solid #eaeaea", borderRadius: "9999px" }}>
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    <RelatedReading currentPath="/psicologo-trastornos-alimenticios-chillan" />
    </main>
    </>
  );
}




