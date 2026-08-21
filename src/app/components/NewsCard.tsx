import { Calendar } from "lucide-react";

interface NewsCardProps {
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  category: string;
}

export function NewsCard({ title, excerpt, image, date, readTime, category }: NewsCardProps) {
  return (
    <article className="bg-slate-800 rounded-lg overflow-hidden border border-slate-700">
      <div className="aspect-[16/9]">
        <img src={image} alt={`Noticia de videojuegos: ${title}`} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <span className="text-cyan-400 text-xs">{category}</span>
        <h3 className="text-white mt-2 mb-2 line-clamp-2">{title}</h3>
        <p className="text-slate-400 text-sm mb-3 line-clamp-2">{excerpt}</p>
        <div className="flex items-center gap-1 text-xs text-slate-500">
          <Calendar className="w-3 h-3" />
          <span>{date}</span>
          <span className="mx-1">·</span>
          <span>{readTime}</span>
        </div>
      </div>
    </article>
  );
}
