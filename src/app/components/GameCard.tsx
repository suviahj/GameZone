import { Star } from "lucide-react";

interface GameCardProps {
  title: string;
  image: string;
  rating: number;
  genre: string;
  releaseDate?: string;
}

export function GameCard({ title, image, rating, genre, releaseDate }: GameCardProps) {
  return (
    <div className="bg-slate-800 rounded-lg overflow-hidden border border-slate-700">
      <div className="aspect-[16/9]">
        <img src={image} alt={`Portada del videojuego ${title} – género ${genre}`} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
          <span className="text-white text-sm">{rating}</span>
        </div>
        <h3 className="text-white mb-2">{title}</h3>
        <div className="flex items-center justify-between text-sm text-slate-400">
          <span>{genre}</span>
          {releaseDate && <span>{releaseDate}</span>}
        </div>
      </div>
    </div>
  );
}
