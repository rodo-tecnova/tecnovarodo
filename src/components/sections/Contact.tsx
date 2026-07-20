import { useState, type FormEvent } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

// 1. Crea una cuenta gratuita en https://formspree.io
// 2. Crea un formulario nuevo, te dará un endpoint tipo https://formspree.io/f/xxxxxxx
// 3. Pega ese endpoint aquí abajo:
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xojgwzor";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contacto" className="border-t border-line/60">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-2">
          <div>
            <span className="font-mono text-xs text-muted">/// contacto</span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink md:text-4xl">
              Cuéntanos qué necesitas
            </h2>
            <p className="mt-4 max-w-sm text-muted">
              Ya sea una consulta sobre el PDF Toolkit, un proyecto de
              automatización, o algo de electrónica a medida — este formulario
              llega directo a nuestro correo.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-lg border border-line bg-panel p-6"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Nombre" name="name" required />
              <Field label="Correo" name="email" type="email" required />
            </div>

            <div className="mt-5">
              <label className="mb-1.5 block font-mono text-xs text-muted">
                Tipo de consulta
              </label>
              <select
                name="tipo"
                className="w-full rounded-md border border-line bg-bg px-3 py-2.5 text-sm text-ink outline-none focus:border-accent/60"
              >
                <option>Producto (PDF Toolkit / catálogo)</option>
                <option>Automatización / PLC / IoT</option>
                <option>Diseño de circuitos</option>
                <option>Otro</option>
              </select>
            </div>

            <div className="mt-5">
              <label className="mb-1.5 block font-mono text-xs text-muted">
                Mensaje
              </label>
              <textarea
                name="message"
                required
                rows={4}
                className="w-full resize-none rounded-md border border-line bg-bg px-3 py-2.5 text-sm text-ink outline-none focus:border-accent/60"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-mono text-sm font-medium text-bg transition-transform hover:-translate-y-0.5 disabled:opacity-60"
            >
              <Send size={15} />
              {status === "sending" ? "Enviando..." : "Enviar mensaje"}
            </button>

            {status === "sent" && (
              <p className="mt-4 flex items-center gap-2 font-mono text-xs text-signal">
                <CheckCircle2 size={14} /> Mensaje enviado. Te respondemos pronto.
              </p>
            )}
            {status === "error" && (
              <p className="mt-4 flex items-center gap-2 font-mono text-xs text-red-400">
                <AlertCircle size={14} /> No se pudo enviar. Revisa el endpoint de Formspree.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block font-mono text-xs text-muted">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-md border border-line bg-bg px-3 py-2.5 text-sm text-ink outline-none focus:border-accent/60"
      />
    </div>
  );
}
