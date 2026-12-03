import { useState } from 'react';
import { useAcademic } from '../../context/AcademicContext';
import SemaforoBadge from '../../components/SemaforoBadge';
import { ChevronLeft, ChevronRight, CalendarOff, CheckCircle2, Vote, Clock } from 'lucide-react';

const COLORES_CURSO = {
  IHC: 'bg-teal-600 text-white',
  OyM: 'bg-amber-700 text-white',
  EST: 'bg-rose-600 text-white',
  AC: 'bg-indigo-600 text-white',
  ADA: 'bg-blue-600 text-white'
};

function obtenerDiasAlternativosCercanos(fechaBaseIso, maxDias, feriadosIso) {
  const base = new Date(`${fechaBaseIso}T12:00:00`);
  const diasSemana = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const opciones = [];
  let cursor = new Date(base);

  while (opciones.length < maxDias) {
    cursor.setDate(cursor.getDate() + 1);
    if (cursor.getDay() === 0) continue;
    const iso = cursor.toISOString().split('T')[0];
    if (feriadosIso.includes(iso)) continue;

    const dd = String(cursor.getDate()).padStart(2, '0');
    const mm = String(cursor.getMonth() + 1).padStart(2, '0');
    opciones.push({
      fecha: iso,
      label: `${diasSemana[cursor.getDay()]} ${dd}/${mm}`
    });
  }
  return opciones;
}

