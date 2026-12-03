import { useState } from 'react';
import { useAcademic } from '../../context/AcademicContext';
import { Send, CheckCircle2, Lock, FileText } from 'lucide-react';

export default function GestionReportes() {
  const { votosEstudiantes, enviarReporteAlDocente, reportesDelegado } = useAcademic();
  const [diaSugerido, setDiaSugerido] = useState('2026-11-13');
  const [simulacionMasiva, setSimulacionMasiva] = useState(false);

  // Votos reales registrados en la app para IHC
  const votosIHC = votosEstudiantes.filter((v) => v.cursoSigla === 'IHC');

  // Si se activa la simulación de lote (ej. 12/35 votos) o los votos en vivo (4/5)
  const totalParticipantes = simulacionMasiva ? 35 : Math.max(5, votosIHC.length);
  const votosCriticos = simulacionMasiva
    ? 12
    : votosIHC.filter((v) => v.valoracion >= 4).length;

  const promedio = simulacionMasiva
    ? '4.3'
    : votosIHC.length
    ? (votosIHC.reduce((acc, v) => acc + v.valoracion, 0) / votosIHC.length).toFixed(1)
    : '0.0';

  const pctSobrecarga = totalParticipantes
    ? Math.round((votosCriticos / totalParticipantes) * 100)
    : 0;

  // Contar votos por día alternativo cercano
  const conteoDias = votosIHC.reduce((acc, v) => {
    if (v.diaAlternativoLabel) {
      acc[v.diaAlternativoLabel] = (acc[v.diaAlternativoLabel] || 0) + 1;
    }
    return acc;
  }, {});

  const diaLabelSeleccionado =
    diaSugerido === '2026-11-12'
      ? 'Jue 12/11'
      : diaSugerido === '2026-11-13'
      ? 'Vie 13/11'
      : 'Lun 16/11';

  // Resumen ejecutivo autogenerado por el sistema (No editable)
  const resumenAutogenerado = `${pctSobrecarga}% del salón (${votosCriticos}/${totalParticipantes} votos, prom. ${promedio}/5) reporta sobrecarga en IHC · Examen Parcial 2 (Mié 11/11). Fecha alternativa sugerida: ${diaLabelSeleccionado}.`;

  const enviado = reportesDelegado.some((r) => r.cursoSigla === 'IHC');

  const handleEnviar = () => {
    enviarReporteAlDocente({
      cursoSigla: 'IHC',
      grupo: 'A',
      actividadTitulo: 'Examen parcial 2 (Mié 11/11)',
      promedio: Number(promedio),
      porcentajeSobrecarga: pctSobrecarga,
      totalVotos: totalParticipantes,
      fechaSugeridaDelegado: diaSugerido,
      diaSugeridoLabel: diaLabelSeleccionado,
      mensajeDelegado: resumenAutogenerado
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Consolidado del Salón • Delegado Grupo A</h2>
          <p className="text-sm text-slate-500">
            El sistema consolida automáticamente los votos recibidos y genera un resumen objetivo para el docente.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSimulacionMasiva((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-lg border transition ${
            simulacionMasiva
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          {simulacionMasiva ? 'Vista lote 35 alumnos (ACTIVA)' : 'Simular lote completo (12/35 votos)'}
        </button>
      </div>

      {/* Tarjetas KPI */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <div className="text-xs text-slate-500">Promedio de carga percibida</div>
          <div className="text-2xl font-black text-slate-800 mt-1">{promedio} / 5.0</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <div className="text-xs text-slate-500">Estudiantes en nivel alto (4 o 5)</div>
          <div className="text-2xl font-black text-red-600 mt-1">
            {pctSobrecarga}% ({votosCriticos}/{totalParticipantes} votos)
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <div className="text-xs text-slate-500">Curso con mayor cruce</div>
          <div className="text-lg font-bold text-[#162749] mt-1">IHC · Examen Parcial 2</div>
        </div>
      </div>

      {/* Formulario de Envío con Resumen Bloqueado */}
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

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-4">
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Fecha alternativa consensuada
            </label>
            <select
              value={diaSugerido}
              onChange={(e) => setDiaSugerido(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white font-semibold"
            >
              <option value="2026-11-12">Jueves 12/11 (+1 día hábil)</option>
              <option value="2026-11-13">Viernes 13/11 (Recomendada)</option>
              <option value="2026-11-16">Lunes 16/11</option>
            </select>
          </div>

          <div className="md:col-span-8">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-1">
              <Lock className="w-3 h-3 text-slate-400" /> Resumen ejecutivo autogenerado (Solo lectura)
            </label>
            <div className="w-full bg-slate-100 border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-700 font-medium select-none">
              {resumenAutogenerado}
            </div>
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
            <CheckCircle2 className="w-4 h-4" /> Reporte enviado con el conteo oficial ({votosCriticos}/{totalParticipantes} votos). Cambia el rol arriba a "Docente" para aprobarlo.
          </p>
        )}
      </div>
    </div>
  );
}