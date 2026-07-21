import { useState } from "react";
import { Link } from "react-router-dom";
import { PDFDocument } from "pdf-lib";
import {
  ArrowLeft,
  UploadCloud,
  FileText,
  X,
  ShieldCheck,
  Download,
} from "lucide-react";
import Footer from "../components/layout/Footer";

type Tab = "unir" | "dividir";

export default function PdfToolkit() {
  const [tab, setTab] = useState<Tab>("unir");

  return (
    <div className="min-h-screen bg-bg">
      <header className="border-b border-line/60">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <Link
            to="/"
            className="flex items-center gap-2 font-mono text-sm text-muted hover:text-ink"
          >
            <ArrowLeft size={16} /> Volver
          </Link>
          <span className="font-mono text-xs text-accent-soft">TEC-PDF-01 · web</span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-16">
        <span className="font-mono text-xs text-muted">/// herramienta gratuita</span>
        <h1 className="mt-3 font-display text-3xl font-semibold text-ink md:text-4xl">
          Tecnova PDF Toolkit
        </h1>
        <p className="mt-3 max-w-xl text-muted">
          Une o divide archivos PDF directamente en tu navegador.
        </p>

        <div className="mt-3 flex items-center gap-2 font-mono text-xs text-signal">
          <ShieldCheck size={14} />
          Tus archivos no se suben a ningún servidor — todo el proceso ocurre en tu computador.
        </div>

        <div className="mt-8 flex gap-2 border-b border-line">
          <TabButton active={tab === "unir"} onClick={() => setTab("unir")}>
            Unir PDFs
          </TabButton>
          <TabButton active={tab === "dividir"} onClick={() => setTab("dividir")}>
            Dividir PDF
          </TabButton>
        </div>

        <div className="mt-8">
          {tab === "unir" ? <MergeTool /> : <SplitTool />}
        </div>

        <div className="mt-14 rounded-lg border border-line bg-panel/60 p-6 text-sm text-muted">
          ¿Necesitas procesar muchos archivos a la vez, sin límite de tamaño y
          sin conexión a internet? La versión de escritorio de Tecnova PDF
          Toolkit está en desarrollo.{" "}
          <Link to="/#contacto" className="text-accent-soft underline underline-offset-2">
            Avísame cuando salga
          </Link>
          .
        </div>
      </main>

      <Footer />
    </div>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`-mb-px border-b-2 px-4 py-3 font-mono text-sm transition-colors ${
        active ? "border-accent text-ink" : "border-transparent text-muted hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

/* ---------------- Unir PDFs ---------------- */

function MergeTool() {
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<"idle" | "working" | "error">("idle");

  function addFiles(list: FileList | null) {
    if (!list) return;
    const pdfs = Array.from(list).filter((f) => f.type === "application/pdf");
    setFiles((prev) => [...prev, ...pdfs]);
  }

  function removeFile(i: number) {
    setFiles((prev) => prev.filter((_, idx) => idx !== i));
  }

  async function mergeAndDownload() {
    if (files.length < 2) return;
    setStatus("working");
    try {
      const merged = await PDFDocument.create();
      for (const file of files) {
        const bytes = await file.arrayBuffer();
        const doc = await PDFDocument.load(bytes);
        const pages = await merged.copyPages(doc, doc.getPageIndices());
        pages.forEach((p) => merged.addPage(p));
      }
      const outBytes = await merged.save();
      downloadBlob(pdfBlob(outBytes), "tecnova-unido.pdf");
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div>
      <Dropzone onFiles={addFiles} hint="Arrastra 2 o más PDFs, o haz clic para seleccionarlos" />

      {files.length > 0 && (
        <ul className="mt-5 space-y-2">
          {files.map((f, i) => (
            <li
              key={i}
              className="flex items-center justify-between rounded-md border border-line bg-panel px-4 py-2.5"
            >
              <span className="flex items-center gap-2 truncate text-sm text-ink">
                <FileText size={15} className="shrink-0 text-accent-soft" />
                <span className="truncate">{f.name}</span>
              </span>
              <button onClick={() => removeFile(i)} className="text-muted hover:text-ink">
                <X size={15} />
              </button>
            </li>
          ))}
        </ul>
      )}

      <button
        disabled={files.length < 2 || status === "working"}
        onClick={mergeAndDownload}
        className="mt-6 inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-mono text-sm font-medium text-bg transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Download size={15} />
        {status === "working" ? "Uniendo..." : `Unir ${files.length || ""} PDFs y descargar`}
      </button>

      {status === "error" && (
        <p className="mt-3 font-mono text-xs text-red-400">
          No se pudo unir alguno de los archivos. Verifica que todos sean PDF válidos.
        </p>
      )}
    </div>
  );
}

/* ---------------- Dividir PDF ---------------- */

function SplitTool() {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState<number | null>(null);
  const [from, setFrom] = useState(1);
  const [to, setTo] = useState(1);
  const [status, setStatus] = useState<"idle" | "working" | "error">("idle");

  async function handleFile(list: FileList | null) {
    const f = list?.[0];
    if (!f || f.type !== "application/pdf") return;
    setFile(f);
    const bytes = await f.arrayBuffer();
    const doc = await PDFDocument.load(bytes);
    const count = doc.getPageCount();
    setPageCount(count);
    setFrom(1);
    setTo(count);
  }

  async function splitAndDownload() {
    if (!file || !pageCount) return;
    setStatus("working");
    try {
      const bytes = await file.arrayBuffer();
      const src = await PDFDocument.load(bytes);
      const out = await PDFDocument.create();
      const start = Math.max(1, Math.min(from, pageCount));
      const end = Math.max(start, Math.min(to, pageCount));
      const indices = Array.from({ length: end - start + 1 }, (_, i) => start - 1 + i);
      const pages = await out.copyPages(src, indices);
      pages.forEach((p) => out.addPage(p));
      const outBytes = await out.save();
      downloadBlob(
        pdfBlob(outBytes),
        `tecnova-paginas-${start}-${end}.pdf`
      );
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div>
      {!file ? (
        <Dropzone onFiles={handleFile} hint="Arrastra un PDF, o haz clic para seleccionarlo" />
      ) : (
        <div className="rounded-md border border-line bg-panel px-4 py-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 truncate text-sm text-ink">
              <FileText size={15} className="text-accent-soft" />
              {file.name}
            </span>
            <button
              onClick={() => {
                setFile(null);
                setPageCount(null);
              }}
              className="text-muted hover:text-ink"
            >
              <X size={15} />
            </button>
          </div>
          {pageCount && (
            <p className="mt-1 font-mono text-xs text-muted">{pageCount} páginas</p>
          )}
        </div>
      )}

      {pageCount && (
        <div className="mt-6 flex flex-wrap items-end gap-5">
          <div>
            <label className="mb-1.5 block font-mono text-xs text-muted">Desde</label>
            <input
              type="number"
              min={1}
              max={pageCount}
              value={from}
              onChange={(e) => setFrom(Number(e.target.value))}
              className="w-24 rounded-md border border-line bg-bg px-3 py-2 text-sm text-ink outline-none focus:border-accent/60"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-xs text-muted">Hasta</label>
            <input
              type="number"
              min={1}
              max={pageCount}
              value={to}
              onChange={(e) => setTo(Number(e.target.value))}
              className="w-24 rounded-md border border-line bg-bg px-3 py-2 text-sm text-ink outline-none focus:border-accent/60"
            />
          </div>

          <button
            disabled={status === "working"}
            onClick={splitAndDownload}
            className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-2.5 font-mono text-sm font-medium text-bg transition-transform hover:-translate-y-0.5 disabled:opacity-50"
          >
            <Download size={15} />
            {status === "working" ? "Extrayendo..." : "Extraer y descargar"}
          </button>
        </div>
      )}

      {status === "error" && (
        <p className="mt-3 font-mono text-xs text-red-400">
          No se pudo procesar el archivo. Verifica que sea un PDF válido.
        </p>
      )}
    </div>
  );
}

/* ---------------- Compartidos ---------------- */

function Dropzone({
  onFiles,
  hint,
}: {
  onFiles: (files: FileList | null) => void;
  hint: string;
}) {
  const [dragging, setDragging] = useState(false);

  return (
    <label
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        onFiles(e.dataTransfer.files);
      }}
      className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border border-dashed px-6 py-14 text-center transition-colors ${
        dragging ? "border-accent bg-accent/5" : "border-line bg-panel/40 hover:border-accent/40"
      }`}
    >
      <UploadCloud size={26} className="text-accent-soft" />
      <span className="text-sm text-muted">{hint}</span>
      <input
        type="file"
        accept="application/pdf"
        multiple
        className="hidden"
        onChange={(e) => onFiles(e.target.files)}
      />
    </label>
  );
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function pdfBlob(bytes: Uint8Array): Blob {
  return new Blob([bytes as unknown as ArrayBuffer], { type: "application/pdf" });
}