// Subcomponente aislado para que cada encuesta tenga su propio estado independiente
function TarjetaEncuestaIndividual({ enc, actAsociada, opcionesDias, miVotoPrevio, estudianteId, onVotar }) {
  const [valoracionLocal, setValoracionLocal] = useState(miVotoPrevio?.valoracion || 4);
  const [diaLocal, setDiaLocal] = useState(
    miVotoPrevio?.fechaAlternativaVotada || opcionesDias[0]?.fecha || ''
  );
  const [motivoLocal, setMotivoLocal] = useState(miVotoPrevio?.motivo || '');

  const handleEnviar = () => {
    const opSel = opcionesDias.find((o) => o.fecha === diaLocal) || opcionesDias[0];
    onVotar({
      actividadId: enc.id, // clave única por encuesta para que no se crucen los votos
      cursoSigla: enc.cursoSigla,
      grupo: enc.grupo || 'A',
      estudiante: estudianteId,
      valoracion: valoracionLocal,
      fechaAlternativaVotada: opSel?.fecha,
      diaAlternativoLabel: opSel?.label,
      motivo: motivoLocal.trim() || 'Sobrecarga académica reportada',
      fechaRespuesta: new Date().toLocaleDateString('es-PE')
    });
  };

  return (
    <div className="bg-white rounded-xl border-2 border-amber-300 shadow-xs p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="font-black text-sm text-[#162749]">{enc.cursoSigla}</span>
          <span className="text-sm font-bold text-slate-800">• {enc.titulo}</span>
          <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
            {enc.estado}
          </span>
        </div>
        <span className="text-xs text-slate-500">
          Actividad: <strong>{actAsociada.titulo} ({actAsociada.dia})</strong> • Cierra: {enc.cierre}
        </span>
      </div>

      {/* Pregunta 1: Nivel de carga 1-5 */}
      <div className="space-y-2">
        <label className="block text-xs font-bold text-slate-700">
          1. {enc.preguntaPrincipal}
        </label>
        <div className="flex flex-wrap items-center gap-2">
          {[1, 2, 3, 4, 5].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setValoracionLocal(num)}
              className={`w-11 h-11 rounded-xl font-black text-sm border transition ${
                valoracionLocal === num
                  ? 'bg-amber-500 text-white border-amber-600 shadow-sm scale-105'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              {num}
            </button>
          ))}
          <span className="text-xs text-slate-400 ml-2">1 = muy baja • 5 = muy alta</span>
        </div>
      </div>

      {/* Pregunta 2: Elección de día alternativo cercano */}
      <div className="space-y-2">
        <label className="block text-xs font-bold text-slate-700">
          2. Vota por un día alternativo cercano (máx. +{enc.maxDiasAlternativos || 3} días hábiles delimitados por el docente):
        </label>
        <div className="flex flex-wrap gap-2">
          {opcionesDias.map((op) => (
            <button
              key={op.fecha}
              type="button"
              onClick={() => setDiaLocal(op.fecha)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold border transition ${
                diaLocal === op.fecha
                  ? 'bg-[#162749] text-white border-[#162749]'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {op.label} ({op.fecha})
            </button>
          ))}
        </div>
      </div>

      {/* Comentario opcional */}
      <div>
        <label className="block text-xs font-bold text-slate-700 mb-1">
          3. Motivo o cruce detectado (opcional)
        </label>
        <input
          type="text"
          placeholder="Ej. Examen de OyM el mismo día y entrega de laboratorio"
          value={motivoLocal}
          onChange={(e) => setMotivoLocal(e.target.value)}
          className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={handleEnviar}
          className="inline-flex items-center gap-1.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold px-5 py-2.5 rounded-lg shadow-xs transition"
        >
          <Vote className="w-4 h-4" /> Enviar valoración y voto de fecha
        </button>

        {miVotoPrevio && (
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
            <CheckCircle2 className="w-4 h-4" /> Participación registrada: Carga {miVotoPrevio.valoracion}/5 • Propuesta: {miVotoPrevio.diaAlternativoLabel}
          </span>
        )}
      </div>
    </div>
  );
}

export default function MiCalendarioEstudiante() {
  const {
    sesionActiva,
    tabActiva,
    actividades,
    feriados,
    encuestas = [],
    votosEstudiantes,
    registrarVotoEstudiante
  } = useAcademic();

  const estudianteId = sesionActiva?.estudianteId || 'E02';
  const esDelegada = sesionActiva?.rol === 'delegado';

  const [cursoFiltro, setCursoFiltro] = useState('TODOS');
  const [cursoVotoFiltro, setCursoVotoFiltro] = useState('TODOS');
  const [estadoEncuestaFiltro, setEstadoEncuestaFiltro] = useState('Abiertas');
  const [mesIndex, setMesIndex] = useState(10);

  const misActividades = actividades.filter((a) => a.estudiantes?.includes(estudianteId));
  const misCursosUnicos = [...new Set(misActividades.map((a) => a.cursoSigla))];

  const proximasActividades = misActividades
    .filter((a) => cursoFiltro === 'TODOS' || a.cursoSigla === cursoFiltro)
    .sort((a, b) => a.fecha.localeCompare(b.fecha));

  // VISTA DE ENCUESTAS / VOTACIONES
  if (tabActiva === 'votacion') {
    // Clasificar encuestas según si el usuario ya participó o su estado
    const encuestasEnriquecidas = encuestas.map((enc) => {
      const votoUsuario = votosEstudiantes.find(
        (v) => (v.actividadId === enc.id || v.actividadId === enc.actividadId) && v.estudiante === estudianteId
      );
      const estadoReal = votoUsuario ? 'Cerradas' : enc.estado || 'Abiertas';
      return { ...enc, votoUsuario, estadoReal };
    });

    const porCurso = encuestasEnriquecidas.filter(
      (e) => cursoVotoFiltro === 'TODOS' || e.cursoSigla === cursoVotoFiltro
    );

    const contadores = {
      Todas: porCurso.length,
      Abiertas: porCurso.filter((e) => e.estadoReal === 'Abierta' || e.estadoReal === 'Abiertas').length,
      Próximas: porCurso.filter((e) => e.estadoReal === 'Próximas').length,
      Cerradas: porCurso.filter((e) => e.estadoReal === 'Cerradas').length
    };

    const encuestasVisibles = porCurso.filter((e) => {
      if (estadoEncuestaFiltro === 'Todas') return true;
      if (estadoEncuestaFiltro === 'Abiertas') return e.estadoReal === 'Abierta' || e.estadoReal === 'Abiertas';
      return e.estadoReal === estadoEncuestaFiltro;
    });

    const misParticipaciones = encuestasEnriquecidas.filter((e) => e.votoUsuario);

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Encuestas de carga{' '}
              {esDelegada && (
                <span className="text-xs bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full ml-1">
                  Votando como alumna matriculada
                </span>
              )}
            </h2>
            <p className="text-xs text-slate-500">
              Responde considerando tus pendientes en <strong>todos</strong> tus cursos. El sistema registra tu participación y voto de fecha cercana.
            </p>
          </div>

          <select
            value={cursoVotoFiltro}
            onChange={(e) => setCursoVotoFiltro(e.target.value)}
            className="border border-slate-300 bg-white rounded-lg px-3 py-2 text-xs font-bold text-slate-700"
          >
            <option value="TODOS">Todos mis cursos ({misCursosUnicos.join(', ')})</option>
            {misCursosUnicos.map((sigla) => (
              <option key={sigla} value={sigla}>Curso: {sigla}</option>
            ))}
          </select>
        </div>

        {/* Pestañas de filtro por estado (Todas, Abiertas, Próximas, Cerradas) */}
        <div className="flex flex-wrap items-center gap-2">
          {['Todas', 'Abiertas', 'Próximas', 'Cerradas'].map((tab) => (
            <button
              key={tab}
              onClick={() => setEstadoEncuestaFiltro(tab)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${
                estadoEncuestaFiltro === tab
                  ? 'bg-amber-600 text-white border-amber-600 shadow-2xs'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              {tab} ({contadores[tab]})
            </button>
          ))}
        </div>

        {/* Lista de encuestas filtradas */}
        {encuestasVisibles.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-6 text-xs text-slate-500">
            No hay encuestas en este filtro.
          </div>
        ) : (
          <div className="space-y-4">
            {encuestasVisibles.map((enc) => {
              const actAsociada = actividades.find((a) => a.id === enc.actividadId) || {
                id: enc.actividadId || 'act-1',
                titulo: 'Examen parcial 2',
                fecha: '2026-11-11',
                dia: 'Mié 11/11',
                peso: 5
              };

              const opcionesDias = obtenerDiasAlternativosCercanos(
                actAsociada.fecha,
                enc.maxDiasAlternativos || 3,
                feriados.map((f) => f.fecha)
              );

              return (
                <TarjetaEncuestaIndividual
                  key={enc.id}
                  enc={enc}
                  actAsociada={actAsociada}
                  opcionesDias={opcionesDias}
                  miVotoPrevio={enc.votoUsuario}
                  estudianteId={estudianteId}
                  onVotar={registrarVotoEstudiante}
                />
              );
            })}
          </div>
        )}

        {/* Tabla inferior: Mis participaciones */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="px-5 py-3.5 border-b border-slate-200 font-bold text-sm text-slate-800">
            Mis participaciones ({misParticipaciones.length})
          </div>
          {misParticipaciones.length === 0 ? (
            <div className="p-5 text-xs text-slate-500">Aún no has enviado respuestas en este periodo.</div>
          ) : (
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-4">Curso</th>
                  <th className="py-2.5 px-4">Encuesta</th>
                  <th className="py-2.5 px-4">Mi valoración / Día votado</th>
                  <th className="py-2.5 px-4">Fecha de respuesta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {misParticipaciones.map((p) => (
                  <tr key={p.id}>
                    <td className="py-2.5 px-4 font-bold text-[#162749]">{p.cursoSigla}</td>
                    <td className="py-2.5 px-4 font-medium text-slate-800">{p.titulo}</td>
                    <td className="py-2.5 px-4 text-xs font-bold text-emerald-700">
                      Carga {p.votoUsuario.valoracion}/5 • {p.votoUsuario.diaAlternativoLabel || 'Sin cambio'}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-500">
                      {p.votoUsuario.fechaRespuesta || '04/11/2026'}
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

  // VISTA 1: MI CRONOGRAMA INDIVIDUAL + LISTA LATERAL DE TRABAJOS CERCANOS
  const meses = [
    { num: 9, nombre: 'Octubre 2026', dias: 31, primerDia: 4 },
    { num: 10, nombre: 'Noviembre 2026', dias: 30, primerDia: 0 },
    { num: 11, nombre: 'Diciembre 2026', dias: 31, primerDia: 2 }
  ];
  const mesActual = meses.find((m) => m.num === mesIndex) || meses[1];
  const mesStr = String(mesActual.num + 1).padStart(2, '0');
  const offsetLunes = mesActual.primerDia === 0 ? 6 : mesActual.primerDia - 1;
  const celdas = [];
  for (let i = 0; i < offsetLunes; i++) celdas.push(null);
  for (let d = 1; d <= mesActual.dias; d++) {
    celdas.push({ dia: d, fechaIso: `2026-${mesStr}-${String(d).padStart(2, '0')}` });
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Mi cronograma individual{' '}
            {esDelegada && (
              <span className="text-xs bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full ml-1">
                Enlace con el docente • Delegada
              </span>
            )}
          </h2>
          <p className="text-xs text-slate-500">
            {sesionActiva?.nombre} • Cursos matriculados: <strong>{misCursosUnicos.join(', ')}</strong> (Grupo A).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500">Filtrar curso:</span>
          <select
            value={cursoFiltro}
            onChange={(e) => setCursoFiltro(e.target.value)}
            className="border border-slate-300 bg-white rounded-lg px-3 py-1.5 text-xs font-bold text-slate-700"
          >
            <option value="TODOS">Todos mis cursos ({misCursosUnicos.length})</option>
            {misCursosUnicos.map((sigla) => (
              <option key={sigla} value={sigla}>{sigla}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-4 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                disabled={mesIndex <= 9}
                onClick={() => setMesIndex((m) => m - 1)}
                className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-bold text-sm text-slate-800 min-w-[130px] text-center">
                {mesActual.nombre}
              </span>
              <button
                disabled={mesIndex >= 11}
                onClick={() => setMesIndex((m) => m + 1)}
                className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <span className="text-[11px] text-slate-400">Porcentaje diario respecto a umbral personal (K=10)</span>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-slate-500">
            <div>Lun</div>
            <div>Mar</div>
            <div>Mié</div>
            <div>Jue</div>
            <div>Vie</div>
            <div>Sáb</div>
            <div className="text-rose-500">Dom</div>
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {celdas.map((celda, idx) => {
              if (!celda) return <div key={`e-${idx}`} className="min-h-[88px] bg-slate-50/40 rounded-lg" />;

              const feriado = feriados.find((f) => f.fecha === celda.fechaIso);
              const actsDia = proximasActividades.filter((a) => a.fecha === celda.fechaIso);
              const pesoDia = actsDia.reduce((acc, a) => acc + a.peso, 0);
              const pctCarga = Math.min(100, Math.round((pesoDia / 10) * 100));

              return (
                <div
                  key={celda.fechaIso}
                  className={`min-h-[88px] p-1.5 rounded-lg border flex flex-col justify-between ${
                    feriado ? 'bg-rose-50/70 border-rose-200' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">{celda.dia}</span>
                    {pctCarga > 0 && (
                      <span
                        className={`text-[9px] font-black px-1.5 py-0.5 rounded ${
                          pctCarga >= 80
                            ? 'bg-rose-600 text-white'
                            : pctCarga >= 40
                            ? 'bg-amber-500 text-white'
                            : 'bg-emerald-600 text-white'
                        }`}
                      >
                        {pctCarga}%
                      </span>
                    )}
                  </div>

                  {feriado ? (
                    <div className="text-[9px] font-bold text-rose-700 leading-tight flex items-center gap-0.5">
                      <CalendarOff className="w-2.5 h-2.5 shrink-0" /> {feriado.motivo}
                    </div>
                  ) : (
                    <div className="space-y-1 mt-1">
                      {actsDia.map((a) => (
                        <div
                          key={a.id}
                          className={`text-[9px] font-semibold px-1 py-0.5 rounded truncate ${
                            COLORES_CURSO[a.cursoSigla] || 'bg-slate-700 text-white'
                          }`}
                          title={`${a.cursoSigla}: ${a.titulo}`}
                        >
                          {a.peso} {a.cursoSigla} · {a.titulo}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-4 shadow-xs flex flex-col justify-between space-y-3">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex items-center gap-1.5 font-bold text-sm text-slate-800">
                <Clock className="w-4 h-4 text-blue-600" /> Próximos trabajos y exámenes
              </div>
              <span className="text-[11px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                {proximasActividades.length}
              </span>
            </div>

            <div className="space-y-2.5 max-h-[430px] overflow-y-auto pr-1">
              {proximasActividades.map((act) => (
                <div
                  key={act.id}
                  className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-slate-50 transition space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#162749]">{act.cursoSigla}</span>
                    <span className="text-[11px] font-bold text-slate-500">{act.dia}</span>
                  </div>
                  <div className="text-xs font-bold text-slate-800">{act.titulo}</div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-slate-500">
                      {act.tipo} • Peso <strong>{act.peso}</strong>
                    </span>
                    <SemaforoBadge porcentaje={act.peso >= 5 ? 85 : act.peso >= 3 ? 45 : 25} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}