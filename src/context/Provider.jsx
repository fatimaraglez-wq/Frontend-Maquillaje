import { useReducer } from 'react';
import Contexto from './Contexto.jsx';
import MiReducer from './MiReduce.jsx';
import type from './type.jsx';
const inicio = () => {
  const guardado = localStorage.getItem('sesion_maquillaje');
  if (!guardado) return { logged: false, usuario: null };
  try {
    const sesion = JSON.parse(guardado);
    return { logged: !!sesion?.token, usuario: sesion };
  } catch {
    return { logged: false, usuario: null };
  }
};

const Provider = ({ children }) => {
  const [estado, dispatch] = useReducer(MiReducer, {}, inicio);
  const login = (sesion) => {
    localStorage.setItem('sesion_maquillaje', JSON.stringify(sesion));
    dispatch({ type: type.login, payload: sesion });
  };
  const cerrar_sesion = () => {
    localStorage.removeItem('sesion_maquillaje');
    dispatch({ type: type.logout });
  };
  return (
    <Contexto.Provider value={{ ...estado, login, cerrar_sesion }}>
      {children}
    </Contexto.Provider>
  );
};

export default Provider;

