import { useState, useEffect } from 'preact/hooks';
import { leerImagenComoBase64 } from '../utils/api.js';
import { alertaError } from '../utils/alerts.js';

// Modal flotante para crear o editar un producto de maquillaje
const ModalProducto = ({ abierto, categoria, productoEditar, onCerrar, onGuardar }) => {
  const [form, setForm] = useState({
    nombre: '',
    marca: '',
    categoria: categoria || 'labiales',
    tono: '',
    precio: '',
    stock: '',
    descripcion: '',
    imagen: '',
  });
  const [guardando, setGuardando] = useState(false);

  // Cuando se abre para editar, autocompleta todos los campos del producto
  useEffect(() => {
    if (!abierto) return;
    if (productoEditar) {
      setForm({
        nombre: productoEditar.nombre || '',
        marca: productoEditar.marca || '',
        categoria: productoEditar.categoria || categoria || 'labiales',
        tono: productoEditar.tono || '',
        precio: String(productoEditar.precio ?? ''),
        stock: String(productoEditar.stock ?? ''),
        descripcion: productoEditar.descripcion || '',
        imagen: productoEditar.imagen || '',
      });
    } else {
      setForm({
        nombre: '',
        marca: '',
        categoria: categoria || 'labiales',
        tono: '',
        precio: '',
        stock: '1',
        descripcion: '',
        imagen: '',
      });
    }
  }, [abierto, productoEditar, categoria]);

  if (!abierto) return null;

  const cambiar = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Permite subir una imagen desde el equipo y mostrar vista previa
  const subirImagen = async (e) => {
    const archivo = e.target.files?.[0];
    if (!archivo) return;
    try {
      const base64 = await leerImagenComoBase64(archivo);
      setForm((prev) => ({ ...prev, imagen: base64 }));
    } catch {
      alertaError('Error con la imagen', 'No se pudo cargar el archivo seleccionado.');
    }
  };

  const enviar = async (e) => {
    e.preventDefault();
    if (!form.nombre.trim() || !form.marca.trim() || form.precio === '') {
      alertaError('Campos incompletos', 'Nombre, marca y precio son obligatorios.');
      return;
    }

    setGuardando(true);
    try {
      await onGuardar({
        ...form,
        precio: Number(form.precio),
        stock: Number(form.stock || 0),
      });
      onCerrar();
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="modal-flotante" onClick={onCerrar}>
      <div className="tarjeta p-4 modal-flotante-caja" onClick={(e) => e.stopPropagation()}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h5 mb-0">
            {productoEditar ? 'Editar producto' : 'Nuevo registro'}
          </h2>
          <button type="button" className="btn-close" onClick={onCerrar}></button>
        </div>

        <form onSubmit={enviar}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label fw-semibold">Nombre</label>
              <input name="nombre" className="form-control" value={form.nombre} onInput={cambiar} required />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-semibold">Marca</label>
              <input name="marca" className="form-control" value={form.marca} onInput={cambiar} required />
            </div>
            <div className="col-md-4">
              <label className="form-label fw-semibold">Categoría</label>
              <select name="categoria" className="form-select" value={form.categoria} onChange={cambiar}>
                <option value="labiales">Labiales</option>
                <option value="rostro">Rostro</option>
                <option value="ojos">Ojos</option>
              </select>
            </div>
            <div className="col-md-4">
              <label className="form-label fw-semibold">Tono</label>
              <input name="tono" className="form-control" value={form.tono} onInput={cambiar} />
            </div>
            <div className="col-md-2">
              <label className="form-label fw-semibold">Precio</label>
              <input name="precio" type="number" min="0" step="0.01" className="form-control" value={form.precio} onInput={cambiar} required />
            </div>
            <div className="col-md-2">
              <label className="form-label fw-semibold">Stock</label>
              <input name="stock" type="number" min="0" className="form-control" value={form.stock} onInput={cambiar} />
            </div>
            <div className="col-12">
              <label className="form-label fw-semibold">Descripción</label>
              <textarea name="descripcion" rows="2" className="form-control" value={form.descripcion} onInput={cambiar}></textarea>
            </div>
            <div className="col-12">
              <label className="form-label fw-semibold">Imagen (subir archivo)</label>
              <input type="file" accept="image/*" className="form-control" onChange={subirImagen} />
            </div>
            {form.imagen && (
              <div className="col-12 text-center">
                <img src={form.imagen} alt="Vista previa" className="rounded" style={{ maxHeight: '140px' }} />
              </div>
            )}
          </div>

          <div className="d-flex justify-content-end gap-2 mt-4">
            <button type="button" className="btn btn-outline-secondary" onClick={onCerrar}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-rosa" disabled={guardando}>
              {guardando ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalProducto;
