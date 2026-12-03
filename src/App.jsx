import { AcademicProvider, useAcademic } from './context/AcademicContext';
import Login from './components/Login';
import TopBar from './components/TopBar';
import Sidebar from './components/Sidebar';
import DemoGuiada from './components/DemoGuiada';
import EncuestasCarga from './components/EncuestasCarga';
import CalendarioMensual from './components/CalendarioMensual';
import EstructuraCurricular from './pages/direccion/EstructuraCurricular';
import FeriadosReglas from './pages/direccion/FeriadosReglas';
import SeguimientoSemanal from './pages/direccion/SeguimientoSemanal';
import ResumenDocente from './pages/docente/ResumenDocente';
import PrepararEvaluaciones from './pages/docente/PrepararEvaluaciones';
import ReportesDocente from './pages/docente/ReportesDocente';
import GestionReportes from './pages/delegado/GestionReportes';
import MiCalendarioEstudiante from './pages/estudiante/MiCalendarioEstudiante';

function MainContent() {
  const { sesionActiva, tabActiva } = useAcademic();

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
          {rol === 'coordinacion' && tabActiva === 'feriados' && <FeriadosReglas />}
          {rol === 'coordinacion' && tabActiva === 'seguimiento' && <SeguimientoSemanal />}

          {/* Vistas de Docente */}
          {rol === 'docente' && tabActiva === 'resumen' && <ResumenDocente />}
          {rol === 'docente' && tabActiva === 'registrar' && <PrepararEvaluaciones />}
          {rol === 'docente' && tabActiva === 'cronograma_general' && <CalendarioMensual />}
          {rol === 'docente' && tabActiva === 'mensajes' && <ReportesDocente />}
          {rol === 'docente' && tabActiva === 'encuesta_urgente' && <EncuestasCarga esUrgenteDocente={true} />}

          {/* Vistas de Delegado */}
          {rol === 'delegado' && (tabActiva === 'mi_cronograma' || tabActiva === 'votacion') && <MiCalendarioEstudiante />}
          {rol === 'delegado' && tabActiva === 'crear_encuesta' && <EncuestasCarga esUrgenteDocente={false} />}
          {rol === 'delegado' && tabActiva === 'consolidado' && <GestionReportes />}

          {/* Vistas de Desarrollador */}
          {rol === 'desarrollador' && tabActiva === 'registrar' && <PrepararEvaluaciones />}
          {rol === 'desarrollador' && tabActiva === 'cronograma_general' && <CalendarioMensual />}
          {rol === 'desarrollador' && tabActiva === 'feriados' && <FeriadosReglas />}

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