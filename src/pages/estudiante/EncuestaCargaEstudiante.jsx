import { useState } from 'react';
import { useAcademic } from '../../context/AcademicContext';
import VotacionSabado from './VotacionSabado';
import { CheckCircle2, Lock } from 'lucide-react';

export default function EncuestaCargaEstudiante() {
  const {
    sesionActiva,
    hoySimulado = '2026-11-04',
    encuestas = [],
    votosEstudiantes = [],
    registrarVotoEstudiante
  } = useAcademic();

  const estId = sesionActiva?.estudianteId || 'E02';

  const [filtroEstado, setFiltroEstado] = useState('abiertas');
  const [cursoFiltro, setCursoFiltro] = useState('TODOS');
  const [valoraciones, setValoraciones] = useState({});
  const [diasAlt, setDiasAlt] = useState({});
  const [motivos, setMotivos] = useState({});

  const obtenerEstadoReal = (enc) => {
    if (enc.estado === 'Cerrada') return 'cerrada';
    if (enc.cierre && hoySimulado > enc.cierre) return 'cerrada';
    if (enc.apertura && hoySimulado < enc.apertura) return 'proxima';
    return 'abierta';
  };

  const encuestasConEstado = encuestas
    .filter((enc) => cursoFiltro === 'TODOS' || enc.cursoSigla === cursoFiltro)
    .map((enc) => ({ ...enc, estadoReal: obtenerEstadoReal(enc) }));

  const conteo = {
    todas: encuestasConEstado.length,
    abiertas: encuestasConEstado.filter((e) => e.estadoReal === 'abierta').length,
    proximas: encuestasConEstado.filter((e) => e.estadoReal === 'proxima').length,
    cerradas: encuestasConEstado.filter((e) => e.estadoReal === 'cerrada').length
  };

  const encuestasFiltradas = encuestasConEstado.filter((enc) => {
    if (filtroEstado === 'todas') return true;
    return enc.estadoReal === filtroEstado.slice(0, -1); // abiertas->abierta, proximas->proxima, cerradas->cerrada
  });

  const handleVotar = (enc) => {
    const yaVoto = votosEstudiantes.find(
      (v) => v.actividadId === enc.id && v.estudiante === estId
    );
    registrarVotoEstudiante({
      actividadId: enc.id,
      cursoSigla: enc.cursoSigla,
      grupo: enc.grupo,
      estudiante: estId,
      valoracion: Number(valoraciones[enc.id] ?? yaVoto?.valoracion ?? 4),
      diaAlternativoLabel: diasAlt[enc.id] ?? yaVoto?.diaAlternativoLabel ?? 'Vie 13/11',
      motivo: motivos[enc.id] ?? yaVoto?.motivo ?? 'Sobrecarga académica reportada',
      fechaRespuesta: hoySimulado
    });
  };

  return (
    <div className="space-y-6">
      {/* Encuesta de cierre de semana pasada hacia Dirección */}
      <VotacionSabado />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800">Encuestas de carga</h2>
          <p className="text-xs text-slate-500">
            Responde considerando tus pendientes en <strong>todos</strong> tus cursos. Puedes editar tu voto mientras no pase la fecha límite ({hoySimulado}).
          </p>
        </div>

        <select
          value={cursoFiltro}
          onChange={(e) => setCursoFiltro(e.target.value)}
          className="border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold bg-white text-slate-700"
        >
          <option value="TODOS">Todos mis cursos (IHC, OyM, AC, EMAT)</option>
          <option value="IHC">IHC · Interacción H-C</option>
          <option value="OyM">OyM · Organización y Métodos</option>
          <option value="AC">AC · Arquitectura de Computadoras</option>
          <option value="EMAT">EMAT · Estadística Matemática</option>
        </select>
      </div>

      {/* Pestañas */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'todas', label: `Todas (${conteo.todas})` },
          { id: 'abiertas', label: `Abiertas (${conteo.abiertas})` },
          { id: 'proximas', label: `Próximas (${conteo.proximas})` },
          { id: 'cerradas', label: `Cerradas (${conteo.cerradas})` }
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFiltroEstado(tab.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${
              filtroEstado === tab.id
                ? 'bg-amber-600 text-white border-amber-600'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tarjetas */}
      {encuestasFiltradas.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-xs text-slate-500">
          No hay encuestas en esta categoría.
        </div>
      ) : (
        <div className="space-y-4">
          {encuestasFiltradas.map((enc) => {
            const yaVoto = votosEstudiantes.find(
              (v) => v.actividadId === enc.id && v.estudiante === estId
            );
            const esCerrada = enc.estadoReal === 'cerrada';
            const esProxima = enc.estadoReal === 'proxima';
            const bloqueada = esCerrada || esProxima;

            const valActual = Number(valoraciones[enc.id] ?? yaVoto?.valoracion ?? 3);
            const diaActual = diasAlt[enc.id] ?? yaVoto?.diaAlternativoLabel ?? 'Vie 13/11';
            const motActual = motivos[enc.id] ?? yaVoto?.motivo ?? '';

            return (
              <div
                key={enc.id}
                className={`rounded-xl border p-5 space-y-4 transition ${
                  esCerrada
                    ? 'bg-slate-50 border-slate-300 opacity-90'
                    : 'bg-white border-amber-300 shadow-sm'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm text-slate-900">
                      {enc.cursoSigla} • {enc.titulo}
                    </span>
                    {esCerrada ? (
                      <span className="bg-slate-200 text-slate-700 text-[11px] font-bold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
                        <Lock className="w-3 h-3" /> Cerrada
                      </span>
                    ) : esProxima ? (
                      <span className="bg-blue-100 text-blue-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                        Próxima
                      </span>
                    ) : (
                      <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                        Abierta
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-slate-500">
                    {esCerrada ? `Cerró el ${enc.cierre}` : `Cierra: ${enc.cierre}`}
                  </span>
                </div>

                {/* Si está cerrada, ocultamos los inputs editables y mostramos solo el resumen */}
                {esCerrada ? (
                  <div className="text-xs text-slate-600 bg-white border border-slate-200 rounded-lg p-3 flex items-center gap-2">
                    <Lock className="w-4 h-4 text-slate-500 shrink-0" />
                    <span>
                      {yaVoto
                        ? `Encuesta cerrada. Tu voto registrado fue: Carga ${yaVoto.valoracion}/5 • Día sugerido: ${yaVoto.diaAlternativoLabel}${yaVoto.motivo ? ` ("${yaVoto.motivo}")` : ''}.`
                        : 'Encuesta cerrada. No se registró participación antes de la fecha límite.'}
                    </span>
                  </div>
                ) : (
                  <>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-700">
                        1. {enc.preguntaPrincipal}
                      </label>
                      <div className="flex flex-wrap items-center gap-2">
                        {[1, 2, 3, 4, 5].map((num) => (
                          <button
                            key={num}
                            type="button"
                            disabled={bloqueada}
                            onClick={() => setValoraciones({ ...valoraciones, [enc.id]: num })}
                            className={`w-10 h-10 rounded-lg font-extrabold text-xs border transition ${
                              valActual === num
                                ? 'bg-amber-500 text-white border-amber-500'
                                : 'bg-white text-slate-700 border-slate-300 hover:border-amber-400'
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                        <span className="text-[11px] text-slate-400 ml-1">1 = muy baja • 5 = muy alta</span>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-700">
                        2. Vota por un día alternativo cercano (máx. +3 días hábiles delimitados por el docente):
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {[
                          { label: 'Jue 12/11', full: 'Jue 12/11 (2026-11-12)' },
                          { label: 'Vie 13/11', full: 'Vie 13/11 (2026-11-13)' },
                          { label: 'Sáb 14/11', full: 'Sáb 14/11 (2026-11-14)' }
                        ].map((op) => (
                          <button
                            key={op.label}
                            type="button"
                            disabled={bloqueada}
                            onClick={() => setDiasAlt({ ...diasAlt, [enc.id]: op.label })}
                            className={`px-3.5 py-2 rounded-lg text-xs font-bold border transition ${
                              diaActual === op.label
                                ? 'bg-[#162749] text-white border-[#162749]'
                                : 'bg-white text-slate-700 border-slate-300 hover:border-slate-500'
                            }`}
                          >
                            {op.full}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-700">
                        3. Motivo o cruce detectado (opcional)
                      </label>
                      <input
                        type="text"
                        disabled={bloqueada}
                        placeholder="Sobrecarga académica reportada"
                        value={motActual}
                        onChange={(e) => setMotivos({ ...motivos, [enc.id]: e.target.value })}
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 text-xs bg-white"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handleVotar(enc)}
                        className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition"
                      >
                        {yaVoto ? 'Actualizar valoración y voto' : 'Enviar valoración y voto de fecha'}
                      </button>

                      {yaVoto && (
                        <span className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          Participación registrada: Carga {yaVoto.valoracion}/5 • Propuesta: {yaVoto.diaAlternativoLabel}
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}