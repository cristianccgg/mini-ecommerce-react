import React, { useContext } from "react";
import { ShoppingCart, Trash2, X, ShoppingBag } from "lucide-react";
import { CartContext } from "../context/CartContext";

const Carrito = ({ onToggle, isOpen, panelRef }) => {
  const {
    carrito,
    total,
    aumentarCantidad,
    disminuirCantidad,
    eliminarDelCarrito,
  } = useContext(CartContext);

  const cantidadTotal = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  return (
    <div ref={panelRef}>
      <button
        onClick={() => onToggle(isOpen)}
        className="carrito-boton"
        aria-label="Ver carrito"
      >
        <ShoppingCart size={18} />
        <span>Carrito</span>
        {cantidadTotal > 0 && (
          <span className="carrito-badge">{cantidadTotal}</span>
        )}
      </button>

      {isOpen && (
        <>
          <div className="carrito-overlay" onClick={() => onToggle(isOpen)} />
          <div className="carrito-panel">
            <div className="carrito-panel-header">
              <h2>Tu carrito</h2>
              <button
                onClick={() => onToggle(isOpen)}
                className="carrito-cerrar"
                aria-label="Cerrar carrito"
              >
                <X size={20} />
              </button>
            </div>

            {carrito.length === 0 ? (
              <div className="carrito-vacio">
                <ShoppingBag size={32} strokeWidth={1.5} />
                <p>Todavía no agregaste productos.</p>
              </div>
            ) : (
              <div className="carrito-lista">
                {carrito.map((item) => (
                  <div key={item.id} className="carrito-item">
                    <div className="carrito-item-info">
                      <span className="carrito-item-titulo">{item.title}</span>
                      <span className="carrito-item-precio">
                        ${item.price} c/u
                      </span>
                      <div className="carrito-item-controles">
                        <button
                          onClick={() => disminuirCantidad(item.id)}
                          className="cantidad-boton"
                          aria-label="Restar cantidad"
                        >
                          −
                        </button>
                        <span className="cantidad-valor">{item.cantidad}</span>
                        <button
                          onClick={() => aumentarCantidad(item.id)}
                          className="cantidad-boton"
                          aria-label="Sumar cantidad"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="carrito-item-derecha">
                      <button
                        onClick={() => eliminarDelCarrito(item.id)}
                        className="carrito-item-eliminar"
                        aria-label="Eliminar del carrito"
                      >
                        <Trash2 size={16} />
                      </button>
                      <span className="carrito-item-subtotal">
                        ${(item.price * item.cantidad).toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="carrito-panel-footer">
              <div className="carrito-total-fila">
                <span>Total</span>
                <span className="carrito-total-valor">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Carrito;
