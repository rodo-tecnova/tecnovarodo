import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line/60">
      <div className="circuit-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-block rounded border border-line px-3 py-1 font-mono text-xs text-signal"
          >
            TEC · ROD · 001
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink md:text-5xl"
          >
            Herramientas de software
            <br />
            construidas como circuitos:
            <br />
            <span className="text-accent">precisas, modulares, confiables.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-md text-base text-muted"
          >
            Tecnova Rodo diseña software, herramientas de IA y proyectos de
            electrónica aplicada para profesionales y pequeñas empresas.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a
              href="#productos"
              className="rounded-md bg-accent px-6 py-3 font-mono text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
            >
              Explorar productos
            </a>
            <a
              href="#nosotros"
              className="rounded-md border border-line px-6 py-3 font-mono text-sm text-ink transition-colors hover:border-accent/50"
            >
              Conocer Tecnova Rodo
            </a>
          </motion.div>
        </div>

        <CircuitSignature />
      </div>
    </section>
  );
}

/** Traza de circuito que se dibuja al cargar — eco visual del logo (la "R" de pistas) */
function CircuitSignature() {
  const path =
    "M20 200 L80 200 L100 180 L100 120 L130 90 L220 90 L250 120 L250 160 L290 200 L340 200";

  return (
    <div className="relative mx-auto hidden aspect-square w-full max-w-sm md:block">
      <svg viewBox="0 0 360 360" className="h-full w-full" aria-hidden="true">
        <motion.path
          d={path}
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: "easeInOut", delay: 0.2 }}
        />
        {[
          [20, 200],
          [100, 120],
          [220, 90],
          [250, 160],
          [340, 200],
        ].map(([cx, cy], i) => (
          <motion.circle
            key={i}
            cx={cx}
            cy={cy}
            r={4}
            fill="var(--color-signal)"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.4 + i * 0.2 }}
          />
        ))}
      </svg>
    </div>
  );
}
