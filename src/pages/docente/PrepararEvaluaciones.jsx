import { useState, useEffect, useRef } from 'react';
import { useAcademic } from '../../context/AcademicContext';
import { MATRICULAS_POR_CURSO_GRUPO } from '../../data/mockData';
import { calcularRecomendacionDijkstra } from '../../utils/dijkstraEngine';
import SemaforoBadge from '../../components/SemaforoBadge';
import {
  Sparkles,
  Check,
  MessageSquare,
  Code2,
  CalendarOff,
  FlaskConical,
  TrendingDown,
  GitBranch
} from 'lucide-react';

function generarVentanaDiasHabiles(fechaBaseIso) {
  const base = new Date(`${fechaBaseIso}T12:00:00`);
  const diasSemana = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const ventana = [];

  for (let offset = -2; offset <= 3; offset++) {
    const d = new Date(base);
    d.setDate(base.getDate() + offset);
    if (d.getDay() === 0) continue;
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
  const [historialDecisiones, setHistorialDecisiones] = useState([]);
  const alertTimeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (alertTimeoutRef.current) {
        clearTimeout(alertTimeoutRef.current);
      }
    };
  }, []);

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

  const feriadoSeleccionado = feriados.find((f) => f.fecha === fechaTentativa);

  const claveMatricula = `${cursoSel}-${grupoSel}`;
  const estudiantesCurso = MATRICULAS_POR_CURSO_GRUPO[claveMatricula] || [];

  const ejecutarDijkstra = (overrideParams = null) => {
    const c = overrideParams?.curso || cursoSel;
    const g = overrideParams?.grupo || grupoSel;
    const p = overrideParams?.peso ?? peso;
    const f = overrideParams?.fecha || fechaTentativa;
    const ests = MATRICULAS_POR_CURSO_GRUPO[`${c}-${g}`] || estudiantesCurso;

    const ventanaDias = generarVentanaDiasHabiles(f);

    const res = calcularRecomendacionDijkstra({
      fechaTentativa: f,
      pesoNuevo: Number(p),
      estudiantesCurso: ests,
      actividades,
      feriados: feriados.map((fer) => fer.fecha),
      diasHabilesVentana: ventanaDias
    });

    setRecomendaciones(res);
    if (res.length > 0) setFechaElegida(res[0].fecha);
  };

  const probarEscenario = (esc) => {
    setCursoSel(esc.curso);
    setGrupoSel(esc.grupo);
    setTitulo(esc.titulo);
    setTipo(esc.tipo);
    setPeso(esc.peso);
    setFechaTentativa(esc.fecha);
    ejecutarDijkstra(esc);
  };

  const confirmarActividad = () => {
    const opt = recomendaciones.find((r) => r.fecha === fechaElegida);
    if (!opt) return;

    const candidataTentativa =
      recomendaciones.find((r) => r.fecha === fechaTentativa || r.esTentativa) ||
      recomendaciones[recomendaciones.length - 1];

    const nuevaDecision = {
      id: `${Date.now()}-${cursoSel}-${grupoSel}`,
      cursoSigla: cursoSel,
      grupo: grupoSel,
      titulo,
      tipo,
      peso: Number(peso),
      fechaTentativa,
      fechaConfirmada: opt.fecha,
      diaConfirmadoLabel: opt.diaNombre,
      totalAlumnos: estudiantesCurso.length,
      costoElegido: opt.costoTotal,
      costoTentativo: candidataTentativa?.costoTotal ?? opt.costoTotal,
      sobrecargaElegida: opt.pctSobrecargados,
      sobrecargaTentativa: candidataTentativa?.pctSobrecargados ?? opt.pctSobrecargados,
      cargaGrupoElegida: opt.cargaGrupoResultante,
      cargaGrupoTentativa: candidataTentativa?.cargaGrupoResultante ?? opt.cargaGrupoResultante,
      grafoSnapshot: recomendaciones.map((n) => ({
        fecha: n.fecha,
        diaNombre: n.diaNombre,
        costoTotal: n.costoTotal,
        pctSobrecargados: n.pctSobrecargados,
        pctMedia: n.pctMedia,
        pctBaja: n.pctBaja,
        esOptima: n.fecha === recomendaciones[0]?.fecha,
        esElegida: n.fecha === opt.fecha,
        esTentativa: n.fecha === fechaTentativa || Boolean(n.esTentativa)
      }))
    };

    agregarActividad({
      cursoSigla: cursoSel,
      grupo: grupoSel,
      ciclo: 'IV',
      semana: 12,
      fecha: opt.fecha,
      dia: opt.diaNombre,
      titulo,
      tipo,
      peso: Number(peso),
      estudiantes: estudiantesCurso
    });

    setHistorialDecisiones((prev) => [nuevaDecision, ...prev]);
    setRecomendaciones([]);

    if (alertTimeoutRef.current) {
      clearTimeout(alertTimeoutRef.current);
    }
    alertTimeoutRef.current = setTimeout(() => {
      alert(
        `Actividad "${titulo}" registrada el ${opt.diaNombre} para ${cursoSel} - Grupo ${grupoSel} (${estudiantesCurso.length} alumnos).`
      );
    }, 0);
  };

  return (
    <div className="space-y-6">
      {/* Banco de Pruebas Rápidas del Algoritmo (4 Cursos x Grupos A/B) */}
      <div className="bg-slate-900 text-slate-100 rounded-xl p-4 border border-slate-700 space-y-2.5">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-400">
          <FlaskConical className="w-4 h-4" /> Simulador de Escenarios Dijkstra (40 alumnos · Grupos A y B)
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() =>
              probarEscenario({
                curso: 'IHC',
                grupo: 'A',
                titulo: 'Práctica UX (26 alumnos Grp A)',
                tipo: 'Práctica',
                peso: 4,
                fecha: '2026-11-18'
              })
            }
            className="bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-semibold px-3 py-1.5 rounded-lg"
          >
            1. Probar IHC · Grp A (Peso 4)
          </button>
          <button
            type="button"
            onClick={() =>
              probarEscenario({
                curso: 'OyM',
                grupo: 'B',
                titulo: 'Control BPMN (20 alumnos Grp B)',
                tipo: 'Práctica',
                peso: 5,
                fecha: '2026-11-19'
              })
            }
            className="bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-semibold px-3 py-1.5 rounded-lg"
          >
            2. Probar OyM · Grp B (Peso 5)
          </button>
          <button
            type="button"
            onClick={() =>
              probarEscenario({
                curso: 'AC',
                grupo: 'B',
                titulo: 'Lab Microcontroladores (14 alumnos Grp B)',
                tipo: 'Práctica',
                peso: 4,
                fecha: '2026-11-19'
              })
            }
            className="bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-semibold px-3 py-1.5 rounded-lg"
          >
            3. Probar AC · Grp B (Peso 4)
          </button>
          <button
            type="button"
            onClick={() =>
              probarEscenario({
                curso: 'EMAT',
                grupo: 'A',
                titulo: 'Examen Parcial Reprogramado (28 alumnos Grp A)',
                tipo: 'Examen',
                peso: 5,
                fecha: '2026-11-11'
              })
            }
            className="bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-semibold px-3 py-1.5 rounded-lg"
          >
            4. Probar EMAT · Grp A en Feriado 11/11
          </button>
        </div>
      </div>

      {/* Reporte del Delegado */}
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
                type="button"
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
                type="button"
                onClick={() => responderReporteDelegado(rep.id, 'rechazado')}
                className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold px-3 py-2 rounded-lg"
              >
                Mantener fecha
              </button>
            </div>
          ) : (
            <span className="text-xs font-bold uppercase px-3 py-1 rounded bg-white border border-slate-200 text-slate-700">
              Estado: {rep.estado}
            </span>
          )}
        </div>
      ))}

      {/* Formulario de Registro */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Registrar actividad y recomendación de fecha</h2>
          <p className="text-xs text-slate-500">
            Analizando individualmente a los <strong>{estudiantesCurso.length} estudiantes</strong> matriculados en{' '}
            <strong>{cursoSel} · Grupo {grupoSel}</strong> (con sus cruces reales en Grupo A y B).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Curso y Grupo</label>
            <div className="flex gap-1.5">
              <select
                value={cursoSel}
                onChange={(e) => {
                  setCursoSel(e.target.value);
                  setRecomendaciones([]);
                }}
                className="w-full border border-slate-300 rounded-lg px-2.5 py-2 text-sm bg-white"
              >
                <option value="IHC">IHC · Interacción H-C</option>
                <option value="OyM">OyM · Org. y Métodos</option>
                <option value="AC">AC · Arq. Computadoras</option>
                <option value="EMAT">EMAT · Estadística Mat.</option>
              </select>
              <select
                value={grupoSel}
                onChange={(e) => {
                  setGrupoSel(e.target.value);
                  setRecomendaciones([]);
                }}
                className="border border-slate-300 rounded-lg px-2.5 py-2 text-sm font-bold bg-white"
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
              className="w-full border border-slate-300 rounded-lg px-2.5 py-2 text-sm bg-white"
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

        {feriadoSeleccionado && (
          <div className="bg-rose-50 border-2 border-rose-400 rounded-xl p-3.5 text-xs text-rose-900 flex items-start gap-3">
            <CalendarOff className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-extrabold uppercase block text-rose-700">
                Fecha no laborable establecida por Coordinación UNSA (No hay clases)
              </span>
              El día <strong>{fechaTentativa}</strong> está bloqueado por{' '}
              <strong>"{feriadoSeleccionado.motivo}"</strong>. Dijkstra excluirá esta fecha automáticamente.
            </div>
          </div>
        )}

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
          type="button"
          onClick={() => ejecutarDijkstra()}
          className="inline-flex items-center gap-2 bg-[#162749] hover:bg-slate-800 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition"
        >
          <Sparkles className="w-4 h-4 text-amber-300" /> Calcular recomendación de días
        </button>
      </div>

      {/* Cuadro de Recomendaciones con Distribución % de Alumnos */}
      {recomendaciones.length > 0 && (
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-800 text-sm">
              Días recomendados según carga individual ({cursoSel} - Grupo {grupoSel} • {estudiantesCurso.length} alumnos)
            </h3>
            <span className="text-xs text-slate-500">Ordenado de menor a mayor impacto</span>
          </div>

          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500">
                <th className="py-2">Elegir</th>
                <th className="py-2">Día</th>
                <th className="py-2">Carga promedio salón</th>
                <th className="py-2">Distribución de los {estudiantesCurso.length} alumnos</th>
                <th className="py-2">Índice Dijkstra</th>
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
                  <td className="py-3">
                    <input
                      type="radio"
                      checked={fechaElegida === rec.fecha}
                      onChange={() => setFechaElegida(rec.fecha)}
                    />
                  </td>
                  <td className="py-3 font-bold text-slate-800">{rec.diaNombre}</td>
                  <td className="py-3">
                    <SemaforoBadge porcentaje={rec.cargaGrupoResultante} />
                  </td>
                  <td className="py-3 space-y-1.5 min-w-[240px]">
                    <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden flex">
                      <div style={{ width: `${rec.pctSobrecargados}%` }} className="bg-rose-500" />
                      <div style={{ width: `${rec.pctMedia}%` }} className="bg-amber-400" />
                      <div style={{ width: `${rec.pctBaja}%` }} className="bg-emerald-500" />
                    </div>
                    <div className="flex flex-wrap gap-2 text-[11px]">
                      <span className="font-bold text-rose-700">
                        Alta: {rec.pctSobrecargados}% ({rec.nSobrecargados})
                      </span>
                      <span className="font-semibold text-amber-700">
                        Media: {rec.pctMedia}% ({rec.nCargaMedia})
                      </span>
                      <span className="font-semibold text-emerald-700">
                        Baja: {rec.pctBaja}% ({rec.nCargaBaja})
                      </span>
                    </div>
                    {rec.resumenCruces && (
                      <div className="text-[10px] text-slate-500">{rec.resumenCruces}</div>
                    )}
                  </td>
                  <td className="py-3 font-mono text-xs text-slate-600">{rec.costoTotal}</td>
                  <td className="py-3">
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
              type="button"
              onClick={confirmarActividad}
              className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2 rounded-lg"
            >
              <Check className="w-4 h-4" /> Confirmar fecha seleccionada
            </button>
          </div>

          {modoDesarrollador && (
            <div className="mt-4 p-4 bg-slate-900 text-slate-100 rounded-xl border border-indigo-500 space-y-3">
              <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold uppercase">
                <Code2 className="w-4 h-4" /> Modo Desarrollador: Grafo en capas DAG y costos de aristas Dijkstra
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
                    <div className="text-[10px] text-slate-400">
                      Alta: {n.pctSobrecargados}% · Media: {n.pctMedia}% · Baja: {n.pctBaja}%
                    </div>
                  </div>
                ))}
                <span>→</span>
                <div className="px-3 py-2 rounded-full bg-indigo-600 font-bold">Fin (F)</div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Modo Desarrollador: Grafo y Justificación de Mejora por Cada Decisión Tomada */}
      {modoDesarrollador && historialDecisiones.length > 0 && (
        <div className="bg-slate-950 text-slate-100 p-5 rounded-xl border border-emerald-500/50 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-emerald-300 text-xs font-extrabold uppercase tracking-wider">
              <GitBranch className="w-4 h-4" /> Auditoría de Decisiones Tomadas (Grafo DAG y Mejora vs. Fecha Tentativa)
            </div>
            <span className="text-[11px] text-slate-400">
              {historialDecisiones.length} {historialDecisiones.length === 1 ? 'decisión registrada' : 'decisiones registradas'}
            </span>
          </div>

          <div className="space-y-4">
            {historialDecisiones.map((dec) => {
              const deltaCosto = Number((dec.costoTentativo - dec.costoElegido).toFixed(2));
              const deltaSobrecarga = Number((dec.sobrecargaTentativa - dec.sobrecargaElegida).toFixed(1));
              const mejoraPositiva = deltaCosto > 0 || deltaSobrecarga > 0;

              return (
                <div
                  key={dec.id}
                  className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-700">
                          {dec.cursoSigla} · Grp {dec.grupo}
                        </span>
                        <span className="font-bold text-sm text-white">{dec.titulo}</span>
                        <span className="text-[11px] text-slate-400">
                          ({dec.tipo} · Peso {dec.peso} · {dec.totalAlumnos} alumnos)
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mt-1">
                        Tentativa: <strong className="text-amber-300">{dec.fechaTentativa}</strong> → Confirmada:{' '}
                        <strong className="text-emerald-300">{dec.diaConfirmadoLabel} ({dec.fechaConfirmada})</strong>
                      </p>
                    </div>

                    <div className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs shrink-0">
                      <div className="flex items-center gap-1.5 font-bold text-emerald-300">
                        <TrendingDown className="w-3.5 h-3.5" />
                        {mejoraPositiva
                          ? 'Justificación de mejora con Dijkstra'
                          : 'Se mantuvo el menor costo disponible'}
                      </div>
                      <div className="text-slate-300 mt-1 space-y-0.5">
                        <div>
                          Costo arista: <span className="font-mono">{dec.costoTentativo}</span> →{' '}
                          <span className="font-mono text-emerald-300 font-bold">{dec.costoElegido}</span>{' '}
                          {deltaCosto !== 0 && (
                            <span className={deltaCosto > 0 ? 'text-emerald-400 font-semibold' : 'text-amber-300'}>
                              ({deltaCosto > 0 ? `-${deltaCosto} costo` : `+${Math.abs(deltaCosto)} costo`})
                            </span>
                          )}
                        </div>
                        <div>
                          Sobrecarga alta: <span className="font-mono">{dec.sobrecargaTentativa}%</span> →{' '}
                          <span className="font-mono text-emerald-300 font-bold">{dec.sobrecargaElegida}%</span>{' '}
                          {deltaSobrecarga !== 0 && (
                            <span className={deltaSobrecarga > 0 ? 'text-emerald-400 font-semibold' : 'text-amber-300'}>
                              ({deltaSobrecarga > 0 ? `-${deltaSobrecarga}% alumnos` : `+${Math.abs(deltaSobrecarga)}% alumnos`})
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Grafo DAG de esa decisión específica */}
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Grafo de candidatos evaluados en esta decisión
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <div className="px-2.5 py-1.5 rounded-full bg-indigo-600 font-bold text-[11px]">
                        Origen (O)
                      </div>
                      <span className="text-slate-500">→</span>
                      {dec.grafoSnapshot.map((nodo) => (
                        <div
                          key={nodo.fecha}
                          className={`p-2 rounded-lg border min-w-[130px] ${
                            nodo.esElegida
                              ? 'border-emerald-400 bg-emerald-950/70 text-emerald-100 ring-1 ring-emerald-400'
                              : nodo.esTentativa
                              ? 'border-amber-500/70 bg-amber-950/30 text-amber-100'
                              : 'border-slate-700 bg-slate-800/80 text-slate-200'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="font-bold">{nodo.diaNombre}</span>
                            {nodo.esElegida && (
                              <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-emerald-500 text-slate-950">
                                Elegida
                              </span>
                            )}
                            {!nodo.esElegida && nodo.esTentativa && (
                              <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300">
                                Tentativa
                              </span>
                            )}
                          </div>
                          <div className="font-mono text-[11px] mt-0.5">Costo: {nodo.costoTotal}</div>
                          <div className="text-[10px] text-slate-400">
                            Alta {nodo.pctSobrecargados}% · Med {nodo.pctMedia}% · Baj {nodo.pctBaja}%
                          </div>
                        </div>
                      ))}
                      <span className="text-slate-500">→</span>
                      <div className="px-2.5 py-1.5 rounded-full bg-indigo-600 font-bold text-[11px]">
                        Fin (F)
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}