import { motion } from "framer-motion";

const PILLARS = [
  {
    code: "01",
    title: "Ingeniería, no plantillas",
    text: "Cada herramienta se diseña desde la lógica del problema real, no se arma copiando un producto que ya existe.",
  },
  {
    code: "02",
    title: "Construido en campo",
    text: "El primer usuario de cada herramienta es un negocio real en operación, antes de ofrecerla a nadie más.",
  },
  {
    code: "03",
    title: "Software + electrónica",
    text: "La misma disciplina que exige un circuito impreso se aplica al código: precisión, y cero componentes de sobra.",
  },
];

export default function About() {
  return (
    <section id="nosotros" className="border-t border-line/60 bg-panel/40">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
          <div>
            <span className="font-mono text-xs text-muted">/// nosotros</span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink md:text-4xl">
              De la ingeniería electrónica
              <br />
              al software que resuelve.
            </h2>
            <p className="mt-6 text-muted">
              Tecnova Rodo nace del trabajo de un ingeniero electrónico que
              también dirige una operación logística en funcionamiento. Antes
              de vender una herramienta, la probamos resolviendo un problema
              propio: rutas, inventario, documentos, procesos que antes tomaban
              horas.
            </p>
            <p className="mt-4 text-muted">
              Esa exigencia — que la herramienta funcione en la operación
              real, no solo en la demo — es el estándar con el que se
              construye cada producto del catálogo.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            {PILLARS.map((pillar, i) => (
              <motion.div
                key={pillar.code}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-5 rounded-lg border border-line bg-bg/60 p-5"
              >
                <span className="font-mono text-sm text-accent">{pillar.code}</span>
                <div>
                  <h3 className="font-display text-base font-semibold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">{pillar.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
