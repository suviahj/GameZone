import { Mail, Send, RotateCcw, CheckCircle2 } from "lucide-react";
import { useState, useRef } from "react";
import { useSEO } from "../../hooks/useSEO";

const countries = [
  "Argentina", "Bolivia", "Brasil", "Chile", "Colombia", "Costa Rica",
  "Cuba", "Ecuador", "El Salvador", "España", "Estados Unidos", "Guatemala",
  "Honduras", "México", "Nicaragua", "Panamá", "Paraguay", "Perú",
  "Puerto Rico", "República Dominicana", "Uruguay", "Venezuela", "Otro",
];

/* ── Clases reutilizables ─────────────────────────────────────────────── */
const baseInput =
  "w-full bg-slate-900/60 border rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-1 transition-colors text-sm";
const validInput   = `${baseInput} border-slate-700 focus:border-cyan-500/60 focus:ring-cyan-500/30`;
const invalidInput = `${baseInput} border-red-500/70 focus:border-red-500 focus:ring-red-500/20`;
const labelClass   = "block text-sm font-medium text-slate-300 mb-1.5";
const errorClass   = "mt-1.5 text-xs text-red-400 flex items-center gap-1";

/* ── Tipos ────────────────────────────────────────────────────────────── */
type Fields = { nombre: string; correo: string; edad: string; pais: string; comentarios: string };
type Errors = Partial<Record<keyof Fields, string>>;

/* ── Función de validación completa ──────────────────────────────────── */
function validate(v: Fields): Errors {
  const e: Errors = {};
  if (!v.nombre.trim())
    e.nombre = "El nombre es obligatorio.";
  else if (v.nombre.trim().length < 3)
    e.nombre = "El nombre debe tener al menos 3 caracteres.";
  else if (v.nombre.trim().length > 50)
    e.nombre = "El nombre no puede superar los 50 caracteres.";

  if (!v.correo.trim())
    e.correo = "El correo electrónico es obligatorio.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.correo))
    e.correo = "Ingresá un correo electrónico válido (ej: usuario@dominio.com).";

  if (v.edad !== "") {
    const n = Number(v.edad);
    if (!Number.isInteger(n) || n < 13)
      e.edad = "La edad mínima permitida es 13 años.";
    else if (n > 100)
      e.edad = "La edad máxima permitida es 100 años.";
  }

  if (!v.pais)
    e.pais = "Seleccioná un país de la lista.";

  if (!v.comentarios.trim())
    e.comentarios = "El comentario es obligatorio.";
  else if (v.comentarios.trim().length < 10)
    e.comentarios = "El comentario debe tener al menos 10 caracteres.";
  else if (v.comentarios.trim().length > 300)
    e.comentarios = "El comentario no puede superar los 300 caracteres.";

  return e;
}

/* ── Validación de un campo individual (para onBlur) ─────────────────── */
function validateOne(name: keyof Fields, value: string): string {
  const dummy: Fields = { nombre: "", correo: "", edad: "", pais: "", comentarios: "" };
  const errors = validate({ ...dummy, [name]: value });
  return errors[name] ?? "";
}

/* ── Componente de error ──────────────────────────────────────────────── */
function ErrorMsg({ msg }: { msg?: string }) {
  if (!msg) return null;
  return (
    <p className={errorClass} role="alert">
      <span aria-hidden="true">⚠</span> {msg}
    </p>
  );
}

