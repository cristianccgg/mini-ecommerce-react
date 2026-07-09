import { useEffect, useRef, useState } from "react";
import { ShoppingBag } from "lucide-react";
import Catalogo from "./components/Catalogo";
import "./App.css";

import Carrito from "./components/Carrito";

function App() {
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const panelRef = useRef(null);

  useEffect(() => {
    function manejarClick(event) {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target) &&
        isOpen
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", manejarClick);

    return () => {
      document.removeEventListener("mousedown", manejarClick);
    };
  }, [isOpen]);

  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");
        const data = await response.json();
        setProductos(data.products);
      } catch (e) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    obtenerProductos();
  }, []);

  function toggleCarrito() {
    setIsOpen(!isOpen);
  }

  return (
    <div className="tienda">
      <header className="tienda-header">
        <span className="tienda-marca">
          <ShoppingBag
            size={20}
            style={{ display: "inline", verticalAlign: "-4px", marginRight: 8 }}
          />
          alma<span>market</span>
        </span>
        <Carrito isOpen={isOpen} panelRef={panelRef} onToggle={toggleCarrito} />
      </header>

      <Catalogo productos={productos} loading={loading} error={error} />
    </div>
  );
}

export default App;
