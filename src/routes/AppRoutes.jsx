import { Routes, Route, Link } from 'react-router'

import Inicio from '../pages/Inicio'
import Entrenamientos from '../pages/Entrenamientos'
import DetalleEntrenamiento from '../pages/DetalleEntrenamiento'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />

      <Route
        path="/entrenamientos"
        element={<Entrenamientos />}
      />

      <Route
        path="/entrenamientos/:id"
        element={<DetalleEntrenamiento />}
      />

      <Route
        path="*"
        element={
          <main className="min-h-screen bg-slate-950 p-10 text-white">
            <h1 className="text-3xl font-bold">
              Página no encontrada
            </h1>

            <Link
              to="/"
              className="mt-6 inline-block text-emerald-400 underline"
            >
              Volver al inicio
            </Link>
          </main>
        }
      />
    </Routes>
  )
}

export default AppRoutes
