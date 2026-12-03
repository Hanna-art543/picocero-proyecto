import { useState } from 'react';
import { useAcademic } from '../context/AcademicContext';
import { ClipboardList, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function EncuestasCarga({ esUrgenteDocente = false }) {
  const { cursos, actividades, encuestas = [], crearEncuesta, votosEstudiantes } = useAcademic();

  const cursosGrupoA = cursos.filter((c) => c.ciclo === 'IV');
  const [cursoSigla, setCursoSigla] = useState('IHC');
  const [actividadId, setActividadId] = useState('act-1');
  const [titulo, setTitulo] = useState('');
  const [apertura, setApertura] = useState('2026-11-05');
  const [cierre, setCierre] = useState('2026-11-10');
  const [maxDiasAlternativos, setMaxDiasAlternativos] = useState(3);
  const [filtroCursoTabla, setFiltroCursoTabla] = useState('TODOS');
  const [pregunta, setPregunta] = useState(
    '¿Qué tan alta es tu carga académica en estos días, considerando tus pendientes en todos tus cursos? (1 = muy baja, 5 = muy alta)'
  );
  const [publicadaOk, setPublicadaOk] = useState(false);

  const actsCurso = actividades.filter((a) => a.cursoSigla === cursoSigla && a.grupo === 'A');

  const handlePublicar = (e) => {
    e.preventDefault();
    if (!titulo.trim()) return;
    crearEncuesta({
      cursoSigla,
      grupo: 'A',
      actividadId,
      titulo: titulo.trim(),
      creadoPor: esUrgenteDocente ? 'docente_urgente' : 'delegado',
      apertura,
      cierre,
      maxDiasAlternativos: Number(maxDiasAlternativos),
      preguntaPrincipal: pregunta
    });
    setTitulo('');
    setPublicadaOk(true);
    setTimeout(() => setPublicadaOk(false), 3500);
  };

  const encuestasFiltradas = encuestas.filter(
    (e) => filtroCursoTabla === 'TODOS' || e.cursoSigla === filtroCursoTabla
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-800">
          {esUrgenteDocente ? 'Encuesta de Carga Urgente (Docente)' : 'Gestión de Encuestas de Carga (Delegado)'}
        </h2>
        <p className="text-xs text-slate-500">
          Mecanismo 2 • Percepción de carga y votación de día cercano dentro del rango permitido por el docente.
        </p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs text-amber-900 flex items-center gap-2">
        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
        <span>
          La encuesta <strong>no ejecuta Dijkstra ni cambia fechas por sí sola</strong>. Recopila la carga (1–5) y el día alternativo preferido por el salón para respaldar la solicitud.
        </span>
      </div>

      {/* Formulario Nueva Encuesta */}
      <form
        onSubmit={handlePublicar}
        className="bg-white rounded-xl border border-amber-300 shadow-xs p-5 space-y-4"
      >
        <div className="text-sm font-bold text-slate-800">
          Nueva encuesta <span className="text-xs font-normal text-slate-500">• Delimitada por curso y ventana de días cercanos</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Curso (Grupo A)</label>
            <select
              value={cursoSigla}
              onChange={(e) => setCursoSigla(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white"
            >
              {cursosGrupoA.map((c) => (
                <option key={c.codigo} value={c.sigla}>
                  {c.sigla} · {c.nombre}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Actividad asociada</label>
            <select
              value={actividadId}
              onChange={(e) => setActividadId(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white"
            >
              <option value="">— Sin actividad asociada —</option>
              {actsCurso.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.titulo} ({a.dia})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Límite días alternativos (Docente)
            </label>
            <select
              value={maxDiasAlternativos}
              onChange={(e) => setMaxDiasAlternativos(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white font-semibold"
            >
              <option value={2}>Hasta +2 días hábiles cercanos</option>
              <option value={3}>Hasta +3 días hábiles cercanos</option>
              <option value={5}>Hasta +5 días hábiles (1 semana)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Título de la encuesta</label>
          <input
            type="text"
            placeholder="Ej. Consulta de cruce de exámenes en Semana 11"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Apertura</label>
            <input
              type="date"
              value={apertura}
              onChange={(e) => setApertura(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Cierre</label>
            <input
              type="date"
              min={apertura}
              value={cierre}
              onChange={(e) => setCierre(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
              required
            />
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2">
          <span className="inline-block text-[10px] font-bold uppercase bg-amber-100 text-amber-800 px-2 py-0.5 rounded">
            Obligatoria • Escala 1–5 + Elección de día cercano (máx +{maxDiasAlternativos}d)
          </span>
          <input
            type="text"
            value={pregunta}
            onChange={(e) => setPregunta(e.target.value)}
            className="w-full border border-slate-300 bg-white rounded-lg px-3 py-2 text-sm"
          />
        </div>

        <div className="flex items-center justify-between pt-1">
          {publicadaOk ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" /> Encuesta publicada para el Grupo A.
            </span>
          ) : (
            <span />
          )}

          <button
            type="submit"
            className="inline-flex items-center gap-1.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold px-5 py-2.5 rounded-lg shadow-xs transition"
          >
            <Send className="w-3.5 h-3.5" /> Publicar encuesta
          </button>
        </div>
      </form>

      {/* Tabla Encuestas con Filtro por Curso */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div className="font-bold text-sm text-slate-800 flex items-center gap-2">
            <ClipboardList className="w-4 h-4 text-slate-500" /> Encuestas publicadas ({encuestasFiltradas.length})
          </div>
          <select
            value={filtroCursoTabla}
            onChange={(e) => setFiltroCursoTabla(e.target.value)}
            className="border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-700 bg-white"
          >
            <option value="TODOS">Filtrar por curso: Todos</option>
            {cursosGrupoA.map((c) => (
              <option key={c.codigo} value={c.sigla}>{c.sigla}</option>
            ))}
          </select>
        </div>

        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
            <tr>
              <th className="py-2.5 px-4">Curso</th>
              <th className="py-2.5 px-4">Encuesta</th>
              <th className="py-2.5 px-4">Ventana alternativa</th>
              <th className="py-2.5 px-4">Estado</th>
              <th className="py-2.5 px-4">Respuestas</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {encuestasFiltradas.map((enc) => (
              <tr key={enc.id}>
                <td className="py-2.5 px-4 font-bold text-[#162749]">{enc.cursoSigla} ({enc.grupo})</td>
                <td className="py-2.5 px-4">
                  <div className="font-semibold text-slate-800">{enc.titulo}</div>
                  <div className="text-[11px] text-slate-400">Vigencia: {enc.apertura} → {enc.cierre}</div>
                </td>
                <td className="py-2.5 px-4 text-xs font-semibold text-blue-700">
                  Hasta +{enc.maxDiasAlternativos || 3} días hábiles
                </td>
                <td className="py-2.5 px-4">
                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold px-2.5 py-0.5 rounded-full">
                    {enc.estado}
                  </span>
                </td>
                <td className="py-2.5 px-4 font-bold text-slate-700">
                  {enc.actividadId === 'act-1' ? `${votosEstudiantes.length} / 5 votos` : '0 / 5 votos'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}