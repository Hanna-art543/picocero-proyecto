import { useState } from 'react';
import { useAcademic } from '../../context/AcademicContext';
import { Send, CheckCircle2 } from 'lucide-react';

export default function GestionReportes() {
  const { votosEstudiantes, enviarReporteAlDocente, reportesDelegado } = useAcademic();
  const [diaSugerido, setDiaSugerido] = useState('2026-11-13');
  const [comentario, setComentario] = useState(
    '80% del salón (Grupo A) reporta cruce con Examen 2 de OyM el miércoles 11/11. Solicitamos reprogramar.'
  );

  const votosIHC = votosEstudiantes.filter((v) => v.cursoSigla === 'IHC');
  const promedio = votosIHC.length
    ? (votosIHC.reduce((acc, v) => acc + v.valoracion, 0) / votosIHC.length).toFixed(1)
    : 0;
  const altos = votosIHC.filter((v) => v.valoracion >= 4).length;
  const pctSobrecarga = votosIHC.length ? Math.round((altos / votosIHC.length) * 100) : 0;

  // Contar votos por día alternativo cercano elegido por los estudiantes
  const conteoDias = votosIHC.reduce((acc, v) => {
    if (v.diaAlternativoLabel) {
      acc[v.diaAlternativoLabel] = (acc[v.diaAlternativoLabel] || 0) + 1;
    }
    return acc;
  }, {});

  const enviado = reportesDelegado.some((r) => r.cursoSigla === 'IHC');

  const handleEnviar = () => {
    enviarReporteAlDocente({
      cursoSigla: 'IHC',
      grupo: 'A',
      actividadTitulo: 'Examen parcial 2 (Mié 11/11)',
      promedio: Number(promedio),
      porcentajeSobrecarga: pctSobrecarga,
      totalVotos: votosIHC.length,
      fechaSugeridaDelegado: diaSugerido,
      diaSugeridoLabel:
        diaSugerido === '2026-11-12'
          ? 'Jue 12/11'
          : diaSugerido === '2026-11-13'
          ? 'Vie 13/11'
          : 'Lun 16/11',
      mensajeDelegado: comentario
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-800">Consolidado del Salón • Delegado Grupo A</h2>
        <p className="text-sm text-slate-500">
          Resume la percepción de tus compañeros y envía un reporte ejecutivo al docente sin saturarlo de datos.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <div className="text-xs text-slate-500">Promedio de carga percibida</div>
          <div className="text-2xl font-black text-slate-800 mt-1">{promedio} / 5.0</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <div className="text-xs text-slate-500">Estudiantes en nivel alto (4 o 5)</div>
          <div className="text-2xl font-black text-red-600 mt-1">{pctSobrecarga}% ({altos}/{votosIHC.length})</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <div className="text-xs text-slate-500">Curso con mayor cruce</div>
          <div className="text-lg font-bold text-[#162749] mt-1">IHC · Examen Parcial 2</div>
        </div>
      </div>

      <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-4">
        <h3 className="font-bold text-sm text-slate-800">Enviar reporte simplificado al Docente (William Bornas)</h3>

        {Object.keys(conteoDias).length > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg px-3.5 py-2.5 text-xs text-blue-900">
            <strong>Días cercanos votados por el salón:</strong>{' '}
            {Object.entries(conteoDias)
              .map(([dia, cant]) => `${dia} (${cant} ${cant === 1 ? 'voto' : 'votos'})`)
              .join(' · ')}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Fecha alternativa consensuada</label>
            <select
              value={diaSugerido}
              onChange={(e) => setDiaSugerido(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white"
            >
              <option value="2026-11-12">Jueves 12/11 (+1 día hábil)</option>
              <option value="2026-11-13">Viernes 13/11 (Recomendada por el salón)</option>
              <option value="2026-11-16">Lunes 16/11</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Resumen ejecutivo</label>
            <input
              type="text"
              value={comentario}
              onChange={(e) => setComentario(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>
        </div>

        <button
          onClick={handleEnviar}
          className="inline-flex items-center gap-2 bg-[#162749] hover:bg-slate-800 text-white text-sm font-semibold px-4 py-2.5 rounded-lg"
        >
          <Send className="w-4 h-4" /> Enviar reporte simplificado al docente
        </button>

        {enviado && (
          <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" /> Reporte enviado. Cambia el rol arriba a "Docente" para aprobarlo.
          </p>
        )}
      </div>
    </div>
  );
}