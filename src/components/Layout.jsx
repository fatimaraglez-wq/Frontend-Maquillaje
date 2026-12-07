import { useContext } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import Contexto from '../context/Contexto.jsx';
import { alertaExito } from '../utils/alerts.js';

// Layout general con Navbar para las pestañas de maquillaje
const Layout = () => {
  const navigate = useNavigate();
  const { usuario, cerrar_sesion } = useContext(Contexto);
  const sesionActiva = !!usuario?.token;
  const esAdmin = usuario?.usuario?.rol === 'admin';

  const salir = () => {
    cerrar_sesion();
    alertaExito('Sesión cerrada', 'Hasta pronto').then(() => navigate('/login'));
  };

  return (
    <>
      {sesionActiva && (
        <nav className="navbar navbar-expand-lg navbar-rosa mb-4">
          <div className="container">
            <NavLink className="navbar-brand fw-bold" to="/">
              <i className="fa-solid fa-wand-magic-sparkles me-2"></i>
              Maquillaje
            </NavLink>

            <button
              className="navbar-toggler bg-light"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#menuPrincipal"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="menuPrincipal">
              <ul className="navbar-nav me-auto gap-1">
                <li className="nav-item">
                  <NavLink className="nav-link px-3" to="/" end>
                    Inicio
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link px-3" to="/labiales">
                    Labiales
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link px-3" to="/rostro">
                    Rostro
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link px-3" to="/ojos">
                    Ojos
                  </NavLink>
                </li>
                {/* El Panel de Administrador solo aparece para el rol admin */}
                {esAdmin && (
                  <li className="nav-item">
                    <NavLink className="nav-link px-3" to="/admin">
                      <i className="fa-solid fa-users-gear me-1"></i>
                      Panel Admin
                    </NavLink>
                  </li>
                )}
              </ul>

              <div className="d-flex align-items-center gap-2">
                <span className="badge bg-light text-dark">
                  {usuario?.usuario?.nombre} ({usuario?.usuario?.rol})
                </span>
                <button className="btn btn-light btn-sm" onClick={salir}>
                  <i className="fa-solid fa-right-from-bracket me-1"></i>
                  Salir
                </button>
              </div>
            </div>
          </div>
        </nav>
      )}

      <main className="container py-3">
        <Outlet />
      </main>
    </>
  );
};

export default Layout;
