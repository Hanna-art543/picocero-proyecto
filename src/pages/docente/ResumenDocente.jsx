import { useState } from 'react';
import { useAcademic } from '../../context/AcademicContext';
import SemaforoBadge from '../../components/SemaforoBadge';

export default function ResumenDocente() {
  const { actividades, setTabActiva } = useAcademic();
  const [cursoFiltro, setCursoFiltro] = useState('IHC');

  const actsGrupo = actividades.filter((a) => a.grupo === 'A');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Resumen por Curso • Grupo A</h2>
          <p className="text-xs text-slate-500">
            Visualiza la carga diaria de los estudiantes matriculados en tu curso antes de programar evaluaciones.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={cursoFiltro}
            onChange={(e) => setCursoFiltro(e.target.value)}
            className="border border-slate-300 bg-white rounded-lg px-3 py-2 text-sm font-semibold"
          >
            <option value="IHC">IHC · Interacción Humano Computador (Grp A)</option>
            <option value="OyM">OyM · Organización y Métodos (Grp A)</option>
          </select>
          <button
            onClick={() => setTabActiva('registrar')}
            className="bg-[#162749] text-white text-xs font-bold px-3.5 py-2.5 rounded-lg hover:bg-slate-800"
          >
            + Registrar actividad
          </button>
        </div>
      </div>

      {/* Tarjetas KPI del curso */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <div className="text-xs text-slate-500">Estudiantes analizados</div>
          <div className="text-2xl font-black text-slate-800 mt-1">5 (Grupo A)</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <div className="text-xs text-slate-500">Carga máxima detectada</div>
          <div className="text-2xl font-black text-red-600 mt-1">98% (Mié 11/11)</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <div className="text-xs text-slate-500">Actividades del curso</div>
          <div className="text-2xl font-black text-slate-800 mt-1">
            {actsGrupo.filter((a) => a.cursoSigla === cursoFiltro).length}
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <div className="text-xs text-slate-500">Reportes de delegado</div>
          <div className="text-2xl font-black text-amber-600 mt-1">1 pendiente</div>
        </div>
      </div>

      {/* Próximas actividades que comparten los estudiantes del grupo */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-200 font-bold text-sm text-slate-800">
          Actividades programadas en los cronogramas de tus estudiantes ({cursoFiltro} · Grupo A)
        </div>
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
            <tr>
              <th className="py-2.5 px-4">Fecha</th>
              <th className="py-2.5 px-4">Curso</th>
              <th className="py-2.5 px-4">Actividad</th>
              <th className="py-2.5 px-4">Peso</th>
              <th className="py-2.5 px-4">Nivel del día</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {actsGrupo.map((act) => (
              <tr key={act.id}>
                <td className="py-2.5 px-4 font-semibold">{act.dia}</td>
                <td className="py-2.5 px-4 font-bold text-[#162749]">{act.cursoSigla}</td>
                <td className="py-2.5 px-4">{act.titulo}</td>
                <td className="py-2.5 px-4 font-mono font-bold">{act.peso}</td>
                <td className="py-2.5 px-4">
                  <SemaforoBadge porcentaje={act.fecha === '2026-11-11' ? 98 : act.fecha === '2026-11-26' ? 80 : 30} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}