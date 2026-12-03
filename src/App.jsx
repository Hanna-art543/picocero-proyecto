import { AcademicProvider, useAcademic } from './context/AcademicContext';
import Login from './components/Login';
import TopBar from './components/TopBar';
import Sidebar from './components/Sidebar';
import DemoGuiada from './components/DemoGuiada';
import EstructuraCurricular from './pages/direccion/EstructuraCurricular';
import FeriadosReglas from './pages/direccion/FeriadosReglas';
import SeguimientoSemanal from './pages/direccion/SeguimientoSemanal';
import ResumenDocente from './pages/docente/ResumenDocente';
import PrepararEvaluaciones from './pages/docente/PrepararEvaluaciones';
import GestionReportes from './pages/delegado/GestionReportes';
import MiCalendarioEstudiante from './pages/estudiante/MiCalendarioEstudiante';

function MainContent() {
  const { sesionActiva, tabActiva, feriados } = useAcademic();

  if (!sesionActiva) {
    return <Login />;
  }

  const rol = sesionActiva.rol;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col">
      <TopBar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-6 max-w-6xl">
          {/* Vistas de Coordinación */}
          {rol === 'coordinacion' && tabActiva === 'datos' && <EstructuraCurricular />}
          {rol === 'coordinacion' && tabActiva === 'feriados' && (
            <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-3">
              <h2 className="text-lg font-bold">Feriados Nacionales e Institucionales UNSA</h2>
              <p className="text-xs text-slate-500">Estas fechas quedan bloqueadas automáticamente en el grafo de Dijkstra.</p>
              <ul className="divide-y divide-slate-100 text-sm">
                {feriados.map((f) => (
                  <li key={f.fecha} className="py-2.5 flex justify-between">
                    <span className="font-semibold">{f.motivo}</span>
                    <span className="font-mono text-red-600 font-bold">{f.fecha}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {rol === 'coordinacion' && tabActiva === 'seguimiento' && <EstructuraCurricular />}

          {/* Vistas de Docente */}
          {rol === 'docente' && tabActiva === 'resumen' && <ResumenDocente />}
          {rol === 'docente' && (tabActiva === 'registrar' || tabActiva === 'mensajes') && <PrepararEvaluaciones />}

          {/* Vistas de Delegado */}
          {rol === 'delegado' && tabActiva === 'consolidado' && <GestionReportes />}
          {rol === 'delegado' && tabActiva === 'mi_cronograma' && <MiCalendarioEstudiante />}

          {/* Vistas de Estudiante */}
          {rol === 'estudiante' && (tabActiva === 'cronograma' || tabActiva === 'votacion') && <MiCalendarioEstudiante />}
        </main>
      </div>
      <DemoGuiada />
    </div>
  );
}

export default function App() {
  return (
    <AcademicProvider>
      <MainContent />
    </AcademicProvider>
  );
}