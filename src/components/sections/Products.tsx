import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Circle, CircleDot } from "lucide-react";
import { products } from "../../data/products";
 
export default function Products() {
  return (
    <section id="productos" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-14 max-w-xl">
        <span className="font-mono text-xs text-muted">/// catálogo</span>
        <h2 className="mt-3 font-display text-3xl font-semibold text-ink md:text-4xl">
          Cada producto, un módulo del ecosistema
        </h2>
        <p className="mt-4 text-muted">
          Empezamos por una herramienta terminada, no por diez a medias.
          El catálogo crece a medida que cada módulo queda listo.
        </p>
      </div>
 
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {products.map((product, i) => (
          <motion.article
            key={product.code}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group relative flex flex-col rounded-lg border border-line bg-panel p-6 transition-colors hover:border-accent/40"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-xs text-accent-soft">{product.code}</span>
              {product.status === "in-development" ? (
                <span className="flex items-center gap-1.5 font-mono text-xs text-signal">
                  <CircleDot size={12} /> en desarrollo
                </span>
              ) : (
                <span className="flex items-center gap-1.5 font-mono text-xs text-muted">
                  <Circle size={12} /> próximamente
                </span>
              )}
            </div>
 
            <h3 className="font-display text-xl font-semibold text-ink">{product.name}</h3>
            <p className="mt-2 text-sm text-muted">{product.description}</p>
 
            <ul className="mt-5 space-y-2 border-t border-line pt-5">
              {product.features.map((f) => (
                <li key={f} className="font-mono text-xs text-muted">
                  · {f}
                </li>
              ))}
            </ul>
 
            <div className="mt-6">
              {product.webPath ? (
                <Link
                  to={product.webPath}
                  className="inline-block rounded-md border border-signal/40 px-4 py-2 font-mono text-xs text-signal transition-colors hover:bg-signal/10"
                >
                  Probar gratis (web)
                </Link>
              ) : product.status === "in-development" ? (
                <a
                  href="#contacto"
                  className="inline-block rounded-md border border-accent/40 px-4 py-2 font-mono text-xs text-accent-soft transition-colors hover:bg-accent/10"
                >
                  Avisarme cuando salga
                </a>
              ) : (
                <span className="inline-block font-mono text-xs text-muted">
                  En cola de desarrollo
                </span>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
 
