import { PenLine, MessageSquare, Calendar, User } from "lucide-react";
import { useSEO } from "../../hooks/useSEO";

const entries = [
  {
    id: 1,
    title: "El futuro de los RPGs en 2026",
    date: "28 Jul 2026",
    author: "Martín Gómez",
    intro:
      "El género RPG lleva décadas evolucionando y 2026 promete ser uno de los años más ricos en lanzamientos. Desde mundos procedurales generados por IA hasta narrativas ramificadas con cientos de finales posibles, el rol vive su mejor momento.",
    subtopics: [
      {
        h3: "Tendencias actuales",
        body: "La integración de inteligencia artificial generativa en los diálogos de los NPCs está cambiando radicalmente la experiencia. Ya no se trata de árboles de diálogo predefinidos: los personajes responden de forma única a cada jugador, recordando decisiones anteriores y adaptando su comportamiento en consecuencia.",
      },
      {
        h3: "Juegos que marcarán el año",
        body: "Títulos como Dragon's Legacy y Cyberpunk Chronicles DLC encabezan la lista de los más esperados. Ambos apuestan por mundos vivos, sistemas de facción complejos y una duración de campaña principal superior a las 60 horas.",
      },
    ],
  },
  {
    id: 2,
    title: "Guía para empezar en los esports",
    date: "21 Jul 2026",
    author: "Sofía Ramírez",
    intro:
      "Los esports dejaron de ser un hobby de nicho para convertirse en una industria multimillonaria con ligas profesionales, sponsors globales y jugadores que ganan más que muchos deportistas tradicionales. Si querés dar tus primeros pasos competitivos, esta entrada es para vos.",
    subtopics: [
      {
        h3: "¿Qué necesitás para competir?",
        body: "Antes de apuntarte a un torneo necesitás dominar un juego a nivel avanzado, contar con equipamiento adecuado (buena conexión, periféricos sin lag) y entender las reglas específicas de la modalidad competitiva. La constancia y el análisis de partidas propias son tan importantes como el talento natural.",
      },
      {
        h3: "Los mejores torneos del mundo",
        body: "El The International (Dota 2), el League of Legends World Championship, la ESL Pro League (CS2) y los torneos de Fortnite son los circuitos más prestigiosos. Muchos ofrecen clasificatorias abiertas donde cualquier equipo puede intentar llegar a la fase principal.",
      },
    ],
  },
  {
    id: 3,
    title: "El impacto de la IA en los videojuegos modernos",
    date: "14 Jul 2026",
    author: "Lucas Herrera",
    intro:
      "La inteligencia artificial siempre estuvo presente en los videojuegos, desde los fantasmas de Pac-Man hasta los comportamientos de los enemigos en los shooters modernos. Pero la IA generativa de los últimos años abre posibilidades que antes parecían ciencia ficción.",
    subtopics: [
      {
        h3: "NPCs más inteligentes",
        body: "Los personajes no jugables ahora pueden mantener conversaciones coherentes, recordar el historial del jugador y reaccionar emocionalmente a las decisiones tomadas. Esto transforma la narración de una experiencia lineal a una relación dinámica entre el jugador y el mundo virtual.",
      },
      {
        h3: "Generación de mundos procedural",
        body: "Algoritmos de IA pueden crear mapas, misiones, diálogos e incluso bandas sonoras adaptadas al contexto de cada partida. El resultado son mundos únicos para cada sesión de juego, extendiendo la vida útil de los títulos de forma casi ilimitada.",
      },
    ],
  },
];

const comments = [
  {
    user: "Gamer_Pro99",
    date: "29 Jul 2026",
    entry: "El futuro de los RPGs",
    text: "Totalmente de acuerdo con el análisis de los NPCs con IA. Jugué la demo de Dragon's Legacy y la diferencia es brutal. Los personajes recuerdan hasta los objetos que les regalaste en una partida anterior.",
  },
  {
    user: "NightOwlGamer",
    date: "22 Jul 2026",
    entry: "Esports",
    text: "Excelente guía para principiantes. Agregaría que buscar un equipo con quien practicar regularmente es tan importante como las horas de entrenamiento individual. El trabajo en equipo define al jugador competitivo.",
  },
  {
    user: "RetroPixel",
    date: "15 Jul 2026",
    entry: "IA en videojuegos",
    text: "Interesante artículo aunque me preocupa un poco la dirección. Si todos los mundos son generados por IA, ¿perdemos el arte del diseño manual? Los niveles clásicos de Super Mario tienen un genio humano detrás que no creo que la IA pueda replicar.",
  },
];

export function Blog() {
  useSEO(
    "Blog de videojuegos",
    "Blog de videojuegos de GameZone: artículos de opinión, análisis, tendencias del gaming y novedades de la industria."
  );

  return (
    <div className="container mx-auto px-4 py-8">

      {/* ── h1 principal ── */}
      <div className="flex items-center gap-3 mb-4">
        <PenLine className="w-8 h-8 text-cyan-400" />
        <h1 className="text-4xl font-bold text-white">Blog de videojuegos</h1>
      </div>
      <p className="text-slate-400 text-lg mb-10">
        Opiniones, análisis y reflexiones del equipo editorial sobre el mundo de los videojuegos.
      </p>

      {/* ── Entradas ── */}
      <section className="space-y-12 mb-16">
        {entries.map((entry) => (
          <article key={entry.id} className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 md:p-8">

            {/* h2 por entrada */}
            <h2 className="text-2xl font-bold text-white mb-3">{entry.title}</h2>

            <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> {entry.date}
              </span>
              <span className="flex items-center gap-1">
                <User className="w-3.5 h-3.5" /> {entry.author}
              </span>
            </div>

            <p className="text-slate-300 mb-6">{entry.intro}</p>

            <div className="space-y-5 pl-4 border-l-2 border-cyan-500/30">
              {entry.subtopics.map(({ h3, body }) => (
                <div key={h3}>
                  {/* h3 por subtema */}
                  <h3 className="text-lg font-semibold text-cyan-300 mb-2">{h3}</h3>
                  <p className="text-slate-400">{body}</p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>

      {/* ── Sección de comentarios ── */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <MessageSquare className="w-6 h-6 text-purple-400" />
          {/* h2 comentarios */}
          <h2 className="text-2xl font-bold text-white">Comentarios de la comunidad</h2>
        </div>

        <div className="space-y-5">
          {comments.map((c, i) => (
            <div key={i} className="bg-slate-800/40 border border-slate-700 rounded-lg p-5">
              {/* h3 por comentario */}
              <h3 className="text-base font-semibold text-purple-300 mb-1">
                {c.user}{" "}
                <span className="text-slate-600 font-normal text-sm">
                  sobre «{c.entry}» · {c.date}
                </span>
              </h3>
              <p className="text-slate-400 text-sm">{c.text}</p>
            </div>
          ))}
        </div>

        {/* Formulario de nuevo comentario */}
        <div className="mt-8 bg-slate-800/30 border border-slate-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Dejá tu comentario</h3>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Tu nombre o alias"
              className="w-full bg-slate-900/60 border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 text-sm"
            />
            <textarea
              rows={4}
              placeholder="Escribí tu comentario aquí..."
              className="w-full bg-slate-900/60 border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 text-sm resize-none"
            />
            <button className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold px-6 py-2 rounded-lg text-sm transition-colors">
              Publicar comentario
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
