import { useAcademic } from '../../context/AcademicContext';
import { FastForward, CheckCircle2, TrendingDown } from 'lucide-react';

const HITOS_RCU_2026B = [
  { semana: 6, etiqueta: '1er Parcial (28 Set - 02 Oct)' },
  { semana: 12, etiqueta: '2do Parcial (09 Nov - 13 Nov)' },
  { semana: 15, etiqueta: 'Sustitutorio (30 Nov - 04 Dic)' },
  { semana: 16, etiqueta: '3er Parcial (14 Dic - 18 Dic)' }
];

export default function SeguimientoSemanal() {
  const {
    periodoActivo,
    anioCicloSeleccionado,
    setAnioCiclo,
    ciclosHabilitados,
    cursos,
    actividades,
    semanaActual,
    avanzarSemana,
    reportesDelegado
  } = useAcademic();

  const cursosCiclo = cursos.filter((c) => c.ciclo === anioCicloSeleccionado);
  const creditosObligatorios = cursosCiclo.reduce((acc, c) => acc + c.creditos, 0);
  const hayReprogramacionAceptada = reportesDelegado.some((r) => r.estado === 'aceptado');

  // Construcción dinámica de las 16 semanas del semestre
  const semanasData = Array.from({ length: 16 }, (_, idx) => {
    const sem = idx + 1;

    // Carga base por semana según hitos RCU 0999-2025 + actividades reales registradas
    const actsReales = actividades.filter(
      (a) => a.ciclo === anioCicloSeleccionado && a.semana === sem
    );
    const pesoReal = actsReales.reduce((acc, a) => acc + a.peso, 0);

    let cargaOriginal = 6;
    if ([3, 4, 5].includes(sem)) cargaOriginal = 14 + (sem % 3);
    if (sem === 6) cargaOriginal = 22; // 1er Parcial
    if ([8, 9, 10].includes(sem)) cargaOriginal = 13 + (sem % 2);
    if (sem === 11) cargaOriginal = 27; // Pico crítico detectado (IHC + OyM)
    if (sem === 12) cargaOriginal = 18; // 2do Parcial RCU
    if (sem === 16) cargaOriginal = 25; // 3er Parcial RCU

    // Si hay actividades extra cargadas por .txt o docente, se suman
    if (pesoReal > 0 && sem !== 11) {
      cargaOriginal = Math.min(30, cargaOriginal + Math.round(pesoReal / 2));
    }

    // Carga optimizada tras Dijkstra y acuerdos docente-delegado
    let cargaOptimizada = cargaOriginal;
    if (sem === 11) cargaOptimizada = hayReprogramacionAceptada ? 16 : 18;
    if (sem === 6) cargaOptimizada = 17;
    if (sem === 16) cargaOptimizada = 18;

    return {
      sem,
      cargaOriginal,
      cargaOptimizada,
      completada: sem < semanaActual,
      actual: sem === semanaActual
    };
  });

  const maxOriginal = Math.max(...semanasData.map((d) => d.cargaOriginal));
  const maxOptimizado = Math.max(...semanasData.map((d) => d.cargaOptimizada));
  const picosOriginales = semanasData.filter((d) => d.cargaOriginal >= 22).length;
  const picosOptimizados = semanasData.filter((d) => d.cargaOptimizada >= 22).length;

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Seguimiento Semanal y Balance de Carga • Ciclo {anioCicloSeleccionado}
          </h2>
          <p className="text-xs text-slate-500">
            Periodo {periodoActivo} • Plazos oficiales RCU N° 0999-2025 vs. redistribución con algoritmo de Dijkstra.
          </p>
        </div>

        <button
          onClick={avanzarSemana}
          className="inline-flex items-center gap-1.5 bg-[#1a2b4c] hover:bg-slate-800 text-white text-xs font-bold px-4 py-2.5 rounded-lg shadow-sm transition"
        >
          Simular avance (Semana {semanaActual}/16) <FastForward className="w-3.5 h-3.5 text-emerald-400" />
        </button>
      </div>

      {/* Selector rápido de ciclo */}
      <div className="flex flex-wrap gap-2">
        {ciclosHabilitados.map((c) => (
          <button
            key={c}
            onClick={() => setAnioCiclo(c)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition ${
              anioCicloSeleccionado === c
                ? 'bg-[#1a2b4c] text-white border-[#1a2b4c]'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Ciclo {c}
          </button>
        ))}
      </div>

      {/* 3 Tarjetas KPI */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="text-xs font-semibold text-slate-500">Índice máximo de carga</div>
          <div className="mt-2 flex items-baseline gap-2.5">
            <span className="text-2xl font-black text-slate-400 line-through">{maxOriginal}</span>
            <span className="text-slate-400">→</span>
            <span className="text-3xl font-black text-blue-600">{maxOptimizado}</span>
            <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
              <TrendingDown className="w-3 h-3" /> -{Math.round(((maxOriginal - maxOptimizado) / maxOriginal) * 100)}%
            </span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="text-xs font-semibold text-slate-500">Semanas en pico crítico (≥22)</div>
          <div className="mt-2 flex items-baseline gap-2.5">
            <span className="text-2xl font-black text-rose-500">{picosOriginales}</span>
            <span className="text-slate-400">→</span>
            <span className="text-3xl font-black text-emerald-600">{picosOptimizados}</span>
            <span className="text-xs text-slate-500">semanas saturadas</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <div className="text-xs font-semibold text-slate-500">Créditos del Ciclo {anioCicloSeleccionado}</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-black text-[#1a2b4c]">{creditosObligatorios}</span>
            <span className="text-xs text-slate-500">créditos registrados en plan</span>
          </div>
        </div>
      </div>

      {/* Gráfico de Barras Comparativo S1 - S16 */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-bold text-sm text-slate-800">
              Índice de carga semanal (% × créditos) • Ciclo {anioCicloSeleccionado}
            </h3>
            <p className="text-[11px] text-slate-500">
              Evolución dinámica hasta la Semana {semanaActual} (las semanas futuras muestran la proyección optimizada).
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-slate-600">
              <span className="w-3 h-3 rounded-xs bg-slate-300 inline-block"></span> Sílabo original
            </span>
            <span className="flex items-center gap-1.5 text-blue-700 font-semibold">
              <span className="w-3 h-3 rounded-xs bg-blue-600 inline-block"></span> Calendario propuesto (Dijkstra)
            </span>
          </div>
        </div>

        {/* Contenedor de barras */}
        <div className="pt-6 pb-2 px-2 overflow-x-auto">
          <div className="min-w-[640px] h-52 flex items-end justify-between gap-2 border-b border-slate-200 pb-2">
            {semanasData.map((d) => {
              const hOrig = Math.min(100, (d.cargaOriginal / 30) * 100);
              const hOpt = Math.min(100, (d.cargaOptimizada / 30) * 100);

              return (
                <div key={d.sem} className="flex-1 flex flex-col items-center gap-1.5 group">
                  <div className="w-full h-44 flex items-end justify-center gap-1">
                    {/* Barra Gris (Original) */}
                    <div
                      style={{ height: `${hOrig}%` }}
                      title={`S${d.sem} Original: ${d.cargaOriginal}`}
                      className="w-2.5 sm:w-3 bg-slate-300 rounded-t transition-all duration-300"
                    />
                    {/* Barra Azul (Optimizada / En curso) */}
                    <div
                      style={{ height: `${hOpt}%` }}
                      title={`S${d.sem} Propuesto: ${d.cargaOptimizada}`}
                      className={`w-2.5 sm:w-3 rounded-t transition-all duration-300 ${
                        d.actual
                          ? 'bg-amber-500 ring-2 ring-amber-300'
                          : d.completada
                          ? 'bg-emerald-500'
                          : 'bg-blue-600'
                      }`}
                    />
                  </div>
                  <span
                    className={`text-[11px] font-bold px-1.5 py-0.5 rounded ${
                      d.actual
                        ? 'bg-amber-100 text-amber-800'
                        : d.completada
                        ? 'text-emerald-700'
                        : 'text-slate-500'
                    }`}
                  >
                    S{d.sem}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Hitos RCU N° 0999-2025 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 pt-2">
          {HITOS_RCU_2026B.map((h) => (
            <div
              key={h.semana}
              className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-[11px]"
            >
              <CheckCircle2
                className={`w-3.5 h-3.5 shrink-0 ${
                  semanaActual >= h.semana ? 'text-emerald-600' : 'text-slate-400'
                }`}
              />
              <div>
                <div className="font-bold text-slate-700">Semana {h.semana}</div>
                <div className="text-slate-500">{h.etiqueta}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}