import { useAcademic } from '../../context/AcademicContext';
import EncuestaCargaEstudiante from '../estudiante/EncuestaCargaEstudiante';

export default function EncuestaCargaDelegado() {
  const { sesionActiva } = useAcademic();

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 text-xs text-blue-900">
        <strong>Vista de Delegado ({sesionActiva?.nombre}):</strong> Aquí registras tu propio voto como estudiante del grupo y el reporte de cierre semanal para Dirección EPIS.
      </div>
      <EncuestaCargaEstudiante />
    </div>
  );
}