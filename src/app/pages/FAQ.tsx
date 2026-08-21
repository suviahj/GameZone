import { HelpCircle, ChevronRight } from "lucide-react";
import { useSEO } from "../../hooks/useSEO";

const faqs = [
  {
    q: "¿Qué es GameZone?",
    h3: "Nuestra identidad",
    a: "GameZone es un portal de videojuegos independiente especializado en noticias, reseñas, guías y análisis de la industria. Nacimos con el objetivo de ofrecer contenido de calidad, sin publicidad invasiva y con opiniones honestas. Nuestro equipo está formado por jugadores apasionados que cubren el gaming desde una perspectiva crítica y accesible para todos los públicos.",
  },
  {
    q: "¿Con qué frecuencia se actualiza el contenido?",
    h3: "Ritmo de publicación",
    a: "Publicamos contenido de forma diaria. Las noticias de último momento se actualizan en tiempo real a medida que ocurren. Las reseñas se publican los martes y jueves. Las guías y los artículos del blog aparecen los lunes, miércoles y viernes. El Top Games se recalcula cada semana los domingos a medianoche.",
  },
  {
    q: "¿Cómo se calculan las puntuaciones de las reseñas?",
    h3: "Metodología de puntuación",
    a: "Cada reseña es evaluada por al menos dos redactores sobre una escala del 0 al 10. Se consideran los siguientes factores con igual peso: jugabilidad (mecánicas, controles, nivel de desafío), historia y narrativa, apartado técnico (gráficos, sonido, rendimiento), duración y rejugabilidad, y propuesta de valor respecto al precio. La puntuación final es el promedio ponderado, revisado por el editor de sección.",
  },
  {
    q: "¿Puedo sugerir un juego para reseña?",
    h3: "Proceso de sugerencias",
    a: "¡Claro que sí! Podés enviarnos tu sugerencia a través de la sección de contacto del sitio. Priorizamos los juegos más solicitados por la comunidad, los títulos indie con alto potencial y los lanzamientos de estudios argentinos y latinoamericanos. No podemos garantizar que reseñemos todos los juegos sugeridos, pero sí leemos cada mensaje.",
  },
  {
    q: "¿Cómo funciona el ranking Top Games?",
    h3: "Algoritmo de ranking",
    a: "El Top Games combina tres fuentes de datos: la puntuación editorial interna de GameZone (50%), la valoración de la comunidad de usuarios registrados (30%) y la puntuación promedio de otras publicaciones especializadas de referencia (20%). El ranking se actualiza semanalmente y puede variar con el lanzamiento de actualizaciones mayores o DLCs que cambien significativamente la experiencia de juego.",
  },
  {
    q: "¿GameZone recibe juegos gratis de las desarrolladoras?",
    h3: "Transparencia editorial",
    a: "Sí, a veces recibimos copias de revisión (review keys) de juegos antes de su lanzamiento. Esto es una práctica estándar del periodismo de videojuegos. Sin embargo, nuestra política editorial garantiza que estos acuerdos no influyen en las puntuaciones ni en el contenido de las reseñas. Siempre indicamos cuando una copia fue proporcionada por la desarrolladora o distribuidora.",
  },
  {
    q: "¿Puedo contribuir como redactor en GameZone?",
    h3: "Únete al equipo",
    a: "Estamos abiertos a colaboradores externos con experiencia en escritura y pasión por los videojuegos. Si te interesa escribir reseñas, guías o artículos de opinión, podés enviarnos una muestra de tu trabajo y tu área de especialización. Buscamos especialmente redactores con conocimiento de géneros poco cubiertos como los JRPGs, los juegos de estrategia y el gaming retro.",
  },
];

export function FAQ() {
  useSEO(
    "Preguntas frecuentes sobre videojuegos",
    "Preguntas frecuentes sobre GameZone: cómo funcionan nuestras reseñas de videojuegos, el ranking Top Games, la frecuencia de publicación y más."
  );

  return (
    <div className="container mx-auto px-4 py-8">

      {/* ── h1 principal ── */}
      <div className="flex items-center gap-3 mb-4">
        <HelpCircle className="w-8 h-8 text-cyan-400" />
        <h1 className="text-4xl font-bold text-white">Preguntas frecuentes sobre videojuegos</h1>
      </div>
      <p className="text-slate-400 text-lg mb-10">
        Todo lo que necesitás saber sobre GameZone, nuestro contenido y cómo trabajamos.
      </p>

      <div className="space-y-6">
        {faqs.map(({ q, h3, a }, i) => (
          <section
            key={i}
            className="bg-slate-800/50 border border-slate-700 rounded-xl p-6"
          >
            {/* h2 por pregunta */}
            <div className="flex items-start gap-3 mb-3">
              <ChevronRight className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
              <h2 className="text-lg font-semibold text-white">{q}</h2>
            </div>

            <div className="pl-8">
              {/* h3 subtítulo de respuesta */}
              <h3 className="text-sm font-semibold text-cyan-400 mb-2 uppercase tracking-wide">
                {h3}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">{a}</p>
            </div>
          </section>
        ))}
      </div>

      {/* Contacto al pie de la FAQ */}
      <div className="mt-10 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 rounded-xl p-6 text-center">
        <h2 className="text-xl font-semibold text-white mb-2">
          ¿No encontraste lo que buscabas?
        </h2>
        <h3 className="text-base text-cyan-400 mb-3">Contactanos directamente</h3>
        <p className="text-slate-400 text-sm">
          Si tu pregunta no está en esta lista, podés escribirnos a{" "}
          <strong className="text-white">contacto@gamezone.com</strong> y te responderemos
          en un plazo máximo de 48 horas hábiles.
        </p>
      </div>

    </div>
  );
}
