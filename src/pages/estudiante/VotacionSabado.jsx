import { useState } from 'react';
import { useAcademic } from '../../context/AcademicContext';
import { CheckCircle2, BarChart3 } from 'lucide-react';

export function BloqueCierreSemanaPasada() {
  const { sesionActiva, semanaActual, evaluacionesSemanaPasada = [], votarSemanaPasada } = useAcademic();
  const semanaAnterior = Math.max(1, semanaActual - 1);
  const estId = sesionActiva?.estudianteId || 'E01';

  const miVotoPrevio = evaluacionesSemanaPasada.find(
    (e) => e.semana === semanaAnterior && e.estudiante === estId
  );

  const [puntaje, setPuntaje] = useState(miVotoPrevio?.puntaje || 4);
  const [comentario, setComentario] = useState(miVotoPrevio?.comentario || '');
  const [guardado, setGuardado] = useState(false);

  const votosSemana = evaluacionesSemanaPasada.filter((e) => e.semana === semanaAnterior);
  const promedio = votosSemana.length
    ? (votosSemana.reduce((acc, v) => acc + v.puntaje, 0) / votosSemana.length).toFixed(1)
    : '0.0';

  const handleEnviar = (e) => {
    e.preventDefault();
    votarSemanaPasada({
      semana: semanaAnterior,
      ciclo: 'IV',
      estudiante: estId,
      puntaje,
      comentario
    });
    setGuardado(true);
    setTimeout(() => setGuardado(false), 3000);
  };

  return (
    <form
      onSubmit={handleEnviar}
      className="bg-indigo-50/70 border border-indigo-200 rounded-xl p-4 space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700">
            Retroalimentación Post-Semana • Directo a Coordinación EPIS
          </span>
          <h3 className="font-bold text-sm text-slate-800">
            ¿Qué tan cargada estuvo realmente la Semana {semanaAnterior} (que ya pasó)?
          </h3>
        </div>
        <div className="bg-white border border-indigo-200 px-3 py-1 rounded-lg text-xs font-bold text-indigo-900 flex items-center gap-1.5">
          <BarChart3 className="w-3.5 h-3.5 text-indigo-600" />
          Prom. Salón Sem. {semanaAnterior}: {promedio}/5 ({votosSemana.length} votos)
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <div className="md:col-span-5 flex gap-1.5">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPuntaje(n)}
              className={`flex-1 py-2 rounded-lg text-xs font-bold border transition ${
                Number(puntaje) === n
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
            placeholder="Comentario breve para Coordinación (opcional)"
            value={comentario}
            onChange={(e) => setComentario(e.target.value)}
            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs"
          />
        </div>

        <div className="md:col-span-3">
          <button
            type="submit"
            className="w-full bg-[#162749] hover:bg-slate-800 text-white text-xs font-semibold py-2 px-3 rounded-lg transition"
          >
            Enviar a Coordinación
          </button>
        </div>
      </div>

      {guardado && (
        <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5" /> Calificación de Semana {semanaAnterior} enviada a los gráficos de Coordinación.
        </p>
      )}
    </form>
  );
}