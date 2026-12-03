import { useState } from 'react';
import { useAcademic } from '../../context/AcademicContext';
import SemaforoBadge from '../../components/SemaforoBadge';

export default function MiCalendarioEstudiante() {
  const { actividades, registrarVotoEstudiante } = useAcademic();
  const estudianteId = 'E02'; // Bruno Huamán
  const [valoracion, setValoracion] = useState(4);
  const [motivo, setMotivo] = useState('Se cruza con Examen 2 de OyM');
  const [votado, setVotado] = useState(false);

  // Filtrar solo actividades donde está matriculado este estudiante
  const misActividades = actividades.filter((a) => a.estudiantes.includes(estudianteId));

  // Agrupar carga personal por día
  const cargaPorDia = misActividades.reduce((acc, act) => {
    if (!acc[act.dia]) acc[act.dia] = { dia: act.dia, puntos: 0, items: [] };
    acc[act.dia].puntos += act.peso;
    acc[act.dia].items.push(act);
    return acc;
  }, {});

  const diasOrdenados = Object.values(cargaPorDia);

  const enviarMiVoto = () => {
    registrarVotoEstudiante({
      actividadId: 'act-1',
      cursoSigla: 'IHC',
      grupo: 'A',
      estudiante: estudianteId,
      valoracion: Number(valoracion),
      motivo
    });
    setVotado(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-800">Mi Cronograma Personal • Bruno Huamán (Grupo A)</h2>
        <p className="text-sm text-slate-500">
          Aquí ves únicamente tus cursos matriculados, tu nivel de carga diaria y tus encuestas abiertas.
        </p>
      </div>

      {/* Tarjetas de carga personal por día */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {diasOrdenados.map((d) => {
          const pct = Math.min(100, d.puntos * 10);
          return (
            <div key={d.dia} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-800 text-sm">{d.dia}</span>
                <SemaforoBadge porcentaje={pct} />
              </div>
              <div className="text-xs text-slate-500">Tu carga acumulada: {d.puntos} / 10 pts</div>
              <div className="space-y-1.5 pt-1 border-t border-slate-100">
                {d.items.map((item) => (
                  <div key={item.id} className="text-xs bg-slate-50 p-2 rounded border border-slate-100">
                    <span className="font-bold text-[#162749]">{item.cursoSigla}:</span> {item.titulo}{' '}
                    <span className="text-slate-400">(Peso {item.peso})</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Encuesta rápida de percepción */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-800">Encuesta abierta: IHC · Examen parcial 2 (Mié 11/11)</h3>
          <span className="text-xs bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full font-semibold">
            Tu voto va al consolidado del Delegado
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={valoracion}
            onChange={(e) => setValoracion(e.target.value)}
            className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
          >
            <option value={5}>5 - Carga muy alta (sobrecargado)</option>
            <option value={4}>4 - Carga alta</option>
            <option value={3}>3 - Carga moderada</option>
            <option value={2}>2 - Carga baja</option>
            <option value={1}>1 - Muy baja</option>
          </select>

          <input
            type="text"
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
            placeholder="¿Qué cursos se te cruzan?"
            className="flex-1 min-w-[220px] border border-slate-300 rounded-lg px-3 py-2 text-sm"
          />

          <button
            onClick={enviarMiVoto}
            className="bg-[#162749] hover:bg-slate-800 text-white text-sm font-semibold px-4 py-2 rounded-lg"
          >
            Registrar mi valoración
          </button>
        </div>

        {votado && (
          <p className="text-xs font-semibold text-emerald-700">
            ✓ Tu valoración fue registrada y sumada al reporte del Delegado de tu grupo.
          </p>
        )}
      </div>
    </div>
  );
}