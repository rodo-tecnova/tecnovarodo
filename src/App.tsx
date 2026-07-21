import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import PdfToolkit from "./pages/PdfToolkit";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-bg">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pdf-toolkit" element={<PdfToolkit />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}