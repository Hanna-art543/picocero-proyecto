import { useAcademic } from '../../context/AcademicContext';
import SemaforoBadge from '../../components/SemaforoBadge';
import { BarChart3, AlertTriangle, Users, CheckCircle2 } from 'lucide-react';

export default function MonitoreoSobrecarga() {
  const {
    actividades,
    cursos,
    anioCicloSeleccionado,
    evaluacionesSemanaPasada = []
  } = useAcademic();

  const cursosCiclo = cursos.filter((c) => c.ciclo === anioCicloSeleccionado);
  const actsCiclo = actividades.filter((a) => a.ciclo === anioCicloSeleccionado);

  const diasAgrupados = actsCiclo.reduce((acc, act) => {
    if (!acc[act.fecha]) {
      acc[act.fecha] = {
        fecha: act.fecha,
        dia: act.dia,
        semana: act.semana,
        actividades: [],
        pesoTotal: 0
      };
    }
    acc[act.fecha].actividades.push(act);
    acc[act.fecha].pesoTotal += Number(act.peso || 0);
    return acc;
  }, {});

  const listaDias = Object.values(diasAgrupados).sort((a, b) => a.fecha.localeCompare(b.fecha));

  return (
    <div className="space-y-6">
      {/* Resumen superior */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-blue-50 text-blue-700">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500">Cursos monitoreados (Ciclo {anioCicloSeleccionado})</div>
            <div className="text-lg font-extrabold text-slate-800">{cursosCiclo.length} asignaturas</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-amber-50 text-amber-700">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500">Actividades registradas</div>
            <div className="text-lg font-extrabold text-slate-800">{actsCiclo.length} evaluaciones</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-indigo-50 text-indigo-700">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500">Encuestas de cierre recibidas</div>
            <div className="text-lg font-extrabold text-slate-800">{evaluacionesSemanaPasada.length} votos</div>
          </div>
        </div>
      </div>

      {/* Validación Post-Semana: Carga Planificada vs Percepción Real de Estudiantes */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-4">
        <div>
          <h3 className="font-bold text-sm text-slate-800">
            Validación Post-Semana: Carga Planificada vs. Carga Percibida por Estudiantes
          </h3>
          <p className="text-xs text-slate-500">
            Consolidado automático de las votaciones semanales enviadas por estudiantes y delegados al cierre de cada semana.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[9, 10, 11].map((sem) => {
            const votosSem = evaluacionesSemanaPasada.filter((e) => e.semana === sem);
            const promReal = votosSem.length
              ? (votosSem.reduce((a, b) => a + b.puntaje, 0) / votosSem.length).toFixed(1)
              : null;
            const pctReal = promReal ? Math.round((Number(promReal) / 5) * 100) : 0;
            const pctTeorico = sem === 9 ? 55 : sem === 10 ? 78 : 92;

            return (
              <div key={sem} className="border border-slate-200 rounded-xl p-3.5 space-y-2.5 bg-slate-50/50">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-xs text-slate-800">Semana {sem}</span>
                  <span className="text-[11px] text-slate-500">{votosSem.length} respuestas</span>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Carga teórica (Sílabos):</span>
                    <span className="font-bold text-slate-800">{pctTeorico}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div style={{ width: `${pctTeorico}%` }} className="h-full bg-slate-700" />
                  </div>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-indigo-700 font-semibold">Percepción real alumnos:</span>
                    <span className="font-bold text-indigo-700">
                      {promReal ? `${promReal}/5 (${pctReal}%)` : 'Sin cierre aún'}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-indigo-100 rounded-full overflow-hidden">
                    <div style={{ width: `${pctReal}%` }} className="h-full bg-indigo-600" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tabla de Picos de Carga por Fecha */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-sm text-slate-800">Concentración de evaluaciones por fecha</h3>
            <p className="text-xs text-slate-500">Detección de días críticos en el Ciclo {anioCicloSeleccionado}</p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
            <CheckCircle2 className="w-3.5 h-3.5" /> Umbral crítico K = 10 pts
          </span>
        </div>

        <table className="w-full text-sm text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-xs text-slate-500">
              <th className="py-2">Semana</th>
              <th className="py-2">Fecha</th>
              <th className="py-2">Evaluaciones programadas</th>
              <th className="py-2">Índice de carga</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {listaDias.map((d) => {
              const pct = Math.min(100, Math.round((d.pesoTotal / 10) * 100));
              return (
                <tr key={d.fecha} className="hover:bg-slate-50">
                  <td className="py-3 font-semibold text-slate-700">Sem. {d.semana}</td>
                  <td className="py-3 font-bold text-slate-800">{d.dia}</td>
                  <td className="py-3 space-y-1">
                    {d.actividades.map((a) => (
                      <div key={a.id} className="text-xs text-slate-700">
                        <span className="font-bold text-indigo-700">{a.cursoSigla} (Grp {a.grupo}):</span>{' '}
                        {a.titulo} <span className="text-slate-400">(Peso {a.peso})</span>
                      </div>
                    ))}
                  </td>
                  <td className="py-3">
                    <SemaforoBadge porcentaje={pct} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}