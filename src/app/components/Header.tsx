import { Link, useLocation } from "react-router";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";

const primaryNav = [
  { path: "/", label: "Inicio" },
  { path: "/noticias", label: "Noticias" },
  { path: "/resenas", label: "Reseñas" },
  { path: "/top-games", label: "Top Games" },
  { path: "/lanzamientos", label: "Lanzamientos" },
  { path: "/guias", label: "Guías" },
  { path: "/categorias", label: "Categorías" },
];

const secondaryNav = [
  { path: "/curso", label: "Curso" },
  { path: "/blog", label: "Blog" },
  { path: "/cv", label: "CV" },
  { path: "/faq", label: "Preguntas Frecuentes" },
  { path: "/quienes-somos", label: "Quiénes Somos" },
  { path: "/contacto", label: "Contacto" },
];

export function Header() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const isSecondaryActive = secondaryNav.some((item) => isActive(item.path));

  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
      <div className="container mx-auto px-4">

        {/* ── Fila principal ── */}
        <div className="flex items-center justify-between py-3">
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <img
              src="/imagenes/gamezone-logo.svg"
              alt="GameZone Logo"
              width="120"
              height="40"
            />
          </Link>

          {/* Nav desktop — ítems principales */}
          <nav className="hidden md:flex items-center gap-5 flex-wrap">
            {primaryNav.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm ${
                  isActive(item.path)
                    ? "text-cyan-400"
                    : "text-slate-300 hover:text-white"
                } transition-colors`}
              >
                {item.label}
              </Link>
            ))}

            {/* Menú desplegable "Más" para ítems secundarios */}
            <div className="relative">
              <button
                onClick={() => setIsMoreOpen(!isMoreOpen)}
                className={`flex items-center gap-1 text-sm transition-colors ${
                  isSecondaryActive ? "text-cyan-400" : "text-slate-300 hover:text-white"
                }`}
              >
                Más <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isMoreOpen ? "rotate-180" : ""}`} />
              </button>

              {isMoreOpen && (
                <div
                  className="absolute right-0 top-full mt-2 w-48 bg-slate-800 border border-slate-700 rounded-lg shadow-xl z-50 py-1"
                  onMouseLeave={() => setIsMoreOpen(false)}
                >
                  {secondaryNav.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsMoreOpen(false)}
                      className={`block px-4 py-2 text-sm ${
                        isActive(item.path)
                          ? "text-cyan-400 bg-slate-700/50"
                          : "text-slate-300 hover:text-white hover:bg-slate-700/30"
                      } transition-colors`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Botón hamburguesa móvil */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-slate-300"
            aria-label="Abrir menú"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* ── Menú móvil ── */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-slate-800 pt-3">
            <p className="text-xs text-slate-600 uppercase tracking-wider mb-2 px-1">Secciones principales</p>
            <div className="space-y-1 mb-4">
              {primaryNav.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block py-2 px-2 rounded ${
                    isActive(item.path)
                      ? "text-cyan-400 bg-slate-800"
                      : "text-slate-300 hover:text-white"
                  } transition-colors`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <p className="text-xs text-slate-600 uppercase tracking-wider mb-2 px-1">Más contenido</p>
            <div className="space-y-1">
              {secondaryNav.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block py-2 px-2 rounded ${
                    isActive(item.path)
                      ? "text-cyan-400 bg-slate-800"
                      : "text-slate-300 hover:text-white"
                  } transition-colors`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
