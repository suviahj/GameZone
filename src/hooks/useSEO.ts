import { useEffect } from "react";

const SITE_NAME = "GameZone";
const DEFAULT_TITLE = "GameZone | Noticias y reseñas de videojuegos";
const DEFAULT_DESC =
  "GameZone: noticias de videojuegos, reseñas, lanzamientos, guías y recomendaciones de los mejores videojuegos para PC.";

/**
 * Actualiza <title> y <meta name="description"> en cada página.
 * Garantiza que los buscadores vean el título y descripción correctos
 * por ruta en esta SPA.
 */
export function useSEO(pageTitle?: string, description?: string) {
  useEffect(() => {
    // Título de la pestaña / buscador
    document.title = pageTitle ? `${pageTitle} | ${SITE_NAME}` : DEFAULT_TITLE;

    // Meta description
    let metaDesc = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute("content", description ?? DEFAULT_DESC);

    // Robots: siempre index, follow
    let metaRobots = document.querySelector<HTMLMetaElement>(
      'meta[name="robots"]'
    );
    if (!metaRobots) {
      metaRobots = document.createElement("meta");
      metaRobots.setAttribute("name", "robots");
      document.head.appendChild(metaRobots);
    }
    metaRobots.setAttribute("content", "index, follow");
  }, [pageTitle, description]);
}
