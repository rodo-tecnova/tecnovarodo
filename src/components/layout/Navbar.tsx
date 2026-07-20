import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../../assets/logo.jpg";

const LINKS = [
  { label: "Productos", href: "#productos" },
  { label: "Electrónica", href: "#electronica" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-bg/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-3">
          { <img src={logo} className="h-8 w-8" /> }
          <span className="font-display text-lg font-semibold tracking-tight text-ink">
            TECNOVA <span className="text-accent">RODO</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-sm text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#productos"
          className="hidden rounded-md border border-accent/40 bg-accent/10 px-4 py-2 font-mono text-sm text-accent-soft transition-colors hover:bg-accent/20 md:block"
        >
          Ver catálogo
        </a>

        <button
          className="text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menú"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-line/60 px-6 py-4 md:hidden">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-2 font-mono text-sm text-muted hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
