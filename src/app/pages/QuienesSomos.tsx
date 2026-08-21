import { Users, History, Target, Eye, Layers, Newspaper, FileText, BookOpen, Trophy } from "lucide-react";
import { useSEO } from "../../hooks/useSEO";

const team = [
  { role: "Editor en Jefe", name: "Alejandro Martínez", area: "RPG · Aventura" },
  { role: "Redactora Senior", name: "Sofía Ramírez", area: "Esports · Competitivo" },
  { role: "Analista Técnico", name: "Lucas Herrera", area: "Tecnología · Indie" },
  { role: "Redactor", name: "Martín Gómez", area: "Acción · Terror" },
  { role: "Community Manager", name: "Valentina Cruz", area: "Comunidad · Redes" },
  { role: "Diseñadora Web", name: "Camila Torres", area: "UX · Visual" },
];

export function QuienesSomos() {
  useSEO(
    "Quiénes Somos",
    "Conocé al equipo de GameZone: nuestra historia, misión y visión como portal de noticias y reseñas de videojuegos independiente."
  );

  return (
    <div className="container mx-auto px-4 py-8">

      {/* ── h1 principal ── */}
      <div className="flex items-center gap-3 mb-4">
        <Users className="w-8 h-8 text-cyan-400" />
        <h1 className="text-4xl font-bold text-white">Quiénes Somos</h1>
      </div>
      <p className="text-slate-400 text-lg mb-10">
        Conocé el equipo, los valores y la historia detrás de GameZone.
      </p>

      {/* ── Historia ── */}
      <section className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 md:p-8 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <History className="w-6 h-6 text-purple-400" />
          <h2 className="text-2xl font-semibold text-white">Nuestra Historia</h2>
        </div>

        <p className="text-slate-300 mb-4">
          GameZone nació en 2021 como un proyecto personal de un grupo de amigos apasionados
          por los videojuegos que se sentían frustrados con el estado de los medios gaming
          de la época: repletos de publicidad, con reseñas apresuradas y sin conexión real
          con la comunidad de jugadores.
        </p>
        <p className="text-slate-300 mb-4">
          Lo que empezó como un blog con tres redactores y una audiencia de apenas 200
          lectores mensuales creció orgánicamente hasta convertirse en uno de los portales
          de videojuegos de referencia en habla hispana, con más de 500.000 visitas
          mensuales y una comunidad activa de decenas de miles de seguidores.
        </p>
        <p className="text-slate-300">
          En 2023 incorporamos nuestras secciones de Guías y Top Games, y en 2025 lanzamos
          la plataforma de cursos en línea para acercar el conocimiento del game design a
          toda la comunidad. Hoy somos un equipo de seis personas, pero mantenemos el
          espíritu independiente y honesto del primer día.
        </p>
      </section>

      {/* ── Misión ── */}
      <section className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 md:p-8 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Target className="w-6 h-6 text-cyan-400" />
          <h2 className="text-2xl font-semibold text-white">Nuestra Misión</h2>
        </div>

        <p className="text-slate-300 mb-3">
          Nuestra misión es brindar información de calidad, honesta e independiente sobre
          el mundo de los videojuegos, contribuyendo a que los jugadores tomen decisiones
          informadas y disfruten más de su pasión.
        </p>
        <p className="text-slate-300">
          Creemos que el periodismo de videojuegos debe ser riguroso, accesible y libre de
          conflictos de interés. Por eso nunca aceptamos publicidad nativa que se disfrace
          de contenido editorial, y siempre comunicamos de forma transparente nuestras
          relaciones con desarrolladoras y distribuidoras.
        </p>
      </section>

      {/* ── Visión ── */}
      <section className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 md:p-8 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Eye className="w-6 h-6 text-purple-400" />
          <h2 className="text-2xl font-semibold text-white">Nuestra Visión</h2>
        </div>

        <p className="text-slate-300 mb-3">
          Aspiramos a ser el portal de videojuegos en español más confiable y completo de
          América Latina, reconocido por su credibilidad editorial, la profundidad de su
          análisis y el respeto genuino por su comunidad.
        </p>
        <p className="text-slate-300">
          Visualizamos un GameZone donde cada jugador, sin importar su nivel de experiencia
          o su plataforma favorita, encuentre contenido relevante que enriquezca su
          experiencia de juego: desde el análisis del indie más pequeño hasta la cobertura
          en vivo de los eventos más grandes de la industria.
        </p>
      </section>

      {/* ── Qué ofrecemos ── */}
      <section className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 md:p-8 mb-8">
        <div className="flex items-center gap-2 mb-6">
          <Layers className="w-6 h-6 text-cyan-400" />
          <h2 className="text-2xl font-semibold text-white">Qué Ofrecemos</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-slate-900/40 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Newspaper className="w-4 h-4 text-cyan-400" />
              <h3 className="text-base font-semibold text-cyan-300">Noticias</h3>
            </div>
            <p className="text-slate-400 text-sm">
              Cobertura diaria de los últimos anuncios, actualizaciones, lanzamientos y
              novedades de la industria. Sin clickbait, sin rumores sin confirmar.
            </p>
          </div>

          <div className="bg-slate-900/40 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="w-4 h-4 text-purple-400" />
              <h3 className="text-base font-semibold text-purple-300">Reseñas</h3>
            </div>
            <p className="text-slate-400 text-sm">
              Análisis en profundidad con metodología clara, tiempo de juego real y
              puntuaciones honestas. Cubrimos PC, consolas y plataformas móviles.
            </p>
          </div>

          <div className="bg-slate-900/40 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              <h3 className="text-base font-semibold text-cyan-300">Guías y Trucos</h3>
            </div>
            <p className="text-slate-400 text-sm">
              Guías paso a paso, walkthroughs, builds óptimos y consejos estratégicos para
              los juegos más populares. Desde principiantes hasta jugadores avanzados.
            </p>
          </div>

          <div className="bg-slate-900/40 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="w-4 h-4 text-yellow-400" />
              <h3 className="text-base font-semibold text-yellow-300">Top Games y Rankings</h3>
            </div>
            <p className="text-slate-400 text-sm">
              Ranking semanal de los mejores juegos basado en puntuación editorial,
              valoración de usuarios y consenso crítico. Una referencia para decidir
              qué jugar a continuación.
            </p>
          </div>
        </div>
      </section>

      {/* ── Equipo ── */}
      <section className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 md:p-8">
        <div className="flex items-center gap-2 mb-6">
          <Users className="w-6 h-6 text-cyan-400" />
          <h2 className="text-2xl font-semibold text-white">Nuestro Equipo</h2>
        </div>

        <div className="space-y-4">
          <div>
            <h3 className="text-base font-semibold text-cyan-300 mb-3">
              Redactores y Analistas
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {team.slice(0, 4).map(({ role, name, area }) => (
                <div
                  key={name}
                  className="bg-slate-900/40 border border-slate-700/60 rounded-lg p-3"
                >
                  <p className="text-white text-sm font-medium">{name}</p>
                  <p className="text-cyan-400 text-xs">{role}</p>
                  <p className="text-slate-500 text-xs mt-1">{area}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-base font-semibold text-purple-300 mb-3">
              Comunidad y Tecnología
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {team.slice(4).map(({ role, name, area }) => (
                <div
                  key={name}
                  className="bg-slate-900/40 border border-slate-700/60 rounded-lg p-3"
                >
                  <p className="text-white text-sm font-medium">{name}</p>
                  <p className="text-purple-400 text-xs">{role}</p>
                  <p className="text-slate-500 text-xs mt-1">{area}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
