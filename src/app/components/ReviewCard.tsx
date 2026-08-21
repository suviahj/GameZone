import { ThumbsUp, ThumbsDown } from "lucide-react";

interface ReviewCardProps {
  title: string;
  image: string;
  score: number;
  pros: string[];
  cons: string[];
  verdict: string;
}

export function ReviewCard({ title, image, score, pros, cons, verdict }: ReviewCardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 9) return "text-green-400";
    if (score >= 7) return "text-cyan-400";
    if (score >= 5) return "text-yellow-400";
    return "text-orange-400";
  };

  return (
    <article className="bg-slate-800/50 rounded-xl overflow-hidden border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300">
      <div className="flex flex-col md:flex-row">
        <div className="md:w-2/5 relative overflow-hidden">
          <img
            src={image}
            alt={`Reseña del videojuego ${title}`}
            className="w-full h-64 md:h-full object-cover"
          />
          <div className="absolute top-4 right-4 bg-slate-900/90 backdrop-blur-sm px-4 py-3 rounded-xl">
            <div className={`text-4xl font-bold ${getScoreColor(score)}`}>
              {score.toFixed(1)}
            </div>
          </div>
        </div>
        <div className="md:w-3/5 p-6">
          <h3 className="text-white text-2xl font-semibold mb-4">{title}</h3>
          <p className="text-slate-400 mb-4">{verdict}</p>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <ThumbsUp className="w-4 h-4 text-green-400" />
                <span className="text-green-400 font-semibold">Lo Mejor</span>
              </div>
              <ul className="space-y-1">
                {pros.map((pro, index) => (
                  <li key={index} className="text-slate-300 text-sm">• {pro}</li>
                ))}
              </ul>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <ThumbsDown className="w-4 h-4 text-red-400" />
                <span className="text-red-400 font-semibold">Lo Peor</span>
              </div>
              <ul className="space-y-1">
                {cons.map((con, index) => (
                  <li key={index} className="text-slate-300 text-sm">• {con}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
