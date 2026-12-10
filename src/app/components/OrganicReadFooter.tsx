"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HEALTH_PROVIDER_REGISTRY } from "@/lib/site-config";

const HIDDEN_PREFIXES = ["/ads", "/sitelink", "/interno", "/links"];

/**
 * Evento de clic a WhatsApp en páginas orgánicas. Nombre distinto de
 * `whatsapp_lead` (conversión de Ads) para no mezclar ambas mediciones.
 * Los enlaces con `data-wa-tracked` (WhatsAppButton) ya disparan su evento.
 */
const ORGANIC_WHATSAPP_EVENT = "whatsapp_click_organico";

const linkStyle = { color: "#111" } as const;

export function OrganicReadFooter() {
  const pathname = usePathname() || "/";
  const hidden = HIDDEN_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );

  useEffect(() => {
    if (hidden) return;
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const anchor = target?.closest?.('a[href^="https://wa.me/"]');
      if (!anchor || anchor.hasAttribute("data-wa-tracked")) return;
      const dataLayer = (window.dataLayer = window.dataLayer || []);
      dataLayer.push({
        event: ORGANIC_WHATSAPP_EVENT,
        page_path: window.location.pathname,
        label: anchor.getAttribute("href") ?? "",
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
    };
  }, [hidden]);

  if (hidden) return null;

  return (
    <footer
      style={{
        maxWidth: 720,
        margin: "0 auto",
        padding: "1.25rem 1.5rem 2.5rem",
        borderTop: "1px solid #eee",
      }}
    >
      <nav aria-label="Agendar y datos de la consulta" style={{ marginBottom: "1rem" }}>
        <p
          style={{
            margin: "0 0 0.5rem",
            fontSize: "0.75rem",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: "#888",
          }}
        >
          Consulta
        </p>
        <p style={{ margin: 0, fontSize: "0.875rem", color: "#444", lineHeight: 1.6 }}>
          <Link href="/agendar" style={linkStyle}>
            Agendar hora
          </Link>
          {" · "}
          <Link href="/consulta-psicologica-precio-chillan" style={linkStyle}>
            Precio
          </Link>
          {" · "}
          <Link href="/psicologo-isapre-chillan" style={linkStyle}>
            Reembolso Isapre
          </Link>
          {" · "}
          <Link href="/perfil" style={linkStyle}>
            Perfil profesional (RNPI {HEALTH_PROVIDER_REGISTRY})
          </Link>
        </p>
        <p style={{ margin: "0.25rem 0 0", fontSize: "0.8125rem", color: "#666" }}>
          Consulta en el centro de Chillán y online a todo Chile.
        </p>
      </nav>
      <nav aria-label="Guías y preguntas">
        <p
          style={{
            margin: "0 0 0.5rem",
            fontSize: "0.75rem",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: "#888",
          }}
        >
          Para leer más
        </p>
        <p style={{ margin: 0, fontSize: "0.875rem", color: "#444" }}>
          <Link href="/guias" style={linkStyle}>
            Guías
          </Link>
          {" · "}
          <Link href="/preguntas" style={linkStyle}>
            Preguntas
          </Link>
        </p>
      </nav>
    </footer>
  );
}
