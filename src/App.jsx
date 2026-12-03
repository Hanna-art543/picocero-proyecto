import { AcademicProvider, useAcademic } from './context/AcademicContext';
import TopBar from './components/TopBar';
import EstructuraCurricular from './pages/direccion/EstructuraCurricular';
import PrepararEvaluaciones from './pages/docente/PrepararEvaluaciones';
import GestionReportes from './pages/delegado/GestionReportes';
import MiCalendarioEstudiante from './pages/estudiante/MiCalendarioEstudiante';

function MainContent() {
  const { rolActual } = useAcademic();

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <TopBar />
      <main className="max-w-7xl mx-auto px-4 py-6">
        {rolActual === 'coordinacion' && <EstructuraCurricular />}
        {rolActual === 'docente' && <PrepararEvaluaciones />}
        {rolActual === 'delegado' && <GestionReportes />}
        {rolActual === 'estudiante' && <MiCalendarioEstudiante />}
      </main>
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