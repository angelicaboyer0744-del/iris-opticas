import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './store/AppContext';
import DesktopShell from './components/DesktopShell';
import Login from './pages/Login';
import Inicio from './pages/Inicio';
import Agenda from './pages/Agenda';
import Pacientes from './pages/Pacientes';
import Formulas from './pages/Formulas';
import Inventario from './pages/Inventario';
import Ventas from './pages/Ventas';
import Cuadre from './pages/Cuadre';
import Opticas from './pages/Opticas';
import Equipo from './pages/Equipo';
import Ajustes from './pages/Ajustes';

function PrivateRoute({ children }) {
  const { state } = useApp();
  if (!state.session) return <Navigate to="/login" replace />;
  return <DesktopShell>{children}</DesktopShell>;
}

function AppRoutes() {
  const { state } = useApp();
  return (
    <Routes>
      <Route path="/login" element={state.session ? <Navigate to="/inicio" replace /> : <Login />} />
      <Route path="/inicio"     element={<PrivateRoute><Inicio /></PrivateRoute>} />
      <Route path="/agenda"     element={<PrivateRoute><Agenda /></PrivateRoute>} />
      <Route path="/pacientes"  element={<PrivateRoute><Pacientes /></PrivateRoute>} />
      <Route path="/formulas"   element={<PrivateRoute><Formulas /></PrivateRoute>} />
      <Route path="/formulas/:pacienteId" element={<PrivateRoute><Formulas /></PrivateRoute>} />
      <Route path="/inventario" element={<PrivateRoute><Inventario /></PrivateRoute>} />
      <Route path="/ventas"     element={<PrivateRoute><Ventas /></PrivateRoute>} />
      <Route path="/cuadre"     element={<PrivateRoute><Cuadre /></PrivateRoute>} />
      <Route path="/opticas"    element={<PrivateRoute><Opticas /></PrivateRoute>} />
      <Route path="/equipo"     element={<PrivateRoute><Equipo /></PrivateRoute>} />
      <Route path="/ajustes"    element={<PrivateRoute><Ajustes /></PrivateRoute>} />
      <Route path="*"           element={<Navigate to={state.session ? '/inicio' : '/login'} replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}
