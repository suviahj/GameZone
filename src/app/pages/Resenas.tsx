import { ReviewCard } from "../components/ReviewCard";
import { reviewsData } from "../data/gamesData";
import { FileText } from "lucide-react";
import { useSEO } from "../../hooks/useSEO";

export function Resenas() {
  useSEO(
    "Reseñas de videojuegos",
    "Reseñas de videojuegos con análisis detallados, puntuaciones y veredictos honestos sobre los mejores videojuegos para PC y consolas."
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <FileText className="w-8 h-8 text-cyan-400" />
        <h1 className="text-4xl font-bold text-white">Reseñas de videojuegos</h1>
      </div>
      <p className="text-slate-400 mb-8">
        Análisis detallados de los mejores juegos del momento
      </p>

      <div className="space-y-6">
        {reviewsData.map((review) => (
          <ReviewCard key={review.id} {...review} />
        ))}
      </div>
    </div>
  );
}
