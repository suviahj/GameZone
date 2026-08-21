import { Link } from "react-router";
import { Home, Search } from "lucide-react";
import { useSEO } from "../../hooks/useSEO";

export function NotFound() {
  useSEO("Página no encontrada");

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            404
          </h1>
          <h2 className="text-3xl font-bold text-white mt-4 mb-2">
            Página no encontrada
          </h2>
          <p className="text-slate-400">
            Lo sentimos, la página que buscas no existe o ha sido movida.
          </p>
        </div>

        <div className="flex gap-4 justify-center">
          <Link
            to="/"
            className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-purple-600 px-6 py-3 rounded-lg font-semibold text-white hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
          >
            <Home className="w-5 h-5" />
            Volver al Inicio
          </Link>
          <Link
            to="/categorias"
            className="flex items-center gap-2 bg-slate-800 border border-slate-700 px-6 py-3 rounded-lg font-semibold text-white hover:border-cyan-500/50 transition-all"
          >
            <Search className="w-5 h-5" />
            Explorar Categorías
          </Link>
        </div>
      </div>
    </div>
  );
}
