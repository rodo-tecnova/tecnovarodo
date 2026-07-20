import { motion } from "framer-motion";
import { Cpu, Radio, CircuitBoard, Gauge, Waves, Settings2 } from "lucide-react";

const CAPABILITIES = [
  {
    code: "ELEC-01",
    icon: Settings2,
    title: "Automatización de procesos",
    text: "Diseño de secuencias de control para líneas y procesos que hoy dependen de operación manual.",
  },
  {
    code: "ELEC-02",
    icon: Gauge,
    title: "PLCs y control industrial",
    text: "Programación de PLCs, lógica de control, HMI y puesta en marcha de sistemas automatizados.",
  },
  {
    code: "ELEC-03",
    icon: Radio,
    title: "IoT y telemetría",
    text: "Sensores conectados, monitoreo remoto y captura de datos en tiempo real sobre ESP32 y Raspberry Pi.",
  },
  {
    code: "ELEC-04",
    icon: CircuitBoard,
    title: "Diseño de circuitos",
    text: "Diseño y prototipado de circuitos electrónicos, desde protoboard hasta PCB para producción.",
  },
  {
    code: "ELEC-05",
    icon: Cpu,
    title: "Firmware embebido",
    text: "Firmware a medida para microcontroladores: ESP32, Arduino y STM32, con lógica de control propia.",
  },
  {
    code: "ELEC-06",
    icon: Waves,
    title: "Sistemas de control",
    text: "Lazos de control, instrumentación y sistemas de alarma o seguridad aplicados a operación real.",
  },
];

export default function Electronics() {
  return (
    <section id="electronica" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-14 max-w-xl">
        <span className="font-mono text-xs text-muted">/// electrónica</span>
        <h2 className="mt-3 font-display text-3xl font-semibold text-ink md:text-4xl">
          Donde el software toca el mundo físico
        </h2>
        <p className="mt-4 text-muted">
          Además de software, Tecnova Rodo diseña y automatiza sistemas
          físicos: control industrial, PLCs, circuitos propios e IoT aplicado
          a procesos reales.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CAPABILITIES.map((cap, i) => {
          const Icon = cap.icon;
          return (
            <motion.div
              key={cap.code}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="rounded-lg border border-line bg-panel p-5 transition-colors hover:border-accent/40"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-md border border-line bg-bg/60 text-accent">
                  <Icon size={18} />
                </span>
                <span className="font-mono text-xs text-muted">{cap.code}</span>
              </div>
              <h3 className="font-display text-base font-semibold text-ink">{cap.title}</h3>
              <p className="mt-2 text-sm text-muted">{cap.text}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-10 rounded-lg border border-line bg-panel/60 p-6 text-sm text-muted">
        <span className="font-mono text-xs text-signal">nota</span>{" "}
        ¿Necesitas automatizar un proceso específico o instrumentar un
        equipo?{" "}
        <a href="#contacto" className="text-accent-soft underline underline-offset-2">
          Cuéntanos el caso
        </a>
        .
      </div>
    </section>
  );
}
