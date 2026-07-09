import ItemCatalogo from "./ItemCatalogo";

const Catalogo = ({ productos, loading, error }) => {
  if (loading) {
    return (
      <div className="estado-mensaje">
        <p>Cargando productos...</p>
      </div>
    );
  }
  if (error) {
    return (
      <div className="estado-mensaje">
        <p>No se pudieron cargar los productos.</p>
      </div>
    );
  }

  return (
    <div className="catalogo-grilla">
      {productos.map((producto) => (
        <ItemCatalogo producto={producto} key={producto.id} />
      ))}
    </div>
  );
};

export default Catalogo;
