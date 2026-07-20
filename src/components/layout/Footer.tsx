export default function Footer() {
  return (
    <footer className="border-t border-line/60">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <span className="font-display text-lg font-semibold text-ink">
              TECNOVA <span className="text-accent">RODO</span>
            </span>
            <p className="mt-3 max-w-xs text-sm text-muted">
              Software, IA y electrónica aplicada, diseñados con precisión de
              ingeniería.
            </p>
          </div>
 
          <div>
            <span className="font-mono text-xs text-muted">contacto</span>
            <p className="mt-3 text-sm text-ink">contacto@tecnovarodo.com</p>
          </div>
 
          <div>
            <span className="font-mono text-xs text-muted">estado</span>
            <p className="mt-3 text-sm text-muted">
              Primer producto en desarrollo · más módulos en camino
            </p>
          </div>
        </div>
 
        <div className="mt-12 border-t border-line/60 pt-6 font-mono text-xs text-muted">
          © {new Date().getFullYear()} Tecnova Rodo
        </div>
      </div>
    </footer>
  );
}
 
