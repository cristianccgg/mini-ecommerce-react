import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const ItemCatalogo = ({ producto }) => {
  const { agregarAlCarrito } = useContext(CartContext);

  return (
    <div className="producto-card">
      <div className="producto-imagen-wrap">
        <img src={producto.thumbnail} alt={producto.title} />
      </div>
      <div className="producto-cuerpo">
        <span className="producto-categoria">{producto.category}</span>
        <h3 className="producto-titulo">{producto.title}</h3>
        <p className="producto-descripcion">{producto.description}</p>
        <div className="producto-pie">
          <span className="producto-precio">${producto.price}</span>
          <button
            onClick={() => agregarAlCarrito(producto)}
            className="producto-agregar"
          >
            Agregar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemCatalogo;
