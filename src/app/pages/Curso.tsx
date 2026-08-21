import { BookOpen, Target, CheckCircle, Code2 } from "lucide-react";
import { useSEO } from "../../hooks/useSEO";

export function Curso() {
  useSEO(
    "Curso de desarrollo de videojuegos",
    "Guía de estudio en línea: aprendé los fundamentos del desarrollo de videojuegos, géneros, game design y la industria del gaming."
  );

  return (
    <div className="container mx-auto px-4 py-8">

      {/* ── h1 principal ── */}
      <div className="flex items-center gap-3 mb-4">
        <BookOpen className="w-8 h-8 text-cyan-400" />
        <h1 className="text-4xl font-bold text-white">
          Curso: Introducción al Desarrollo de Videojuegos
        </h1>
      </div>

      <p className="text-slate-400 text-lg mb-2">
        Guía de estudio en línea elaborada por el equipo de GameZone.
      </p>
      <p className="text-slate-500 text-sm mb-10">
        Nivel: Principiante — Duración estimada: 40 horas — Modalidad: Autoestudio
      </p>

      {/* ── Descripción ── */}
      <section className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Descripción del curso</h2>
        <p className="text-slate-300 mb-3">
          Este curso está diseñado para cualquier persona apasionada por los videojuegos que
          quiera comprender cómo se crean, desde la idea inicial hasta el producto final
          lanzado al mercado. Recorreremos los fundamentos del game design, los géneros más
          importantes, las herramientas de la industria y las mecánicas que hacen que un
          juego sea memorable.
        </p>
        <p className="text-slate-300">
          No se requieren conocimientos previos de programación. Sí es útil tener curiosidad,
          ganas de aprender y, sobre todo, amor por los videojuegos.
        </p>
      </section>

      {/* ── Objetivos ── */}
      <section className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Target className="w-6 h-6 text-purple-400" />
          <h2 className="text-2xl font-semibold text-purple-400">Objetivos del curso</h2>
        </div>
        <ul className="space-y-2 text-slate-300 list-none">
          {[
            "Comprender el ciclo de vida completo del desarrollo de un videojuego.",
            "Identificar los diferentes géneros y sus mecánicas características.",
            "Conocer las herramientas más utilizadas en la industria (Unity, Unreal, Godot).",
            "Entender los conceptos de game design: reglas, bucles de juego y economía.",
            "Analizar críticamente un videojuego desde la perspectiva del desarrollador.",
            "Descubrir cómo funciona el mercado global de videojuegos.",
          ].map((obj, i) => (
            <li key={i} className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-cyan-400 mt-1 flex-shrink-0" />
              <span>{obj}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Módulo 1 ── */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-white border-b border-slate-700 pb-2 mb-6">
          Módulo 1: Fundamentos del Gaming
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-slate-800/40 border border-slate-700 rounded-lg p-5">
            <h3 className="text-lg font-semibold text-cyan-300 mb-3">¿Qué es un videojuego?</h3>
            <p className="text-slate-400 mb-2">
              Un videojuego es un programa interactivo diseñado para entretener, desafiar o
              transmitir una experiencia al jugador mediante una interfaz visual y de control.
            </p>
            <p className="text-slate-400">
              A diferencia del cine o la literatura, el videojuego le otorga agencia al
              espectador: el jugador toma decisiones que impactan en el desarrollo de la
              experiencia.
            </p>
          </div>

          <div className="bg-slate-800/40 border border-slate-700 rounded-lg p-5">
            <h3 className="text-lg font-semibold text-cyan-300 mb-3">Historia del gaming</h3>
            <p className="text-slate-400 mb-2">
              Desde <em>Pong</em> (1972) hasta los mundos abiertos de última generación, la
              industria recorrió más de 50 años de evolución tecnológica y creativa.
            </p>
            <p className="text-slate-400">
              Hitos clave: las consolas de Atari y Nintendo en los 80, el salto al 3D con
              PlayStation en los 90, los mundos en línea de los 2000 y la era del gaming
              móvil y los esports actuales.
            </p>
          </div>
        </div>
      </section>

      {/* ── Módulo 2 ── */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-white border-b border-slate-700 pb-2 mb-6">
          Módulo 2: Game Design
        </h2>

        <div className="space-y-5">
          <div className="bg-slate-800/40 border border-slate-700 rounded-lg p-5">
            <h3 className="text-lg font-semibold text-cyan-300 mb-3">Mecánicas de juego</h3>
            <p className="text-slate-400 mb-2">
              Las mecánicas son las reglas y sistemas que definen cómo interactúa el jugador
              con el mundo del juego. Incluyen movimiento, combate, economía, crafteo, diálogo,
              puntaje, entre otras.
            </p>
            <p className="text-slate-400">
              Un buen diseño de mecánicas logra que el juego sea <strong className="text-white">fácil de aprender
              y difícil de dominar</strong>, generando satisfacción progresiva.
            </p>

            {/* ── <pre> con código real ── */}
            <div className="mt-4">
              <h4 className="text-sm font-semibold text-slate-400 mb-2 flex items-center gap-2">
                <Code2 className="w-4 h-4" /> Ejemplo: bucle de juego básico en pseudocódigo
              </h4>
              <pre className="bg-slate-950 border border-slate-700 rounded-lg p-4 text-sm text-cyan-300 overflow-x-auto font-mono">
{`// Game Loop — estructura fundamental de todo videojuego
while (juegoActivo) {
  procesarEntradaJugador();   // leer teclado / gamepad
  actualizarEstadoDelJuego(); // física, IA, colisiones
  renderizarPantalla();       // dibujar el frame actual
  esperarSiguienteFrame();    // controlar los FPS
}`}
              </pre>
              <p className="text-slate-500 text-xs mt-2">
                Este bucle se ejecuta decenas de veces por segundo en cada videojuego moderno.
              </p>
            </div>
          </div>

          <div className="bg-slate-800/40 border border-slate-700 rounded-lg p-5">
            <h3 className="text-lg font-semibold text-cyan-300 mb-3">Diseño de niveles</h3>
            <p className="text-slate-400 mb-2">
              El level design define la disposición del espacio de juego: cómo guía al jugador,
              dónde coloca los obstáculos, los recursos y los puntos de interés.
            </p>
            <p className="text-slate-400">
              Un buen nivel enseña sus propias reglas sin necesidad de texto: el entorno
              comunica qué se puede hacer y qué está prohibido.
            </p>
          </div>
        </div>
      </section>

      {/* ── Módulo 3 ── */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-white border-b border-slate-700 pb-2 mb-6">
          Módulo 3: Géneros de videojuegos
        </h2>

        <div className="grid md:grid-cols-3 gap-5">
          {[
            {
              h3: "RPG (Rol)",
              desc: "El jugador asume un personaje con estadísticas propias, toma decisiones narrativas y sube de nivel. Ejemplos: Final Fantasy, The Witcher, Cyberpunk 2077.",
            },
            {
              h3: "Acción / Aventura",
              desc: "Combina combate en tiempo real con exploración. Requiere reflejos y estrategia. Ejemplos: God of War, Zelda: Breath of the Wild, Devil May Cry.",
            },
            {
              h3: "Estrategia",
              desc: "El jugador gestiona recursos, unidades y territorios para superar al oponente. Ejemplos: Age of Empires, StarCraft, Civilization.",
            },
            {
              h3: "Carreras",
              desc: "Simulación o arcade de vehículos. Va desde el realismo de Gran Turismo hasta la fantasía de Mario Kart.",
            },
            {
              h3: "Terror / Survival",
              desc: "Genera tensión y miedo mediante recursos escasos, enemigos impredecibles y narrativas opresivas. Ejemplos: Resident Evil, Outlast.",
            },
            {
              h3: "Battle Royale",
              desc: "Decenas de jugadores compiten hasta que solo queda uno. Ejemplos: Fortnite, PUBG, Apex Legends.",
            },
          ].map(({ h3, desc }) => (
            <div key={h3} className="bg-slate-800/40 border border-slate-700 rounded-lg p-4">
              <h3 className="text-base font-semibold text-purple-300 mb-2">{h3}</h3>
              <p className="text-slate-400 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Módulo 4 ── */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-white border-b border-slate-700 pb-2 mb-6">
          Módulo 4: La industria del videojuego
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-slate-800/40 border border-slate-700 rounded-lg p-5">
            <h3 className="text-lg font-semibold text-cyan-300 mb-3">Principales estudios</h3>
            <p className="text-slate-400 mb-2">
              La industria cuenta con grandes publishers (EA, Ubisoft, Activision, Sony, Xbox
              Game Studios) y estudios independientes que a veces generan los juegos más
              innovadores del mercado.
            </p>
            <p className="text-slate-400">
              El fenómeno indie demostró que un equipo pequeño puede competir con millones de
              jugadores: <em>Stardew Valley</em> fue desarrollado por una sola persona.
            </p>
          </div>

          <div className="bg-slate-800/40 border border-slate-700 rounded-lg p-5">
            <h3 className="text-lg font-semibold text-cyan-300 mb-3">Modelos de negocio</h3>
            <p className="text-slate-400 mb-2">
              Los modelos actuales incluyen: compra única, free-to-play con microtransacciones,
              suscripción (Game Pass, PS Plus) y early access.
            </p>
            <p className="text-slate-400">
              Cada modelo tiene ventajas y controversias. Como consumidor, entender cómo se
              financia un juego ayuda a tomar mejores decisiones de compra.
            </p>
          </div>
        </div>
      </section>

      {/* ── Recomendaciones ── */}
      <section className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 rounded-xl p-6 mb-8">
        <h2 className="text-2xl font-semibold text-white mb-4">Recomendaciones para estudiar</h2>
        <p className="text-slate-300 mb-3">
          Para aprovechar al máximo este curso te sugerimos las siguientes prácticas:
        </p>
        <ul className="space-y-2 text-slate-300 text-sm">
          <li>• Jugá los juegos mencionados como ejemplos mientras estudiás cada módulo.</li>
          <li>• Llevá un diario de diseño: anotá qué mecánicas encontrás interesantes y por qué.</li>
          <li>• Completá los ejercicios prácticos de cada módulo antes de pasar al siguiente.</li>
          <li>• Participá en foros de game design como Reddit (r/gamedesign) para discutir conceptos.</li>
          <li>• Revisá postmortems (análisis retrospectivos) de juegos publicados en la GDC Vault.</li>
        </ul>
      </section>

      {/* ── Conclusión ── */}
      <section className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
        <h2 className="text-2xl font-semibold text-white mb-4">Conclusión</h2>
        <p className="text-slate-300 mb-3">
          Desarrollar videojuegos es una disciplina que combina arte, tecnología, narrativa y
          psicología. No existe una única fórmula para hacer un gran juego, pero sí existen
          principios fundamentales que todos los grandes títulos comparten: claridad en sus
          reglas, progresión satisfactoria y una propuesta de experiencia coherente.
        </p>
        <p className="text-slate-300">
          Al finalizar este curso tendrás la base conceptual para analizar cualquier videojuego
          con ojo crítico, comunicarte con desarrolladores y, si así lo decidís, dar tus
          primeros pasos en la creación de tu propio juego.
        </p>
      </section>

    </div>
  );
}
