import { GameCard } from "../components/GameCard";
import { topGames } from "../data/gamesData";
import { Trophy, Medal, Award } from "lucide-react";
import { useSEO } from "../../hooks/useSEO";

export function TopGames() {
  useSEO(
    "Mejores videojuegos",
    "Ranking con los mejores videojuegos para PC y consolas, valorados por crítica y usuarios. Descubrí los títulos más recomendados."
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Trophy className="w-8 h-8 text-yellow-400" />
        <h1 className="text-4xl font-bold text-white">Mejores videojuegos</h1>
      </div>
      <p className="text-slate-400 mb-8">
        Los videojuegos mejor valorados por crítica y usuarios
      </p>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {topGames.slice(0, 3).map((game, index) => (
          <div key={game.id} className="relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
              <div className={`p-3 rounded-full ${
                index === 0 ? 'bg-yellow-500' :
                index === 1 ? 'bg-slate-400' :
                'bg-amber-600'
              }`}>
                {index === 0 && <Trophy className="w-6 h-6 text-white" />}
                {index === 1 && <Medal className="w-6 h-6 text-white" />}
                {index === 2 && <Award className="w-6 h-6 text-white" />}
              </div>
            </div>
            <div className="pt-8">
              <GameCard {...game} />
            </div>
          </div>
        ))}
      </div>

      {/* Rest of the rankings */}
      <h2 className="text-2xl font-bold text-white mb-6">Ranking Completo</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {topGames.slice(3).map((game, index) => (
          <div key={game.id} className="relative">
            <div className="absolute top-2 left-2 z-10 bg-slate-900/90 backdrop-blur-sm px-3 py-1 rounded-lg">
              <span className="text-cyan-400 font-bold">#{index + 4}</span>
            </div>
            <GameCard {...game} />
          </div>
        ))}
      </div>
    </div>
  );
}
