import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Products from "./components/sections/Products";
import Electronics from "./components/sections/Electronics";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import CircuitDivider from "./components/ui/CircuitDivider";
 
export default function App() {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <Hero />
      <CircuitDivider />
      <Products />
      <CircuitDivider />
      <Electronics />
      <CircuitDivider />
      <About />
      <CircuitDivider />
      <Contact />
      <Footer />
    </div>
  );
}
 
