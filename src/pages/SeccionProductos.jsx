import { useContext } from 'react';
import { useState, useEffect } from 'preact/hooks';
import { Link, useNavigate } from 'react-router-dom';
import Contexto from '../context/Contexto.jsx';
import ModalProducto from '../components/ModalProducto.jsx';
import { alertaError, alertaExito, confirmar } from '../utils/alerts.js';
import { peticionApi } from '../utils/api.js';

// Pantalla reutilizable para cada pestaña del navbar (Labiales, Rostro y Ojos)
const SeccionProductos = ({ categoria, titulo }) => {
  const { usuario } = useContext(Contexto);
  const navigate = useNavigate();
  const esAdmin = usuario?.usuario?.rol === 'admin';

  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [productoEditar, setProductoEditar] = useState(null);

  // Carga los productos de la categoria actual desde la API
  const cargarProductos = async () => {
    setCargando(true);
    try {
      const lista = await peticionApi(`/productos?categoria=${categoria}`);
      setProductos(Array.isArray(lista) ? lista : lista?.data || []);
    } catch (error) {
      alertaError('Error al cargar', error.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    setBusqueda('');
    cargarProductos();
  }, [categoria]);

  const abrirNuevo = () => {
    setProductoEditar(null);
    setModalAbierto(true);
  };

  const abrirEditar = (producto) => {
    setProductoEditar(producto);
    setModalAbierto(true);
  };

  // Crea o actualiza un producto según corresponda
  const guardarProducto = async (datos) => {
    try {
      const idProducto = productoEditar?._id || productoEditar?.id;
      if (productoEditar) {
        await peticionApi(`/productos/${idProducto}`, {
          method: 'PUT',
          body: JSON.stringify(datos),
        });
        alertaExito('Actualizado', 'El producto se actualizó correctamente');
      } else {
        await peticionApi('/productos', {
          method: 'POST',
          body: JSON.stringify(datos),
        });
        alertaExito('Creado', 'El producto se registró correctamente');
      }
      cargarProductos();
    } catch (error) {
      alertaError('No se pudo guardar', error.message);
      throw error;
    }
  };

  // Elimina un producto previa confirmacion
  const borrarProducto = async (producto) => {
    const acepto = await confirmar('¿Eliminar producto?', `Se eliminará "${producto.nombre}"`);
    if (!acepto) return;
    try {
      const idProducto = producto._id || producto.id;
      await peticionApi(`/productos/${idProducto}`, { method: 'DELETE' });
      alertaExito('Eliminado', 'El producto fue eliminado');
      cargarProductos();
    } catch (error) {
      alertaError('No se pudo eliminar', error.message);
    }
  };

  // Filtra en tiempo real por nombre, marca, tono o ID
  const productosFiltrados = productos.filter((prod) => {
    const texto = busqueda.trim().toLowerCase();
    if (!texto) return true;
    const idActual = String(prod._id ?? prod.id ?? '').toLowerCase();
    const nombreActual = String(prod.nombre ?? '').toLowerCase();
    const marcaActual = String(prod.marca ?? '').toLowerCase();
    const tonoActual = String(prod.tono ?? '').toLowerCase();
    return (
      idActual.includes(texto) ||
      nombreActual.includes(texto) ||
      marcaActual.includes(texto) ||
      tonoActual.includes(texto)
    );
  });

  // Navega al detalle solo cuando se da clic explícito en "Ir por ID"
  const irPorId = () => {
    const limpio = busqueda.trim();
    if (!limpio) return;
    const coincidencia = productos.find(
      (p) => String(p._id) === limpio || String(p.id) === limpio
    );
    const idDestino = coincidencia ? (coincidencia._id ?? coincidencia.id) : limpio;
    navigate(`/${categoria}/${idDestino}`);
  };

  const manejarSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h3 mb-0">{titulo}</h1>
        {/* Boton general para crear un nuevo registro */}
        {esAdmin && (
          <button className="btn btn-rosa" onClick={abrirNuevo}>
            <i className="fa-solid fa-plus me-1"></i> Nuevo registro
          </button>
        )}
      </div>

      {/* Buscador por nombre, marca, tono o ID */}
      <form className="mb-3" onSubmit={manejarSubmit}>
        <div className="input-group">
          <span className="input-group-text">
            <i className="fa-solid fa-magnifying-glass"></i>
          </span>
          <input
            type="text"
            className="form-control"
            placeholder={`Buscar en ${titulo.toLowerCase()} por nombre, marca, tono o ID...`}
            value={busqueda}
            onInput={(e) => setBusqueda(e.currentTarget.value)}
            onChange={(e) => setBusqueda(e.currentTarget.value)}
          />
          {busqueda && (
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => setBusqueda('')}
            >
              Limpiar
            </button>
          )}
          <button type="button" className="btn btn-rosa" onClick={irPorId}>
            Ir por ID
          </button>
        </div>
      </form>

      {cargando ? (
        <div className="text-center py-5">
          <div className="spinner-border text-secondary"></div>
        </div>
      ) : (
        <div className="tarjeta p-3 table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Marca</th>
                <th>Tono</th>
                <th>Precio</th>
                <th>Stock</th>
                <th className="text-end">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productosFiltrados.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center text-muted py-4">
                    No hay registros que coincidan en esta pestaña.
                  </td>
                </tr>
              )}
              {productosFiltrados.map((prod) => {
                const idProducto = prod._id ?? prod.id;
                const rutaDetalle = `/${categoria}/${idProducto}`;

                return (
                  <tr key={idProducto}>
                    <td>
                      <Link to={rutaDetalle}>
                        {prod.imagen ? (
                          <img src={prod.imagen} alt={prod.nombre} className="miniatura-producto" />
                        ) : (
                          <div className="miniatura-producto d-flex align-items-center justify-content-center text-muted">
                            <i className="fa-solid fa-image"></i>
                          </div>
                        )}
                      </Link>
                    </td>
                    <td>
                      {/* Al dar clic sobre el producto abre su vista en especifico */}
                      <Link to={rutaDetalle} className="fw-semibold">
                        {prod.nombre}
                      </Link>
                    </td>
                    <td>{prod.marca}</td>
                    <td>{prod.tono || '-'}</td>
                    <td>${prod.precio}</td>
                    <td>{prod.stock}</td>
                    <td className="text-end">
                      <div className="d-inline-flex gap-1">
                        <Link to={rutaDetalle} className="btn btn-outline-rosa btn-sm" title="Ver detalle">
                          <i className="fa-solid fa-eye"></i>
                        </Link>
                        {esAdmin && (
                          <>
                            <button
                              className="btn btn-outline-primary btn-sm"
                              onClick={() => abrirEditar(prod)}
                              title="Editar"
                            >
                              <i className="fa-solid fa-pen"></i>
                            </button>
                            <button
                              className="btn btn-outline-danger btn-sm"
                              onClick={() => borrarProducto(prod)}
                              title="Eliminar"
                            >
                              <i className="fa-solid fa-trash"></i>
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <ModalProducto
        abierto={modalAbierto}
        categoria={categoria}
        productoEditar={productoEditar}
        onCerrar={() => setModalAbierto(false)}
        onGuardar={guardarProducto}
      />
    </>
  );
};

export default SeccionProductos;