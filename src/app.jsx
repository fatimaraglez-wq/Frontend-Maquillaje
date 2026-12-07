import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Registro from './pages/Registro.jsx';
import SeccionProductos from './pages/SeccionProductos.jsx';
import ProductoDetalle from './pages/ProductoDetalle.jsx';
import PanelAdmin from './pages/PanelAdmin.jsx';
import Error from './pages/Error.jsx';
import RutasPrivadas from './routes/RutasPrivadas.jsx';
import RutasPublicas from './routes/RutasPublicas.jsx';

// Definicion de rutas publicas y privadas de la aplicacion
const App = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<RutasPrivadas><Home /></RutasPrivadas>} />
        <Route path="/login" element={<RutasPublicas><Login /></RutasPublicas>} />
        <Route path="/registro" element={<RutasPublicas><Registro /></RutasPublicas>} />

        {/* Pestañas de maquillaje */}
        <Route
          path="/labiales"
          element={<RutasPrivadas><SeccionProductos categoria="labiales" titulo="Labiales" /></RutasPrivadas>}
        />
        <Route
          path="/rostro"
          element={<RutasPrivadas><SeccionProductos categoria="rostro" titulo="Rostro" /></RutasPrivadas>}
        />
        <Route
          path="/ojos"
          element={<RutasPrivadas><SeccionProductos categoria="ojos" titulo="Ojos" /></RutasPrivadas>}
        />

        {/* Detalle de un producto por categoría + ID (ej. /labiales/1) y por /producto/:id */}
        <Route path="/:categoria/:id" element={<RutasPrivadas><ProductoDetalle /></RutasPrivadas>} />
        <Route path="/producto/:id" element={<RutasPrivadas><ProductoDetalle /></RutasPrivadas>} />

        {/* Panel de administrador exclusivo para rol admin */}
        <Route path="/admin" element={<RutasPrivadas soloAdmin><PanelAdmin /></RutasPrivadas>} />

        <Route path="*" element={<Error />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

export default App;