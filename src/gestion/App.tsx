import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router";
import { SesionProvider, useSesion } from "./context/SesionContext";
import { ThemeProvider } from "./context/ThemeContext";
import { DatosProvider } from "./datos/DatosContext";
import AppLayout from "./layout/AppLayout";
import Acceso from "./pages/Acceso";
import Actividades from "./pages/Actividades";
import ActividadForm from "./pages/ActividadForm";
import Codigos from "./pages/Codigos";
import Comunicados from "./pages/Comunicados";
import Inicio from "./pages/Inicio";
import Menus from "./pages/Menus";
import NoEncontrada from "./pages/NoEncontrada";

function ConSesion() {
  return useSesion().rol ? <Outlet /> : <Navigate to="/acceso" replace />;
}

function SoloAdministrador() {
  return useSesion().rol === "administrador" ? <Outlet /> : <Navigate to="/" replace />;
}

export default function App() {
  return (
    <ThemeProvider>
      <SesionProvider>
        <DatosProvider>
          <BrowserRouter basename="/gestion">
            <Routes>
              <Route path="/acceso" element={<Acceso />} />
              <Route element={<ConSesion />}>
                <Route element={<AppLayout />}>
                  <Route index element={<Inicio />} />
                  <Route path="/actividades" element={<Actividades />} />
                  <Route path="/actividades/nueva" element={<ActividadForm />} />
                  <Route path="/actividades/:id" element={<ActividadForm />} />
                  <Route path="/menus" element={<Menus />} />
                  <Route element={<SoloAdministrador />}>
                    <Route path="/comunicados" element={<Comunicados />} />
                    <Route path="/codigos" element={<Codigos />} />
                  </Route>
                  <Route path="*" element={<NoEncontrada />} />
                </Route>
              </Route>
            </Routes>
          </BrowserRouter>
        </DatosProvider>
      </SesionProvider>
    </ThemeProvider>
  );
}
