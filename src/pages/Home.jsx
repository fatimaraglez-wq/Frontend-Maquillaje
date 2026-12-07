import { useContext } from 'react';
import { Link } from 'react-router-dom';
import Contexto from '../context/Contexto.jsx';
const Home = () => {
  const { usuario } = useContext(Contexto);
  const datos = usuario?.usuario;

  return (
    <section className="hero text-center p-5 my-4">
      <h1 className="display-5 fw-bold">Bienvenid@</h1>
      <p className="lead mb-4">
        Proyecto de Fatis
      </p>
      {datos && (
        <p className="mb-4">
          Sesión activa: <strong>{datos.nombre}</strong>
        </p>
      )}
      <div className="d-flex flex-wrap justify-content-center gap-2">
        <Link to="/labiales" className="btn btn-light">Labiales</Link>
        <Link to="/rostro" className="btn btn-light">Rostro</Link>
        <Link to="/ojos" className="btn btn-light">Ojos</Link>
      </div>
    </section>
  );
};
export default Home;
