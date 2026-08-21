import { categories } from "../data/gamesData";
import { Grid3x3, ChevronRight } from "lucide-react";
import { useSEO } from "../../hooks/useSEO";

export function Categorias() {
  useSEO(
    "Categorías de videojuegos",
    "Explorá videojuegos por género: RPG, acción, deportes, terror, carreras, estrategia y más. Encontrá los mejores videojuegos de cada categoría."
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Grid3x3 className="w-8 h-8 text-cyan-400" />
        <h1 className="text-4xl font-bold text-white">Categorías de videojuegos</h1>
      </div>
      <p className="text-slate-400 mb-8">
        Explora juegos por género y encuentra tu próxima aventura
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((category) => (
          <div
            key={category.name}
            className="group relative bg-slate-800/50 rounded-xl overflow-hidden border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 cursor-pointer"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-10 group-hover:opacity-20 transition-opacity`}></div>
            <div className="relative p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {category.name}
                </h3>
                <ChevronRight className="w-6 h-6 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
              </div>
              <p className="text-slate-400">
                <span className="text-3xl font-bold text-white">{category.count}</span> juegos
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Featured by Category */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-white mb-6">Destacados por Categoría</h2>
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-cyan-400 mb-4">🔥 Tendencias en RPG</h3>
              <ul className="space-y-2">
                <li className="text-slate-300 hover:text-white transition-colors cursor-pointer">
                  1. Fantasy Realm - 9.5★
                </li>
                <li className="text-slate-300 hover:text-white transition-colors cursor-pointer">
                  2. Cyberpunk Chronicles - 9.2★
                </li>
                <li className="text-slate-300 hover:text-white transition-colors cursor-pointer">
                  3. Dragon's Quest - 8.9★
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-purple-400 mb-4">⚡ Top Acción</h3>
              <ul className="space-y-2">
                <li className="text-slate-300 hover:text-white transition-colors cursor-pointer">
                  1. Battle Royale Elite - 9.0★
                </li>
                <li className="text-slate-300 hover:text-white transition-colors cursor-pointer">
                  2. Neon Warriors - 8.8★
                </li>
                <li className="text-slate-300 hover:text-white transition-colors cursor-pointer">
                  3. Combat Arena - 8.7★
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
