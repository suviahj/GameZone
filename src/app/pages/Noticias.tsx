import { NewsCard } from "../components/NewsCard";
import { newsData } from "../data/gamesData";
import { Newspaper } from "lucide-react";
import { useSEO } from "../../hooks/useSEO";

export function Noticias() {
  useSEO(
    "Noticias de videojuegos",
    "Las últimas noticias de videojuegos: anuncios, actualizaciones, torneos de esports y novedades de la industria."
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Newspaper className="w-8 h-8 text-cyan-400" />
        <h1 className="text-4xl font-bold text-white">Noticias de videojuegos</h1>
      </div>
      <p className="text-slate-400 mb-8">
        Mantente actualizado con las últimas noticias del mundo de los videojuegos
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {newsData.map((news) => (
          <NewsCard key={news.id} {...news} />
        ))}
      </div>
    </div>
  );
}
