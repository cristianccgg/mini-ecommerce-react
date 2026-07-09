import { createContext, useState } from "react";

export const CartContext = createContext({
  carrito: [],
  total: 0,
  agregarAlCarrito: () => {},
  aumentarCantidad: () => {},
  disminuirCantidad: () => {},
  eliminarDelCarrito: () => {},
});

const CartProvider = ({ children }) => {
  const [carrito, setCarrito] = useState([]);

  const agregarAlCarrito = (producto) => {
    setCarrito((prevCarrito) => {
      const existe = prevCarrito.some((item) => item.id === producto.id);

      if (existe) {
        return prevCarrito.map((item) => {
          if (item.id === producto.id) {
            return {
              ...item,
              cantidad: item.cantidad + 1,
            };
          }

          return item;
        });
      }
      return [
        ...prevCarrito,
        {
          id: producto.id,
          title: producto.title,
          price: producto.price,
          cantidad: 1,
        },
      ];
    });
  };

  const aumentarCantidad = (id) => {
    setCarrito((prevCarrito) =>
      prevCarrito.map((item) => {
        if (item.id === id) {
          return { ...item, cantidad: item.cantidad + 1 };
        }
        return item;
      }),
    );
  };

  const disminuirCantidad = (id) => {
    setCarrito((prevCarrito) =>
      prevCarrito
        .map((item) => {
          if (item.id === id) {
            return { ...item, cantidad: item.cantidad - 1 };
          }
          return item;
        })
        .filter((item) => item.cantidad > 0),
    );
  };

  const eliminarDelCarrito = (id) => {
    setCarrito((prevCarrito) => prevCarrito.filter((item) => item.id !== id));
  };

  const total = carrito.reduce(
    (acc, item) => acc + item.cantidad * item.price,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        carrito,
        total,
        agregarAlCarrito,
        aumentarCantidad,
        disminuirCantidad,
        eliminarDelCarrito,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
