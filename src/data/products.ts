export type ProductStatus = "in-development" | "planned";

export interface Product {
  code: string;
  name: string;
  description: string;
  features: string[];
  status: ProductStatus;
  webPath?: string;
}

export const products: Product[] = [
  {
    code: "TEC-PDF-01",
    name: "Tecnova PDF Toolkit",
    description:
      "Unir, dividir, comprimir y proteger archivos PDF. Versión web gratuita disponible; versión de escritorio en desarrollo.",
    features: ["Unir / dividir", "Comprimir", "Proteger con contraseña", "Imágenes ↔ PDF"],
    status: "in-development",
    webPath: "/pdf-toolkit",
  },
  {
    code: "TEC-QR-02",
    name: "Tecnova QR Studio",
    description: "Generación y personalización de códigos QR para negocios y logística.",
    features: ["QR con logo", "Lotes masivos", "Exportar SVG/PNG"],
    status: "planned",
  },
  {
    code: "TEC-OCR-03",
    name: "Tecnova OCR Studio",
    description: "Extracción de texto desde imágenes y documentos escaneados.",
    features: ["OCR multi-idioma", "Exportar a Word", "Procesamiento por lotes"],
    status: "planned",
  },
];