/* ── Componente principal ─────────────────────────────────────────────── */
export function Contacto() {
  useSEO(
    "Contacto de GameZone",
    "Contactá al equipo de GameZone para consultas, sugerencias o colaboraciones relacionadas con noticias y reseñas de videojuegos."
  );

  const formRef  = useRef<HTMLFormElement>(null);
  const [errors, setErrors]    = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  /* Leer todos los campos del formulario como objeto */
  const readFields = (): Fields => {
    const f = formRef.current!;
    return {
      nombre:      (f.elements.namedItem("nombre")      as HTMLInputElement).value,
      correo:      (f.elements.namedItem("correo")      as HTMLInputElement).value,
      edad:        (f.elements.namedItem("edad")        as HTMLInputElement).value,
      pais:        (f.elements.namedItem("pais")        as HTMLSelectElement).value,
      comentarios: (f.elements.namedItem("comentarios") as HTMLTextAreaElement).value,
    };
  };

  /* Validar campo al perder el foco */
  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target as { name: keyof Fields; value: string };
    const msg = validateOne(name as keyof Fields, value);
    setErrors((prev) => ({ ...prev, [name]: msg }));
  };

  /* Enviar */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const values  = readFields();
    const newErrs = validate(values);
    setErrors(newErrs);
    if (Object.keys(newErrs).length === 0) {
      setSubmitted(true);
    }
  };

  /* Borrar — onReset limpia los errores y el estado de éxito */
  const handleReset = () => {
    setErrors({});
    setSubmitted(false);
  };

  /* Clase dinámica según si el campo tiene error */
  const cls = (field: keyof Fields) =>
    errors[field] ? invalidInput : validInput;

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">

      {/* ── Encabezado ── */}
      <div className="flex items-center gap-3 mb-4">
        <Mail className="w-8 h-8 text-cyan-400" />
        <h1 className="text-4xl font-bold text-white">Contacto de GameZone</h1>
      </div>
      <p className="text-slate-400 text-lg mb-10">
        ¿Tenés preguntas, sugerencias o querés colaborar con GameZone? Completá el
        formulario y nos ponemos en contacto a la brevedad.
      </p>

      {/* ── Mensaje de éxito ── */}
      {submitted && (
        <div className="flex items-start gap-3 bg-green-500/10 border border-green-500/40 rounded-xl px-5 py-4 mb-6" role="alert">
          <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-green-300 font-semibold text-sm">¡Mensaje enviado correctamente!</p>
            <p className="text-green-400/70 text-xs mt-0.5">
              Te responderemos en un plazo máximo de 48 horas hábiles.
            </p>
          </div>
        </div>
      )}

      {/* ── Tarjeta del formulario ── */}
      <section className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 md:p-8">
        <h2 className="text-xl font-semibold text-white mb-6">Envianos un mensaje</h2>

        {/*
          method="post"  — requerido por la consigna
          noValidate     — suprime los tooltips nativos del browser; la validación
                           la realiza React con mensajes en el estilo del sitio
          onReset        — sincroniza el estado de errores al limpiar el formulario
        */}
        <form
          ref={formRef}
          method="post"
          noValidate
          onSubmit={handleSubmit}
          onReset={handleReset}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">

            {/* ── Nombre ── */}
            <div>
              <label htmlFor="nombre" className={labelClass}>
                Nombre <span className="text-cyan-400">*</span>
              </label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                required
                minLength={3}
                maxLength={50}
                placeholder="Tu nombre completo"
                className={cls("nombre")}
                onBlur={handleBlur}
                aria-describedby="nombre-error"
                aria-invalid={!!errors.nombre}
              />
              <div id="nombre-error"><ErrorMsg msg={errors.nombre} /></div>
            </div>

            {/* ── Correo electrónico ── */}
            <div>
              <label htmlFor="correo" className={labelClass}>
                Correo electrónico <span className="text-cyan-400">*</span>
              </label>
              <input
                id="correo"
                name="correo"
                type="email"
                required
                placeholder="tucorreo@ejemplo.com"
                className={cls("correo")}
                onBlur={handleBlur}
                aria-describedby="correo-error"
                aria-invalid={!!errors.correo}
              />
              <div id="correo-error"><ErrorMsg msg={errors.correo} /></div>
            </div>

            {/* ── Edad ── */}
            <div>
              <label htmlFor="edad" className={labelClass}>
                Edad <span className="text-slate-500 text-xs font-normal">(13 – 100)</span>
              </label>
              <input
                id="edad"
                name="edad"
                type="number"
                min={13}
                max={100}
                placeholder="Ej: 25"
                className={cls("edad")}
                onBlur={handleBlur}
                aria-describedby="edad-error"
                aria-invalid={!!errors.edad}
              />
              <div id="edad-error"><ErrorMsg msg={errors.edad} /></div>
            </div>

            {/* ── País ── */}
            <div>
              <label htmlFor="pais" className={labelClass}>
                País <span className="text-cyan-400">*</span>
              </label>
              <select
                id="pais"
                name="pais"
                required
                defaultValue=""
                className={`${cls("pais")} cursor-pointer appearance-none`}
                style={{ backgroundImage: "none" }}
                onBlur={handleBlur}
                aria-describedby="pais-error"
                aria-invalid={!!errors.pais}
              >
                <option value="" disabled className="bg-slate-800 text-slate-400">
                  Seleccioná tu país
                </option>
                {countries.map((c) => (
                  <option key={c} value={c} className="bg-slate-800 text-white">
                    {c}
                  </option>
                ))}
              </select>
              <div id="pais-error"><ErrorMsg msg={errors.pais} /></div>
            </div>
          </div>

          {/* ── Comentarios ── */}
          <div className="mb-2">
            <label htmlFor="comentarios" className={labelClass}>
              Comentarios <span className="text-cyan-400">*</span>
            </label>
            <textarea
              id="comentarios"
              name="comentarios"
              required
              minLength={10}
              maxLength={300}
              rows={5}
              placeholder="Escribí tu mensaje aquí..."
              className={`${cls("comentarios")} resize-none`}
              onBlur={handleBlur}
              aria-describedby="comentarios-error"
              aria-invalid={!!errors.comentarios}
            />
            <div id="comentarios-error"><ErrorMsg msg={errors.comentarios} /></div>
          </div>

          {/* Contador de caracteres para comentarios */}
          <p className="text-xs text-slate-600 mb-7 text-right">Máximo 300 caracteres</p>

          {/* ── Botones ── */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold px-7 py-3 rounded-lg transition-colors text-sm"
            >
              <Send className="w-4 h-4" />
              Enviar mensaje
            </button>
            {/* type="reset" — limpia los campos del formulario de forma nativa */}
            <button
              type="reset"
              className="flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-600 border border-slate-600 text-slate-200 font-semibold px-7 py-3 rounded-lg transition-colors text-sm"
            >
              <RotateCcw className="w-4 h-4" />
              Borrar
            </button>
          </div>
        </form>
      </section>

      {/* ── Info de contacto adicional ── */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-5">
          <h3 className="text-base font-semibold text-cyan-300 mb-2">Tiempo de respuesta</h3>
          <p className="text-slate-400 text-sm">
            Respondemos todos los mensajes en un plazo máximo de 48 horas hábiles
            de lunes a viernes.
          </p>
        </div>
        <div className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-5">
          <h3 className="text-base font-semibold text-purple-300 mb-2">¿Querés colaborar?</h3>
          <p className="text-slate-400 text-sm">
            Si te interesa escribir reseñas o guías para GameZone, indicalo en tu
            mensaje y adjuntá una muestra de tu trabajo.
          </p>
        </div>
      </div>

    </div>
  );
}
