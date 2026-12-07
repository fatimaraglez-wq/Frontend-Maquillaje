import { useState, useEffect } from 'preact/hooks';
import ModalUsuario from '../components/ModalUsuario.jsx';
import { alertaError, alertaExito, confirmar } from '../utils/alerts.js';
import { peticionApi } from '../utils/api.js';
const PanelAdmin = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [usuarioEditar, setUsuarioEditar] = useState(null);

  const cargarUsuarios = async () => {
    setCargando(true);
    try {
      const lista = await peticionApi('/admin/usuarios');
      setUsuarios(lista);
    } catch (error) {
      alertaError('Error al cargar usuarios', error.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const guardarUsuario = async (id, datos) => {
    try {
      await peticionApi(`/admin/usuarios/${id}`, {
        method: 'PUT',
        body: JSON.stringify(datos),
      });
      alertaExito('Usuario actualizado', 'Los datos fueron guardados');
      cargarUsuarios();
    } catch (error) {
      alertaError('No se pudo actualizar', error.message);
      throw error;
    }
  };

  const borrarUsuario = async (u) => {
    const acepto = await confirmar('¿Eliminar usuario?', `Se eliminará la cuenta ${u.correo}`);
    if (!acepto) return;
    try {
      await peticionApi(`/admin/usuarios/${u._id}`, { method: 'DELETE' });
      alertaExito('Eliminado', 'La cuenta fue eliminada');
      cargarUsuarios();
    } catch (error) {
      alertaError('No se pudo eliminar', error.message);
    }
  };

  return (
    <>
      <h1 className="h3 mb-4">Panel de Administrador · Usuarios</h1>

      {cargando ? (
        <div className="text-center py-5">
          <div className="spinner-border text-secondary"></div>
        </div>
      ) : (
        <div className="tarjeta p-3 table-responsive">
          <table className="table align-middle mb-0">
            <thead>
              <tr>
                <th>Nombre completo</th>
                <th>Correo</th>
                <th>Rol</th>
                <th className="text-end">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((u) => (
                <tr key={u._id}>
                  <td>{`${u.nombre} ${u.ap_paterno} ${u.ap_materno}`}</td>
                  <td>{u.correo}</td>
                  <td>
                    <span className={`badge ${u.rol === 'admin' ? 'badge-rosa' : 'badge-morado'}`}>
                      {u.rol}
                    </span>
                  </td>
                  <td className="text-end">
                    <div className="d-inline-flex gap-1">
                      <button className="btn btn-outline-primary btn-sm" onClick={() => setUsuarioEditar(u)}>
                        <i className="fa-solid fa-pen"></i>
                      </button>
                      <button className="btn btn-outline-danger btn-sm" onClick={() => borrarUsuario(u)}>
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ModalUsuario
        abierto={!!usuarioEditar}
        usuarioEditar={usuarioEditar}
        onCerrar={() => setUsuarioEditar(null)}
        onGuardar={guardarUsuario}
      />
    </>
  );
};

export default PanelAdmin;
