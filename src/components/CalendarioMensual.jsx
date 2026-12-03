import { useState } from 'react';
import { useAcademic } from '../context/AcademicContext';
import { ChevronLeft, ChevronRight, CalendarOff, Sparkles } from 'lucide-react';

const COLORES_CURSO = {
  IHC: 'bg-teal-600 text-white',
  OyM: 'bg-amber-700 text-white',
  EST: 'bg-rose-600 text-white',
  AC: 'bg-indigo-600 text-white',
  ADA: 'bg-blue-600 text-white',
  ING: 'bg-slate-600 text-white'
};

export default function CalendarioMensual({ soloLectura = false }) {
  const { actividades, feriados, irADijkstraConActividad } = useAcademic();
  const [mesIndex, setMesIndex] = useState(10); // 10 = Noviembre 2026
  const [diaSeleccionado, setDiaSeleccionado] = useState('2026-11-11');

  const meses = [
    { num: 8, nombre: 'Septiembre 2026', dias: 30, primerDia: 2 },
    { num: 9, nombre: 'Octubre 2026', dias: 31, primerDia: 4 },
    { num: 10, nombre: 'Noviembre 2026', dias: 30, primerDia: 0 }, // 1 Nov 2026 es Domingo
    { num: 11, nombre: 'Diciembre 2026', dias: 31, primerDia: 2 }
  ];

  const mesActual = meses.find((m) => m.num === mesIndex) || meses[2];
  const mesStr = String(mesActual.num + 1).padStart(2, '0');

  // Construir celdas (Lunes = 0 ... Domingo = 6)
  const offsetLunes = mesActual.primerDia === 0 ? 6 : mesActual.primerDia - 1;
  const celdas = [];
  for (let i = 0; i < offsetLunes; i++) celdas.push(null);
  for (let d = 1; d <= mesActual.dias; d++) {
    const diaStr = String(d).padStart(2, '0');
    celdas.push({ dia: d, fechaIso: `2026-${mesStr}-${diaStr}` });
  }

  const actsDiaSel = actividades.filter((a) => a.fecha === diaSeleccionado && a.grupo === 'A');
  const feriadoDiaSel = feriados.find((f) => f.fecha === diaSeleccionado);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Cronograma general</h2>
          <p className="text-xs text-slate-500">
            Fechas establecidas de exámenes y evaluaciones del Grupo A. El número indica el peso (1–5).
          </p>
        </div>

        {/* Leyenda de colores por curso */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-600">
          {Object.entries(COLORES_CURSO).map(([sigla, clase]) => (
            <span key={sigla} className="flex items-center gap-1.5">
              <span className={`w-2.5 h-2.5 rounded-xs ${clase.split(' ')[0]}`}></span>
              {sigla}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        {/* Cuadrícula Mensual (3 columnas) */}
        <div className="lg:col-span-3 bg-white rounded-xl border border-slate-200 p-4 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                disabled={mesIndex <= 8}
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
            <span className="text-[11px] text-slate-400">Haz clic en un día para ver detalle</span>
          </div>

          <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-bold text-slate-500 pb-1">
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
              if (!celda) {
                return <div key={`empty-${idx}`} className="min-h-[96px] bg-slate-50/40 rounded-lg" />;
              }

              const esDomingo = idx % 7 === 6;
              const feriado = feriados.find((f) => f.fecha === celda.fechaIso);
              const acts = actividades.filter((a) => a.fecha === celda.fechaIso && a.grupo === 'A');
              const seleccionado = diaSeleccionado === celda.fechaIso;

              return (
                <div
                  key={celda.fechaIso}
                  onClick={() => setDiaSeleccionado(celda.fechaIso)}
                  className={`min-h-[96px] p-1.5 rounded-lg border text-left cursor-pointer transition flex flex-col justify-between ${
                    seleccionado
                      ? 'border-amber-500 ring-2 ring-amber-200 bg-amber-50/20'
                      : feriado || esDomingo
                      ? 'bg-slate-100/90 border-slate-200 text-slate-400'
                      : 'bg-white border-slate-200 hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold ${seleccionado ? 'text-amber-700' : 'text-slate-700'}`}>
                      {celda.dia}
                    </span>
                    {feriado && <CalendarOff className="w-3 h-3 text-rose-500" />}
                  </div>

                  {feriado ? (
                    <div className="text-[10px] font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded px-1 py-0.5 leading-tight mt-1">
                      {feriado.motivo}
                    </div>
                  ) : (
                    <div className="space-y-1 mt-1">
                      {acts.map((a) => (
                        <div
                          key={a.id}
                          className={`text-[10px] font-semibold px-1.5 py-0.5 rounded truncate flex items-center gap-1 ${
                            COLORES_CURSO[a.cursoSigla] || 'bg-slate-700 text-white'
                          }`}
                          title={`${a.cursoSigla} · ${a.titulo} (Peso ${a.peso})`}
                        >
                          <span className="bg-black/25 px-1 rounded text-[9px] font-black">{a.peso}</span>
                          <span className="truncate">{a.cursoSigla} · {a.titulo}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Panel Lateral de Detalle del Día Seleccionado (1 columna) */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="border-b border-slate-100 pb-2">
              <div className="text-[11px] font-bold uppercase text-slate-400">Detalle del día</div>
              <div className="text-base font-black text-slate-800">{diaSeleccionado}</div>
            </div>

            {feriadoDiaSel ? (
              <div className="bg-rose-50 border border-rose-200 rounded-lg p-3 text-xs text-rose-800 space-y-1">
                <div className="font-bold">Día No Laborable UNSA</div>
                <div>{feriadoDiaSel.motivo} ({feriadoDiaSel.tipo || 'Feriado'})</div>
              </div>
            ) : actsDiaSel.length === 0 ? (
              <p className="text-xs text-slate-500">No hay evaluaciones programadas en esta fecha.</p>
            ) : (
              <div className="space-y-2">
                {actsDiaSel.map((a) => (
                  <div key={a.id} className="p-2.5 rounded-lg border border-slate-200 bg-slate-50 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-[#162749]">{a.cursoSigla}</span>
                      <span className="text-[10px] font-bold bg-slate-200 px-1.5 py-0.5 rounded">
                        Peso {a.peso}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-slate-800">{a.titulo}</div>
                    {!soloLectura && (
                      <button
                        onClick={() =>
                          irADijkstraConActividad({
                            curso: a.cursoSigla,
                            titulo: a.titulo,
                            tipo: a.tipo,
                            peso: a.peso,
                            fecha: a.fecha
                          })
                        }
                        className="text-[11px] font-bold text-blue-700 hover:underline pt-1 inline-block"
                      >
                        Reprogramar con Dijkstra →
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {!soloLectura && !feriadoDiaSel && (
            <button
              onClick={() => irADijkstraConActividad({ fecha: diaSeleccionado })}
              className="w-full inline-flex items-center justify-center gap-1.5 bg-[#162749] hover:bg-slate-800 text-white text-xs font-bold py-2.5 rounded-lg"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Programar en este día
            </button>
          )}
        </div>
      </div>
    </div>
  );
}