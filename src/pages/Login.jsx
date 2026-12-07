import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from '../hooks/useForm.js';
import FormInput from '../components/FormInput.jsx';
import { alertaError, alertaExito } from '../utils/alerts.js';
import { peticionApi } from '../utils/api.js';
import Contexto from '../context/Contexto.jsx';

const inicial = { correo: '', password: '' };

const validar = (v) => {
  const e = {};
  if (!/^\S+@\S+\.\S+$/.test(v.correo)) e.correo = 'Ingresa un correo válido';
  if (!v.password) e.password = 'La contraseña es requerida';
  return e;
};
const Login = () => {
  const navigate = useNavigate();
  const { login } = useContext(Contexto);
  const { values, errors, handleChange, handleSubmit } = useForm(inicial, validar);
  const onSubmit = async (datos) => {
    try {
      const respuesta = await peticionApi('/auth/login', {
        method: 'POST',
        body: JSON.stringify(datos),
      });
      login(respuesta);
      alertaExito('Acceso correcto', 'Bienvenido a la tienda').then(() => navigate('/'));
    } catch (error) {
      alertaError('No se pudo iniciar sesión', error.message);
    }
  };
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="tarjeta p-4">
            <div className="text-center mb-3">
              <span className="icono-circulo mb-2">
                <i className="fa-solid fa-wand-magic-sparkles"></i>
              </span>
              <h1 className="h4">Iniciar sesión</h1>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
              <FormInput label="Correo" name="correo" type="email" icono="fa-envelope" placeholder="correo@ejemplo.com" value={values.correo} onChange={handleChange} error={errors.correo}/>
              <FormInput label="Contraseña" name="password" type="password" icono="fa-key" placeholder="Tu contraseña" value={values.password} onChange={handleChange} error={errors.password}/>
              <button type="submit" className="btn btn-rosa w-100 mb-2">
                Iniciar sesión
              </button>
            </form>
             <div className="text-center mt-2">
              <Link to="/registro" className="btn btn-outline-rosa w-100">
                Crear cuenta
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Login;
