import { useAcademic } from '../../context/AcademicContext';
import { MessageSquare, CheckCircle2, XCircle, Sparkles, History } from 'lucide-react';

export default function ReportesDocente() {
  const {
    reportesDelegado,
    responderReporteDelegado,
    irADijkstraConActividad
  } = useAcademic();

  const pendientes = reportesDelegado.filter((r) => r.estado === 'enviado_docente');
  const historial = reportesDelegado.filter((r) => r.estado !== 'enviado_docente');

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-800">Reportes y Solicitudes del Delegado</h2>
        <p className="text-xs text-slate-500">
          Revisa las alertas de sobrecarga consolidadas por el delegado del salón. Si aceptas, la fecha se actualiza automáticamente para todo el grupo.
        </p>
      </div>

      {/* Bandeja de Pendientes */}
      <div className="space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
          Pendientes de respuesta ({pendientes.length})
        </h3>

        {pendientes.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-5 text-xs text-slate-500">
            No tienes reportes pendientes por responder en este momento.
          </div>
        ) : (
          pendientes.map((rep) => (
            <div
              key={rep.id}
              className="bg-amber-50 border-2 border-amber-300 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-amber-700" />
                  <span className="text-xs font-extrabold uppercase text-amber-900">
                    {rep.cursoSigla} · Grupo {rep.grupo} • {rep.actividadTitulo}
                  </span>
                  <span className="text-xs bg-amber-200 text-amber-900 px-2 py-0.5 rounded font-bold">
                    {rep.porcentajeSobrecarga}% sobrecargado (Prom: {rep.promedio}/5)
                  </span>
                </div>
                <p className="text-sm text-slate-800 font-medium">{rep.mensajeDelegado}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  onClick={() =>
                    responderReporteDelegado(
                      rep.id,
                      'aceptado',
                      rep.fechaSugeridaDelegado,
                      rep.diaSugeridoLabel
                    )
                  }
                  className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-2.5 rounded-lg"
                >
                  Aceptar cambio ({rep.diaSugeridoLabel})
                </button>

                <button
                  onClick={() =>
                    irADijkstraConActividad({
                      curso: rep.cursoSigla,
                      titulo: rep.actividadTitulo,
                      tipo: 'Examen',
                      peso: 5,
                      fecha: rep.fechaSugeridaDelegado
                    })
                  }
                  className="inline-flex items-center gap-1 bg-[#162749] hover:bg-slate-800 text-white text-xs font-bold px-3.5 py-2.5 rounded-lg"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Evaluar con Dijkstra
                </button>

                <button
                  onClick={() => responderReporteDelegado(rep.id, 'rechazado')}
                  className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-bold px-3.5 py-2.5 rounded-lg"
                >
                  Mantener fecha
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Historial de Reportes Resueltos */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center gap-2 font-bold text-sm text-slate-800">
          <History className="w-4 h-4 text-slate-500" /> Historial de decisiones sobre reportes ({historial.length})
        </div>

        {historial.length === 0 ? (
          <div className="p-5 text-xs text-slate-500">
            Aún no hay reportes en el historial. Cuando aceptes o mantengas una fecha arriba, quedará registrada aquí.
          </div>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-4">Curso / Grupo</th>
                <th className="py-2.5 px-4">Actividad reportada</th>
                <th className="py-2.5 px-4">Sobrecarga votada</th>
                <th className="py-2.5 px-4">Propuesta delegado</th>
                <th className="py-2.5 px-4">Decisión final</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {historial.map((h) => (
                <tr key={h.id}>
                  <td className="py-3 px-4 font-bold text-[#162749]">{h.cursoSigla} (Grp {h.grupo})</td>
                  <td className="py-3 px-4">{h.actividadTitulo}</td>
                  <td className="py-3 px-4 font-semibold">{h.porcentajeSobrecarga}% ({h.promedio}/5)</td>
                  <td className="py-3 px-4 font-semibold text-slate-700">{h.diaSugeridoLabel}</td>
                  <td className="py-3 px-4">
                    {h.estado === 'aceptado' ? (
                      <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold px-2.5 py-1 rounded-full">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Aceptado • Movido a {h.diaSugeridoLabel}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 border border-slate-300 text-xs font-bold px-2.5 py-1 rounded-full">
                        <XCircle className="w-3.5 h-3.5" /> Se mantuvo fecha original
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}