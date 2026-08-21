import { guidesData } from "../data/gamesData";
import { BookOpen, Search } from "lucide-react";
import { useSEO } from "../../hooks/useSEO";

export function Guias() {
  useSEO(
    "Guías de videojuegos",
    "Guías de videojuegos, trucos, builds y estrategias para mejorar en tus juegos favoritos para PC y consolas."
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <BookOpen className="w-8 h-8 text-cyan-400" />
        <h1 className="text-4xl font-bold text-white">Guías de videojuegos</h1>
      </div>
      <p className="text-slate-400 mb-8">
        Consejos, trucos y estrategias para mejorar en tus juegos favoritos
      </p>

      {/* Search Bar */}
      <div className="relative mb-8">
        <input
          type="text"
          placeholder="Buscar guías..."
          className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-12 py-4 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
        />
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-500" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {guidesData.map((guide) => (
          <article
            key={guide.id}
            className="group bg-slate-800/50 rounded-xl overflow-hidden border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20"
          >
            <div className="flex flex-col sm:flex-row">
              <div className="sm:w-2/5 relative overflow-hidden">
                <img
                  src={guide.image}
                  alt={`Guía de videojuego: ${guide.title}`}
                  className="w-full h-48 sm:h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="sm:w-3/5 p-6">
                <div className="inline-block bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 px-3 py-1 rounded-full mb-3">
                  <span className="text-cyan-400 text-xs font-semibold">{guide.category}</span>
                </div>
                <h3 className="text-white text-xl font-semibold mb-3 group-hover:text-cyan-400 transition-colors">
                  {guide.title}
                </h3>
                <p className="text-slate-400 text-sm mb-4">{guide.description}</p>
                <button className="text-cyan-400 hover:text-cyan-300 text-sm font-semibold transition-colors">
                  Leer guía →
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Popular Topics */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-white mb-6">Temas Populares</h2>
        <div className="flex flex-wrap gap-3">
          {["Builds", "Secretos", "Trofeos", "Speedrun", "Estrategias PvP", "Farming", "Boss Guides"].map((topic) => (
            <button
              key={topic}
              className="bg-slate-800/50 border border-slate-700/50 hover:border-cyan-500/50 px-4 py-2 rounded-lg text-slate-300 hover:text-cyan-400 transition-all"
            >
              {topic}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
