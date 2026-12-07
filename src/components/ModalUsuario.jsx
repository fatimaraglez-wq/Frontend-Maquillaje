import { useState, useEffect } from 'preact/hooks';

// Modal flotante para editar la información y el rol de un usuario en el Panel Admin
const ModalUsuario = ({ abierto, usuarioEditar, onCerrar, onGuardar }) => {
  const [form, setForm] = useState({
    nombre: '',
    ap_paterno: '',
    ap_materno: '',
    correo: '',
    fecha_nacimiento: '',
    rol: 'usuario',
    password: '',
  });
  const [guardando, setGuardando] = useState(false);

  // Autocompleta los campos con los datos actuales del usuario seleccionado
  useEffect(() => {
    if (!abierto || !usuarioEditar) return;
    setForm({
      nombre: usuarioEditar.nombre || '',
      ap_paterno: usuarioEditar.ap_paterno || '',
      ap_materno: usuarioEditar.ap_materno || '',
      correo: usuarioEditar.correo || '',
      fecha_nacimiento: usuarioEditar.fecha_nacimiento || '',
      rol: usuarioEditar.rol || 'usuario',
      password: '',
    });
  }, [abierto, usuarioEditar]);

  if (!abierto || !usuarioEditar) return null;

  const cambiar = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const enviar = async (e) => {
    e.preventDefault();
    setGuardando(true);
    try {
      await onGuardar(usuarioEditar._id, form);
      onCerrar();
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="modal-flotante" onClick={onCerrar}>
      <div className="tarjeta p-4 modal-flotante-caja" onClick={(e) => e.stopPropagation()}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h5 mb-0">Editar usuario</h2>
          <button type="button" className="btn-close" onClick={onCerrar}></button>
        </div>

        <form onSubmit={enviar}>
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label fw-semibold">Nombre</label>
              <input name="nombre" className="form-control" value={form.nombre} onInput={cambiar} required />
            </div>
            <div className="col-md-4">
              <label className="form-label fw-semibold">Apellido paterno</label>
              <input name="ap_paterno" className="form-control" value={form.ap_paterno} onInput={cambiar} required />
            </div>
            <div className="col-md-4">
              <label className="form-label fw-semibold">Apellido materno</label>
              <input name="ap_materno" className="form-control" value={form.ap_materno} onInput={cambiar} required />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-semibold">Correo</label>
              <input name="correo" type="email" className="form-control" value={form.correo} onInput={cambiar} required />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-semibold">Rol</label>
              <select name="rol" className="form-select" value={form.rol} onChange={cambiar}>
                <option value="usuario">Usuario (solo ver)</option>
                <option value="admin">Administrador</option>
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label fw-semibold">Fecha de nacimiento</label>
              <input name="fecha_nacimiento" type="date" className="form-control" value={form.fecha_nacimiento} onInput={cambiar} />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-semibold">Nueva contraseña (opcional)</label>
              <input name="password" type="password" className="form-control" placeholder="Dejar vacío para no cambiar" value={form.password} onInput={cambiar} />
            </div>
          </div>

          <div className="d-flex justify-content-end gap-2 mt-4">
            <button type="button" className="btn btn-outline-secondary" onClick={onCerrar}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-rosa" disabled={guardando}>
              {guardando ? 'Guardando...' : 'Guardar cambios'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModalUsuario;
