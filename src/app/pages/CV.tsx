import { User, GraduationCap, Briefcase, Star, Globe, BookOpen, Mail } from "lucide-react";
import { useSEO } from "../../hooks/useSEO";

export function CV() {
  useSEO(
    "Currículum Vitae",
    "CV de Alejandro Martínez, editor y redactor especializado en videojuegos con experiencia en medios digitales gaming."
  );

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">

      {/* ── Encabezado del CV ── */}
      <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-8 mb-8 text-center">
        <div className="w-20 h-20 rounded-full bg-cyan-500/20 border-2 border-cyan-400 flex items-center justify-center mx-auto mb-4">
          <User className="w-10 h-10 text-cyan-400" />
        </div>
        {/* h1 principal */}
        <h1 className="text-4xl font-bold text-white mb-1">Currículum Vitae</h1>
        <p className="text-cyan-400 text-lg">Alejandro Martínez</p>
        <p className="text-slate-400 text-sm mt-1">Redactor y Analista de Videojuegos</p>
      </div>

      <div className="space-y-8">

        {/* ── Datos personales ── */}
        <section className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <User className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-semibold text-white">Datos Personales</h2>
          </div>
          {/* <br> dentro del bloque de datos */}
          <p className="text-slate-300 text-sm leading-relaxed">
            <strong className="text-slate-200">Nombre completo:</strong> Alejandro Martínez García<br />
            <strong className="text-slate-200">Fecha de nacimiento:</strong> 12 de marzo de 1998<br />
            <strong className="text-slate-200">Nacionalidad:</strong> Argentina<br />
            <strong className="text-slate-200">Localidad:</strong> Buenos Aires, Argentina<br />
            <strong className="text-slate-200">Teléfono:</strong> +54 11 4567-8901<br />
            <strong className="text-slate-200">Correo electrónico:</strong> alejandro.martinez@gamezone.com
          </p>
        </section>

        {/* ── Perfil profesional ── */}
        <section className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Perfil Profesional</h2>
          <p className="text-slate-300 text-sm mb-3">
            Redactor y crítico de videojuegos con más de 5 años de experiencia en medios
            digitales especializados. Apasionado por los géneros RPG, estrategia y esports.
            Capacidad demostrada para generar contenido editorial de alta calidad, analizar
            mecánicas de juego con profundidad técnica y comunicar conceptos complejos de
            forma accesible para audiencias generales.
          </p>
          <p className="text-slate-300 text-sm">
            Experiencia en cobertura de eventos internacionales como la Gamescom, la PAX
            West y la Buenos Aires Gaming Week. Colaborador regular en podcasts de gaming
            y streams de análisis en vivo.
          </p>
        </section>

        {/* ── Educación ── */}
        <section className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-semibold text-white">Educación</h2>
          </div>

          <div className="space-y-4">
            <div className="border-l-2 border-cyan-500/40 pl-4">
              <h3 className="text-base font-semibold text-cyan-300">
                Licenciatura en Comunicación Social
              </h3>
              <p className="text-slate-400 text-sm">Universidad de Buenos Aires (UBA)</p>
              <p className="text-slate-500 text-xs">2016 – 2021 · Graduado con promedio 8,4</p>
              <p className="text-slate-400 text-sm mt-1">
                Orientación en periodismo digital. Tesis: <em>"El videojuego como narrativa
                contemporánea: análisis crítico del rol de los medios especializados"</em>.
              </p>
            </div>

            <div className="border-l-2 border-purple-500/40 pl-4">
              <h3 className="text-base font-semibold text-purple-300">
                Bachillerato en Humanidades y Ciencias Sociales
              </h3>
              <p className="text-slate-400 text-sm">Colegio Nacional de Buenos Aires</p>
              <p className="text-slate-500 text-xs">2011 – 2015</p>
            </div>
          </div>
        </section>

        {/* ── Experiencia laboral ── */}
        <section className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Briefcase className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-semibold text-white">Experiencia Laboral</h2>
          </div>

          <div className="space-y-5">
            <div className="border-l-2 border-cyan-500/40 pl-4">
              <h3 className="text-base font-semibold text-cyan-300">
                Editor de Contenidos — GameZone
              </h3>
              <p className="text-slate-500 text-xs mb-1">Enero 2023 – Presente · Buenos Aires</p>
              <p className="text-slate-400 text-sm">
                Responsable de la sección de reseñas y noticias del portal. Supervisión
                del calendario editorial, coordinación con desarrolladoras para acceso
                anticipado a títulos y gestión del equipo de redacción (4 personas).
              </p>
            </div>

            <div className="border-l-2 border-purple-500/40 pl-4">
              <h3 className="text-base font-semibold text-purple-300">
                Redactor Junior — PixelMag Argentina
              </h3>
              <p className="text-slate-500 text-xs mb-1">Marzo 2021 – Diciembre 2022 · Remoto</p>
              <p className="text-slate-400 text-sm">
                Producción de 3 a 5 artículos semanales sobre lanzamientos, noticias de
                la industria y guías de juego. Cobertura de eventos en línea post-pandemia.
              </p>
            </div>

            <div className="border-l-2 border-slate-600 pl-4">
              <h3 className="text-base font-semibold text-slate-300">
                Community Manager — Indie Game Studio BA
              </h3>
              <p className="text-slate-500 text-xs mb-1">Julio 2019 – Febrero 2021 · Buenos Aires</p>
              <p className="text-slate-400 text-sm">
                Gestión de redes sociales, moderación de comunidad en Discord (2.000+
                miembros) y soporte al jugador. Apoyo en campañas de lanzamiento.
              </p>
            </div>
          </div>
        </section>

        {/* ── Habilidades ── */}
        <section className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Star className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-semibold text-white">Habilidades</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-semibold text-cyan-300 mb-2">Editoriales</h3>
              <ul className="text-slate-400 text-sm space-y-1">
                <li>• Redacción periodística y crítica</li>
                <li>• SEO para medios digitales</li>
                <li>• Edición y corrección de estilo</li>
                <li>• Gestión de calendarios editoriales</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-purple-300 mb-2">Técnicas</h3>
              <ul className="text-slate-400 text-sm space-y-1">
                <li>• WordPress, Ghost CMS</li>
                <li>• Adobe Premiere (edición de video básica)</li>
                <li>• OBS Studio (streaming)</li>
                <li>• Google Analytics y Search Console</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ── Idiomas ── */}
        <section className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Globe className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-semibold text-white">Idiomas</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { lang: "Español", level: "Nativo", color: "cyan" },
              { lang: "Inglés", level: "Avanzado (C1)", color: "purple" },
              { lang: "Portugués", level: "Intermedio (B1)", color: "slate" },
            ].map(({ lang, level, color }) => (
              <div
                key={lang}
                className={`bg-slate-900/50 border border-${color}-500/30 rounded-lg p-3 text-center`}
              >
                <h3 className={`text-base font-semibold text-${color === "slate" ? "slate-300" : `${color}-300`} mb-1`}>
                  {lang}
                </h3>
                <p className="text-slate-500 text-xs">{level}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Cursos y certificaciones ── */}
        <section className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-semibold text-white">Cursos y Certificaciones</h2>
          </div>
          <div className="space-y-3">
            {[
              { name: "Google Analytics 4 — Certificación oficial", year: "2024" },
              { name: "Game Criticism & Analysis — Coursera (Michigan State University)", year: "2023" },
              { name: "Periodismo Digital — Escuela de Periodismo TEA", year: "2021" },
              { name: "Introducción al Game Design — Udemy", year: "2020" },
            ].map(({ name, year }) => (
              <div key={name} className="flex items-center justify-between border-b border-slate-700/50 pb-2">
                <div>
                  <h3 className="text-sm font-medium text-slate-200">{name}</h3>
                </div>
                <span className="text-cyan-400 text-xs flex-shrink-0 ml-4">{year}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── Contacto ── */}
        <section className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Mail className="w-5 h-5 text-cyan-400" />
            <h2 className="text-xl font-semibold text-white">Contacto</h2>
          </div>
          <p className="text-slate-300 text-sm mb-3">
            Para consultas profesionales, colaboraciones o propuestas editoriales podés
            contactarme por cualquiera de los siguientes medios:
          </p>
          <p className="text-slate-300 text-sm leading-relaxed">
            <strong className="text-slate-200">Email:</strong> alejandro.martinez@gamezone.com<br />
            <strong className="text-slate-200">LinkedIn:</strong> linkedin.com/in/alejandromartinez<br />
            <strong className="text-slate-200">Twitter/X:</strong> @AlejandroGaming<br />
            <strong className="text-slate-200">Disponibilidad:</strong> Lunes a viernes, 9:00 – 18:00 (UTC-3)
          </p>
        </section>

      </div>
    </div>
  );
}
