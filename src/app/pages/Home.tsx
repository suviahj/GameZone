import { Link } from "react-router";
import { GameCard } from "../components/GameCard";
import { NewsCard } from "../components/NewsCard";
import { featuredGames, newsData } from "../data/gamesData";
import { useSEO } from "../../hooks/useSEO";

export function Home() {
  useSEO(
    "Noticias y reseñas de videojuegos",
    "GameZone: noticias de videojuegos, reseñas, lanzamientos, guías y recomendaciones de los mejores videojuegos para PC."
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl text-white mb-4">
          GameZone: noticias y videojuegos
        </h1>
        <p className="text-slate-400 text-lg mb-8">
          Tu portal de noticias, reseñas y guías de videojuegos
        </p>
      </section>

      {/* External link banner */}
      <section className="mb-10">
        <div className="bg-slate-800/60 border border-slate-700 rounded-lg p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-300 text-sm">
            ¿Buscás más información sobre los últimos lanzamientos?
          </p>
          <div className="flex gap-4 text-sm">
            <a
              href="https://www.ign.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              IGN →
            </a>
            <a
              href="https://store.steampowered.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              Steam →
            </a>
            <a
              href="https://www.metacritic.com/game/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              Metacritic →
            </a>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl text-white">Juegos Destacados</h2>
          <Link to="/top-games" className="text-cyan-400 hover:text-cyan-300">
            Ver todos →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredGames.map((game) => (
            <GameCard key={game.id} {...game} />
          ))}
        </div>
      </section>

      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl text-white">Últimas Noticias</h2>
          <Link to="/noticias" className="text-cyan-400 hover:text-cyan-300">
            Ver todas →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsData.slice(0, 3).map((news) => (
            <NewsCard key={news.id} {...news} />
          ))}
        </div>
      </section>
    </div>
  );
}
