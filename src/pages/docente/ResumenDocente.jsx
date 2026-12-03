import { useState } from 'react';
import { useAcademic } from '../../context/AcademicContext';
import SemaforoBadge from '../../components/SemaforoBadge';
import { BellRing, CalendarOff, Plus, ClipboardList, Sparkles, ArrowRight } from 'lucide-react';

const DIAS_SEMANA_11 = [
  { fecha: '2026-11-09', label: 'Lun 09/11' },
  { fecha: '2026-11-10', label: 'Mar 10/11' },
  { fecha: '2026-11-11', label: 'Mié 11/11' },
  { fecha: '2026-11-12', label: 'Jue 12/11' },
  { fecha: '2026-11-13', label: 'Vie 13/11' },
  { fecha: '2026-11-14', label: 'Sáb 14/11' }
];

export default function ResumenDocente() {
  const {
    actividades,
    feriados,
    reportesDelegado,
    setTabActiva,
    irADijkstraConActividad
  } = useAcademic();

  const [cursoFiltro, setCursoFiltro] = useState('TODOS');
  const reportesPendientes = reportesDelegado.filter((r) => r.estado === 'enviado_docente');

  const actsFiltradas = actividades.filter(
    (a) => a.grupo === 'A' && (cursoFiltro === 'TODOS' || a.cursoSigla === cursoFiltro)
  );

  return (
    <div className="space-y-6">
      {/* Aviso Superior de Reporte del Delegado con Redirección */}
      {reportesPendientes.length > 0 && (
        <div className="bg-amber-50 border-2 border-amber-400 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500 text-white p-2 rounded-lg">
              <BellRing className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-extrabold uppercase text-amber-800">
                Aviso de Delegado • {reportesPendientes[0].cursoSigla} (Grupo {reportesPendientes[0].grupo})
              </div>
              <p className="text-sm font-medium text-slate-800">
                {reportesPendientes[0].mensajeDelegado}
              </p>
            </div>
          </div>

          <button
            onClick={() => setTabActiva('mensajes')}
            className="inline-flex items-center gap-1.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition"
          >
            Revisar y decidir <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Cabecera y Filtro */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Resumen y Calendario por Curso • Grupo A</h2>
          <p className="text-xs text-slate-500">
            Los días bloqueados por Coordinación aparecen marcados y no pueden seleccionarse.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={cursoFiltro}
            onChange={(e) => setCursoFiltro(e.target.value)}
            className="border border-slate-300 bg-white rounded-lg px-3 py-2 text-xs font-bold text-slate-700"
          >
            <option value="TODOS">Todos los cursos del Grupo A</option>
            <option value="IHC">IHC · Interacción Humano Computador</option>
            <option value="OyM">OyM · Organización y Métodos</option>
          </select>

          <button
            onClick={() => setTabActiva('registrar')}
            className="inline-flex items-center gap-1.5 bg-[#1a2b4c] hover:bg-slate-800 text-white text-xs font-bold px-3.5 py-2 rounded-lg"
          >
            <Plus className="w-3.5 h-3.5" /> Nueva actividad (Dijkstra)
          </button>

          <button
            onClick={() => setTabActiva('encuesta_urgente')}
            className="inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold px-3.5 py-2 rounded-lg"
          >
            <ClipboardList className="w-3.5 h-3.5" /> Nueva encuesta urgente
          </button>
        </div>
      </div>

      {/* Calendario Visual Semanal con Bloqueo de Feriados */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-800">
            Calendario Semanal Crítico (Semana 11 • 2do Parcial UNSA)
          </h3>
          <span className="text-[11px] text-slate-500">Haz clic en un día hábil para programar con Dijkstra</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {DIAS_SEMANA_11.map((dia) => {
            const feriado = feriados.find((f) => f.fecha === dia.fecha);
            const actsDia = actsFiltradas.filter((a) => a.fecha === dia.fecha);

            return (
              <div
                key={dia.fecha}
                onClick={() => {
                  if (!feriado) {
                    irADijkstraConActividad({
                      curso: cursoFiltro === 'TODOS' ? 'IHC' : cursoFiltro,
                      fecha: dia.fecha
                    });
                  }
                }}
                className={`rounded-xl border p-3 min-h-[135px] flex flex-col justify-between transition ${
                  feriado
                    ? 'bg-rose-50/80 border-rose-300 cursor-not-allowed opacity-90'
                    : 'bg-slate-50/60 border-slate-200 hover:border-blue-400 hover:bg-blue-50/30 cursor-pointer'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-slate-200/70 pb-1.5 mb-2">
                    <span className="text-xs font-bold text-slate-800">{dia.label}</span>
                    {feriado && <CalendarOff className="w-3.5 h-3.5 text-rose-600" />}
                  </div>

                  {feriado ? (
                    <div className="bg-rose-100 text-rose-800 text-[11px] font-bold p-2 rounded-lg leading-snug">
                      No laborable: {feriado.motivo}
                    </div>
                  ) : actsDia.length > 0 ? (
                    <div className="space-y-1.5">
                      {actsDia.map((a) => (
                        <div
                          key={a.id}
                          className="bg-white border border-slate-200 rounded p-1.5 text-[11px] shadow-2xs"
                        >
                          <div className="font-bold text-[#162749]">{a.cursoSigla} • P{a.peso}</div>
                          <div className="text-slate-600 truncate">{a.titulo}</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-[11px] text-emerald-700 font-medium pt-2">
                      Día libre • Disponible
                    </div>
                  )}
                </div>

                {!feriado && (
                  <div className="text-[10px] font-bold text-blue-700 pt-2 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Evaluar con Dijkstra
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Tabla detallada con botón directo a Dijkstra */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-200 font-bold text-sm text-slate-800">
          Actividades programadas en los cronogramas de tus estudiantes ({actsFiltradas.length})
        </div>
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
            <tr>
              <th className="py-2.5 px-4">Fecha</th>
              <th className="py-2.5 px-4">Curso</th>
              <th className="py-2.5 px-4">Actividad</th>
              <th className="py-2.5 px-4">Peso</th>
              <th className="py-2.5 px-4">Nivel del día</th>
              <th className="py-2.5 px-4 text-right">Optimizar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {actsFiltradas.map((act) => (
              <tr key={act.id}>
                <td className="py-2.5 px-4 font-semibold">{act.dia}</td>
                <td className="py-2.5 px-4 font-bold text-[#162749]">{act.cursoSigla}</td>
                <td className="py-2.5 px-4">{act.titulo}</td>
                <td className="py-2.5 px-4 font-mono font-bold">{act.peso}</td>
                <td className="py-2.5 px-4">
                  <SemaforoBadge porcentaje={act.fecha === '2026-11-11' ? 98 : act.fecha === '2026-11-26' ? 80 : 30} />
                </td>
                <td className="py-2.5 px-4 text-right">
                  <button
                    onClick={() =>
                      irADijkstraConActividad({
                        curso: act.cursoSigla,
                        titulo: act.titulo,
                        tipo: act.tipo,
                        peso: act.peso,
                        fecha: act.fecha
                      })
                    }
                    className="text-xs font-bold text-blue-700 hover:underline"
                  >
                    Aplicar Dijkstra →
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}