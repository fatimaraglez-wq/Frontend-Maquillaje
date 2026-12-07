import { useContext } from 'react';
import { useState, useEffect } from 'preact/hooks';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Contexto from '../context/Contexto.jsx';
import ModalProducto from '../components/ModalProducto.jsx';
import { alertaError, alertaExito, confirmar } from '../utils/alerts.js';
import { peticionApi } from '../utils/api.js';

// Muestra un producto en específico al dar clic desde el listado o al entrar por /:categoria/:id
const ProductoDetalle = () => {
  const { id, categoria } = useParams();
  const navigate = useNavigate();
  const { usuario } = useContext(Contexto);
  const esAdmin = usuario?.usuario?.rol === 'admin';

  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [modalAbierto, setModalAbierto] = useState(false);

  const cargarDetalle = async () => {
    setCargando(true);
    try {
      const data = await peticionApi(`/productos/${id}`);
      const detalle = data?.data || data;
      setProducto(detalle);
    } catch (error) {
      alertaError('No encontrado', error.message);
      setProducto(null);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDetalle();
  }, [id, categoria]);

  const guardarCambios = async (datos) => {
    const idReal = producto?._id || producto?.id || id;
    await peticionApi(`/productos/${idReal}`, {
      method: 'PUT',
      body: JSON.stringify(datos),
    });
    alertaExito('Actualizado', 'Los datos del producto se guardaron');
    cargarDetalle();
  };

  const eliminar = async () => {
    const acepto = await confirmar('¿Eliminar producto?', `Se eliminará "${producto.nombre}"`);
    if (!acepto) return;
    try {
      const idReal = producto?._id || producto?.id || id;
      const seccionDestino = categoria || producto.categoria || 'labiales';
      await peticionApi(`/productos/${idReal}`, { method: 'DELETE' });
      alertaExito('Eliminado', 'Producto eliminado correctamente').then(() => {
        navigate(`/${seccionDestino}`);
      });
    } catch (error) {
      alertaError('No se pudo eliminar', error.message);
    }
  };

  if (cargando) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-secondary"></div>
      </div>
    );
  }

  if (!producto) {
    const seccionFallback = categoria || 'labiales';
    return (
      <div className="text-center py-5">
        <h1 className="h4">Producto no encontrado</h1>
        <p className="text-muted">No se encontró un producto con el ID "{id}".</p>
        <Link to={`/${seccionFallback}`} className="btn btn-rosa me-2 mt-2">
          Volver a {seccionFallback}
        </Link>
        <Link to="/" className="btn btn-outline-secondary mt-2">
          Volver al inicio
        </Link>
      </div>
    );
  }

  const categoriaVisible = producto.categoria || categoria || 'labiales';

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <div className="tarjeta overflow-hidden">
          <div className="row g-0">
            <div className="col-md-5 d-flex align-items-center justify-content-center bg-light">
              {producto.imagen ? (
                <img src={producto.imagen} alt={producto.nombre} className="imagen-detalle" />
              ) : (
                <div className="p-5 text-center text-muted">
                  <i className="fa-solid fa-image fa-3x mb-2"></i>
                  <p className="mb-0 small">Sin imagen</p>
                </div>
              )}
            </div>
            <div className="col-md-7 p-4">
              <span className="badge badge-rosa text-uppercase mb-2">{categoriaVisible}</span>
              <h1 className="h3">{producto.nombre}</h1>
              <ul className="list-unstyled mt-3">
                <li className="mb-2"><strong>ID:</strong> {producto._id ?? producto.id}</li>
                <li className="mb-2"><strong>Marca:</strong> {producto.marca}</li>
                <li className="mb-2"><strong>Tono:</strong> {producto.tono || 'No especificado'}</li>
                <li className="mb-2"><strong>Precio:</strong> ${producto.precio}</li>
                <li className="mb-2"><strong>Stock:</strong> {producto.stock}</li>
                <li className="mb-2">
                  <strong>Descripción:</strong> {producto.descripcion || 'Sin descripción'}
                </li>
              </ul>

              <div className="d-flex flex-wrap gap-2 mt-4">
                {esAdmin && (
                  <>
                    <button className="btn btn-rosa btn-sm" onClick={() => setModalAbierto(true)}>
                      <i className="fa-solid fa-pen me-1"></i> Editar
                    </button>
                    <button className="btn btn-outline-danger btn-sm" onClick={eliminar}>
                      <i className="fa-solid fa-trash me-1"></i> Eliminar
                    </button>
                  </>
                )}
                <Link
                  to={`/${categoriaVisible}`}
                  className="btn btn-outline-secondary btn-sm ms-auto"
                >
                  <i className="fa-solid fa-arrow-left me-1"></i> Volver
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ModalProducto
        abierto={modalAbierto}
        categoria={categoriaVisible}
        productoEditar={producto}
        onCerrar={() => setModalAbierto(false)}
        onGuardar={guardarCambios}
      />
    </div>
  );
};

export default ProductoDetalle;