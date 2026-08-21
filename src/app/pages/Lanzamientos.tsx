import { GameCard } from "../components/GameCard";
import { upcomingGames } from "../data/gamesData";
import { Calendar, Clock } from "lucide-react";
import { useSEO } from "../../hooks/useSEO";

export function Lanzamientos() {
  useSEO(
    "Próximos lanzamientos de videojuegos",
    "Calendario con los próximos lanzamientos de videojuegos para PC y consolas. Fecha de salida, género y adelantos de los juegos más esperados."
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Calendar className="w-8 h-8 text-cyan-400" />
        <h1 className="text-4xl font-bold text-white">Próximos lanzamientos de videojuegos</h1>
      </div>
      <p className="text-slate-400 mb-8">
        Los juegos más esperados que llegarán próximamente
      </p>

      {/* Countdown Banner */}
      <div className="bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 rounded-xl p-8 mb-8">
        <div className="flex items-center gap-4 justify-center">
          <Clock className="w-8 h-8 text-cyan-400" />
          <div className="text-center">
            <p className="text-sm text-slate-400">Próximo gran lanzamiento en</p>
            <p className="text-3xl font-bold text-white">15 días</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {upcomingGames.map((game) => (
          <div key={game.id} className="relative">
            <div className="absolute top-2 left-2 z-10 bg-purple-600/90 backdrop-blur-sm px-3 py-1.5 rounded-lg">
              <span className="text-white text-xs font-semibold">Próximamente</span>
            </div>
            <GameCard {...game} />
          </div>
        ))}
      </div>

      {/* Release Calendar */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-white mb-6">Calendario de Lanzamientos</h2>
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
          <div className="space-y-4">
            {upcomingGames.map((game) => (
              <div key={game.id} className="flex items-center justify-between border-b border-slate-700/50 pb-4">
                <div className="flex items-center gap-4">
                  <div className="bg-cyan-500/20 p-3 rounded-lg">
                    <Calendar className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">{game.title}</p>
                    <p className="text-sm text-slate-400">{game.genre}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-cyan-400 font-semibold">{game.releaseDate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
