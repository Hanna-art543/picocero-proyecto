import { useState } from 'react';
import { useAcademic } from '../../context/AcademicContext';
import { CheckCircle2, BarChart3 } from 'lucide-react';

export default function VotacionSabado() {
  const {
    sesionActiva,
    semanaActual = 11,
    evaluacionesSemanaPasada = [],
    votarSemanaPasada
  } = useAcademic();

  const estId = sesionActiva?.estudianteId || 'E02';
  const semanaAnterior = Math.max(1, semanaActual - 1);

  const miVotoSemana = evaluacionesSemanaPasada.find(
    (e) => e.semana === semanaAnterior && e.estudiante === estId
  );

  const [puntajeSemana, setPuntajeSemana] = useState(miVotoSemana?.puntaje || 4);
  const [comentarioSemana, setComentarioSemana] = useState(miVotoSemana?.comentario || '');
  const [guardadoSemana, setGuardadoSemana] = useState(false);

  const votosSemana = evaluacionesSemanaPasada.filter((e) => e.semana === semanaAnterior);
  const promedioSemana = votosSemana.length
    ? (votosSemana.reduce((acc, v) => acc + v.puntaje, 0) / votosSemana.length).toFixed(1)
    : '0.0';

  const handleEnviarSemanaPasada = (e) => {
    e.preventDefault();
    votarSemanaPasada({
      semana: semanaAnterior,
      ciclo: 'IV',
      estudiante: estId,
      puntaje: puntajeSemana,
      comentario: comentarioSemana
    });
    setGuardadoSemana(true);
    setTimeout(() => setGuardadoSemana(false), 3000);
  };

  return (
    <form
      onSubmit={handleEnviarSemanaPasada}
      className="bg-white border border-indigo-200 rounded-xl p-5 shadow-sm space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700">
            Cierre Semanal • Reporte directo a Dirección EPIS
          </span>
          <h2 className="font-bold text-base text-slate-800">
            ¿Qué tan cargada estuvo realmente la Semana {semanaAnterior} (que ya pasó)?
          </h2>
          <p className="text-xs text-slate-500">
            Tu calificación se consolida automáticamente en los gráficos de monitoreo de Dirección.
          </p>
        </div>

        <div className="bg-indigo-50 border border-indigo-200 px-3 py-1.5 rounded-lg text-xs font-bold text-indigo-900 flex items-center gap-1.5">
          <BarChart3 className="w-4 h-4 text-indigo-600" />
          Prom. Salón Sem. {semanaAnterior}: {promedioSemana}/5 ({votosSemana.length} votos)
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <div className="md:col-span-5 flex gap-1.5">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPuntajeSemana(n)}
              className={`flex-1 py-2 rounded-lg text-xs font-bold border transition ${
                Number(puntajeSemana) === n
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              {n} {n === 1 ? 'Baja' : n === 5 ? 'Tope' : ''}
            </button>
          ))}
        </div>

        <div className="md:col-span-4">
          <input
            type="text"
            placeholder="Comentario breve para Dirección (opcional)"
            value={comentarioSemana}
            onChange={(e) => setComentarioSemana(e.target.value)}
            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs"
          />
        </div>

        <div className="md:col-span-3">
          <button
            type="submit"
            className="w-full bg-[#162749] hover:bg-slate-800 text-white text-xs font-semibold py-2 px-3 rounded-lg transition"
          >
            Enviar a Dirección
          </button>
        </div>
      </div>

      {guardadoSemana && (
        <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
          <CheckCircle2 className="w-4 h-4" /> Calificación de Semana {semanaAnterior} enviada a Dirección.
        </p>
      )}
    </form>
  );
}