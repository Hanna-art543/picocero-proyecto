import { useState, useEffect } from 'react';
import { useAcademic } from '../../context/AcademicContext';
import { calcularRecomendacionDijkstra } from '../../utils/dijkstraEngine';
import SemaforoBadge from '../../components/SemaforoBadge';
import { Sparkles, Check, MessageSquare, Code2, CalendarOff } from 'lucide-react';

function generarVentanaDiasHabiles(fechaBaseIso) {
  const base = new Date(`${fechaBaseIso}T12:00:00`);
  const diasSemana = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const ventana = [];

  for (let offset = -2; offset <= 3; offset++) {
    const d = new Date(base);
    d.setDate(base.getDate() + offset);
    if (d.getDay() === 0) continue; // Excluir domingos
    const iso = d.toISOString().split('T')[0];
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    ventana.push({
      fecha: iso,
      diaNombre: `${diasSemana[d.getDay()]} ${dd}/${mm}`,
      offset
    });
  }
  return ventana;
}

export default function PrepararEvaluaciones() {
  const {
    cursos,
    actividades,
    feriados,
    agregarActividad,
    reportesDelegado,
    responderReporteDelegado,
    modoDesarrollador,
    preseleccionDijkstra
  } = useAcademic();

  const [cursoSel, setCursoSel] = useState('IHC');
  const [grupoSel, setGrupoSel] = useState('A');
  const [titulo, setTitulo] = useState('Práctica calificada 2');
  const [tipo, setTipo] = useState('Práctica');
  const [peso, setPeso] = useState(4);
  const [fechaTentativa, setFechaTentativa] = useState('2026-11-18');
  const [recomendaciones, setRecomendaciones] = useState([]);
  const [fechaElegida, setFechaElegida] = useState('');

  // Si el docente hizo clic en un día del calendario o en "Aplicar Dijkstra →"
  useEffect(() => {
    if (preseleccionDijkstra) {
      if (preseleccionDijkstra.curso) setCursoSel(preseleccionDijkstra.curso);
      if (preseleccionDijkstra.titulo) setTitulo(preseleccionDijkstra.titulo);
      if (preseleccionDijkstra.tipo) setTipo(preseleccionDijkstra.tipo);
      if (preseleccionDijkstra.peso) setPeso(preseleccionDijkstra.peso);
      if (preseleccionDijkstra.fecha) setFechaTentativa(preseleccionDijkstra.fecha);
      setRecomendaciones([]);
    }
  }, [preseleccionDijkstra]);

  // Verificar en vivo si la fecha tentativa cae en feriado o suspensión UNSA
  const feriadoSeleccionado = feriados.find((f) => f.fecha === fechaTentativa);

  // Obtener solo los estudiantes matriculados en ese curso y grupo
  const cursoObj = cursos.find((c) => c.sigla === cursoSel);
  const asignacionGrupo = cursoObj?.asignaciones.find((a) => a.grupo === grupoSel);
  const estudiantesCurso = asignacionGrupo?.estudiantes || ['E01', 'E02', 'E03', 'E04', 'E05'];

  const ejecutarDijkstra = () => {
    const ventanaDias = generarVentanaDiasHabiles(fechaTentativa);

    const res = calcularRecomendacionDijkstra({
      fechaTentativa,
      pesoNuevo: Number(peso),
      estudiantesCurso,
      actividades,
      feriados: feriados.map((f) => f.fecha),
      diasHabilesVentana: ventanaDias
    });

    setRecomendaciones(res);
    if (res.length > 0) setFechaElegida(res[0].fecha);
  };

  const confirmarActividad = () => {
    const opt = recomendaciones.find((r) => r.fecha === fechaElegida);
    if (!opt) return;
    agregarActividad({
      cursoSigla: cursoSel,
      grupo: grupoSel,
      ciclo: 'IV',
      semana: 11,
      fecha: opt.fecha,
      dia: opt.diaNombre,
      titulo,
      tipo,
      peso: Number(peso),
      estudiantes: estudiantesCurso
    });
    setRecomendaciones([]);
    alert(`Actividad "${titulo}" registrada el ${opt.diaNombre} para ${cursoSel} - Grupo ${grupoSel}. Ya es visible para el delegado y los estudiantes.`);
  };

  return (
    <div className="space-y-6">
      {/* Reporte simplificado recibido del Delegado */}
      {reportesDelegado.map((rep) => (
        <div
          key={rep.id}
          className="bg-amber-50 border border-amber-300 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-amber-700" />
              <span className="text-xs font-bold uppercase text-amber-800">
                Reporte del Delegado • {rep.cursoSigla} (Grupo {rep.grupo})
              </span>
              <span className="text-xs bg-amber-200 text-amber-900 px-2 py-0.5 rounded font-semibold">
                {rep.porcentajeSobrecarga}% sobrecargado (Prom: {rep.promedio}/5)
              </span>
            </div>
            <p className="text-sm text-slate-800 font-medium">{rep.mensajeDelegado}</p>
          </div>

          {rep.estado === 'enviado_docente' ? (
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() =>
                  responderReporteDelegado(
                    rep.id,
                    'aceptado',
                    rep.fechaSugeridaDelegado,
                    rep.diaSugeridoLabel
                  )
                }
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3 py-2 rounded-lg"
              >
                Aceptar cambio ({rep.diaSugeridoLabel})
              </button>
              <button
                onClick={() => responderReporteDelegado(rep.id, 'rechazado')}
                className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold px-3 py-2 rounded-lg"
              >
                Mantener fecha
              </button>
            </div>
          ) : (
            <span className="text-xs font-bold uppercase px-3 py-1 rounded bg-white border border-slate-200 text-slate-700">
              Estado: {rep.estado} (Actualizado en cronograma del salón)
            </span>
          )}
        </div>
      ))}

      {/* Formulario de Registro */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Registrar actividad y recomendación de fecha</h2>
          <p className="text-xs text-slate-500">
            Analizando únicamente a los <strong>{estudiantesCurso.length} estudiantes</strong> matriculados en{' '}
            <strong>{cursoSel} · Grupo {grupoSel}</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Curso y Grupo</label>
            <div className="flex gap-1.5">
              <select
                value={cursoSel}
                onChange={(e) => setCursoSel(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-2.5 py-2 text-sm"
              >
                <option value="IHC">IHC</option>
                <option value="OyM">OyM</option>
              </select>
              <select
                value={grupoSel}
                onChange={(e) => setGrupoSel(e.target.value)}
                className="border border-slate-300 rounded-lg px-2.5 py-2 text-sm font-bold"
              >
                <option value="A">Grp A</option>
                <option value="B">Grp B</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Tipo</label>
            <select
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-2.5 py-2 text-sm"
            >
              <option value="Práctica">Práctica</option>
              <option value="Examen">Examen</option>
              <option value="Trabajo">Trabajo / Avance</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Nombre de la actividad</label>
            <input
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-2.5 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Fecha tentativa</label>
            <input
              type="date"
              value={fechaTentativa}
              onChange={(e) => {
                setFechaTentativa(e.target.value);
                setRecomendaciones([]);
              }}
              className={`w-full border rounded-lg px-2.5 py-2 text-sm ${
                feriadoSeleccionado ? 'border-rose-500 bg-rose-50 text-rose-900 font-bold' : 'border-slate-300'
              }`}
            />
          </div>
        </div>

        {/* Alerta inmediata si la fecha elegida es Feriado o Suspensión de Coordinación */}
        {feriadoSeleccionado && (
          <div className="bg-rose-50 border-2 border-rose-400 rounded-xl p-3.5 text-xs text-rose-900 flex items-start gap-3">
            <CalendarOff className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-extrabold uppercase block text-rose-700">
                Fecha no laborable establecida por Coordinación UNSA (No hay clases)
              </span>
              El día <strong>{fechaTentativa}</strong> está bloqueado por{' '}
              <strong>"{feriadoSeleccionado.motivo}"</strong> ({feriadoSeleccionado.tipo || 'Feriado'}). Pulsa{' '}
              <strong>Calcular recomendación de días</strong> para que Dijkstra te proponga días hábiles alternativos.
            </div>
          </div>
        )}

        {/* Selector de Peso 1-5 */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">
            Peso / Exigencia académica (1 = Muy baja, 5 = Muy alta)
          </label>
          <div className="grid grid-cols-5 gap-2">
            {[
              { val: 1, label: '1 · Muy baja', desc: 'Control breve' },
              { val: 2, label: '2 · Baja', desc: 'Tarea semanal' },
              { val: 3, label: '3 · Media', desc: 'Laboratorio' },
              { val: 4, label: '4 · Alta', desc: 'Práctica calif.' },
              { val: 5, label: '5 · Muy alta', desc: 'Examen parcial' }
            ].map((p) => (
              <button
                key={p.val}
                type="button"
                onClick={() => setPeso(p.val)}
                className={`p-2.5 rounded-lg border text-left transition ${
                  Number(peso) === p.val
                    ? 'bg-blue-50 border-blue-600 text-blue-900 ring-1 ring-blue-600'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="font-bold text-xs">{p.label}</div>
                <div className="text-[11px] text-slate-500">{p.desc}</div>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={ejecutarDijkstra}
          className="inline-flex items-center gap-2 bg-[#162749] hover:bg-slate-800 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition"
        >
          <Sparkles className="w-4 h-4 text-amber-300" /> Calcular recomendación de días
        </button>
      </div>

      {/* Cuadro de Recomendaciones */}
      {recomendaciones.length > 0 && (
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-800 text-sm">
              Días hábiles recomendados según disponibilidad de tus estudiantes ({cursoSel} - Grupo {grupoSel})
            </h3>
            <span className="text-xs text-slate-500">Feriados UNSA excluidos automáticamente</span>
          </div>

          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500">
                <th className="py-2">Seleccionar</th>
                <th className="py-2">Día</th>
                <th className="py-2">Carga resultante del grupo</th>
                <th className="py-2">Est. sobrecargados (&gt;K)</th>
                <th className="py-2">Índice costo</th>
                <th className="py-2">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recomendaciones.map((rec, idx) => (
                <tr
                  key={rec.fecha}
                  onClick={() => setFechaElegida(rec.fecha)}
                  className={`cursor-pointer transition ${
                    fechaElegida === rec.fecha ? 'bg-emerald-50/70' : 'hover:bg-slate-50'
                  }`}
                >
                  <td className="py-2.5">
                    <input
                      type="radio"
                      checked={fechaElegida === rec.fecha}
                      onChange={() => setFechaElegida(rec.fecha)}
                    />
                  </td>
                  <td className="py-2.5 font-bold text-slate-800">{rec.diaNombre}</td>
                  <td className="py-2.5">
                    <SemaforoBadge porcentaje={rec.cargaGrupoResultante} />
                  </td>
                  <td className="py-2.5 font-semibold text-slate-700">{rec.nSobrecargados}</td>
                  <td className="py-2.5 font-mono text-xs text-slate-600">{rec.costoTotal}</td>
                  <td className="py-2.5">
                    {idx === 0 && (
                      <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2 py-0.5 rounded">
                        ★ Recomendada
                      </span>
                    )}
                    {rec.esTentativa && (
                      <span className="ml-1 bg-slate-100 text-slate-600 text-xs px-2 py-0.5 rounded">
                        Fecha tentativa
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex justify-end">
            <button
              onClick={confirmarActividad}
              className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2 rounded-lg"
            >
              <Check className="w-4 h-4" /> Confirmar fecha seleccionada
            </button>
          </div>

          {/* Vista oculta: Solo visible si Modo Dev está en ON */}
          {modoDesarrollador && (
            <div className="mt-4 p-4 bg-slate-900 text-slate-100 rounded-xl border border-indigo-500 space-y-3">
              <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold uppercase">
                <Code2 className="w-4 h-4" /> Modo Desarrollador: Grafo en capas y costos de Dijkstra
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <div className="px-3 py-2 rounded-full bg-indigo-600 font-bold">Origen (O)</div>
                <span>→</span>
                {recomendaciones.map((n) => (
                  <div
                    key={n.fecha}
                    className={`p-2.5 rounded-lg border ${
                      n.fecha === recomendaciones[0].fecha
                        ? 'border-emerald-400 bg-emerald-950/60 text-emerald-200'
                        : 'border-slate-700 bg-slate-800'
                    }`}
                  >
                    <div className="font-bold">{n.diaNombre}</div>
                    <div>Costo arista: {n.costoTotal}</div>
                    <div className="text-[10px] text-slate-400">Sobrecargados: {n.nSobrecargados}</div>
                  </div>
                ))}
                <span>→</span>
                <div className="px-3 py-2 rounded-full bg-indigo-600 font-bold">Fin (F)</div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}