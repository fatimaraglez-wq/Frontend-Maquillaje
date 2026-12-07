import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import Contexto from '../context/Contexto.jsx';
const RutasPublicas = ({ children }) => {
  const { usuario } = useContext(Contexto);
  return !usuario?.token ? <>{children}</> : <Navigate to="/" />;
};

export default RutasPublicas;
