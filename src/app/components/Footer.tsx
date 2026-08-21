import { Link } from "react-router";

export function Footer() {
  return (
    <footer className="bg-slate-900 mt-0">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {/* Columna 1 — Identidad */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-white font-semibold mb-3">GameZone</h3>
            <p className="text-slate-400 text-sm mb-4">
              Tu portal de noticias, reseñas y guías de videojuegos.
            </p>
            <p className="text-slate-500 text-xs">
              Contacto:{" "}
              <a
                href="mailto:contacto@gamezone.com"
                className="text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                contacto@gamezone.com
              </a>
            </p>
          </div>

          {/* Columna 2 — Secciones principales */}
          <div>
            <h3 className="text-white font-semibold mb-3">Secciones</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/noticias" className="hover:text-white transition-colors">Noticias</Link></li>
              <li><Link to="/resenas" className="hover:text-white transition-colors">Reseñas</Link></li>
              <li><Link to="/top-games" className="hover:text-white transition-colors">Top Games</Link></li>
              <li><Link to="/guias" className="hover:text-white transition-colors">Guías</Link></li>
              <li><Link to="/lanzamientos" className="hover:text-white transition-colors">Lanzamientos</Link></li>
              <li><Link to="/categorias" className="hover:text-white transition-colors">Categorías</Link></li>
            </ul>
          </div>

          {/* Columna 3 — Más contenido */}
          <div>
            <h3 className="text-white font-semibold mb-3">Más contenido</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/curso" className="hover:text-white transition-colors">Curso</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="/cv" className="hover:text-white transition-colors">CV</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">Preguntas Frecuentes</Link></li>
              <li><Link to="/quienes-somos" className="hover:text-white transition-colors">Quiénes Somos</Link></li>
              <li><Link to="/contacto" className="hover:text-white transition-colors">Contacto</Link></li>
            </ul>
          </div>

          {/* Columna 4 — Sitios externos */}
          <div>
            <h3 className="text-white font-semibold mb-3">Sitios de Referencia</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="https://www.ign.com" target="_blank" rel="noopener noreferrer"
                   className="hover:text-white transition-colors">IGN</a>
              </li>
              <li>
                <a href="https://www.gamespot.com" target="_blank" rel="noopener noreferrer"
                   className="hover:text-white transition-colors">GameSpot</a>
              </li>
              <li>
                <a href="https://www.metacritic.com" target="_blank" rel="noopener noreferrer"
                   className="hover:text-white transition-colors">Metacritic</a>
              </li>
              <li>
                <a href="https://store.steampowered.com" target="_blank" rel="noopener noreferrer"
                   className="hover:text-white transition-colors">Steam</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-slate-800 mt-8 pt-6 text-center">
          <p className="text-slate-500 text-sm">
            © 2026 GameZone. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
