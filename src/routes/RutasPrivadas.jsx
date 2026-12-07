import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import Contexto from '../context/Contexto.jsx';
const RutasPrivadas = ({ children, soloAdmin = false }) => {
  const { usuario } = useContext(Contexto);

  if (!usuario?.token) {
    return <Navigate to="/login" />;
  }
  if (soloAdmin && usuario?.usuario?.rol !== 'admin') {
    return <Navigate to="/" />;
  }

  return <>{children}</>;
};

export default RutasPrivadas;
