import { useState } from 'react';
import { useAcademic } from '../../context/AcademicContext';
import { parsearArchivoSilabo } from '../../utils/syllabusParser';
import { UploadCloud, CheckCircle2, Clock, Users } from 'lucide-react';

export default function EstructuraCurricular() {
  const {
    periodoActivo,
    ciclosHabilitados,
    ciclosInfo,
    anioCicloSeleccionado,
    setAnioCiclo,
    cursos,
    semanaActual,
    importarSilaboParseado
  } = useAcademic();

  const [mensajeCarga, setMensajeCarga] = useState('');

  const ciclosFiltrados = ciclosInfo.filter((c) => ciclosHabilitados.includes(c.ciclo));
  const cursosDelCiclo = cursos.filter((c) => c.ciclo === anioCicloSeleccionado);
  const totalCreditosCiclo = cursosDelCiclo.reduce((acc, c) => acc + c.creditos, 0);

const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const { codigoDetectado, siglaDetectada, nombreDetectado, creditosDetectados, actividadesExtraidas } =
      await parsearArchivoSilabo(file, cursos);
    importarSilaboParseado(codigoDetectado, actividadesExtraidas);
    setMensajeCarga(
      `Sílabo procesado: ${codigoDetectado} - ${nombreDetectado} (${creditosDetectados} créd.) • ${actividadesExtraidas.length} evaluaciones registradas.`
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-800">Estructura del Ciclo y Docentes por Grupo</h2>
        <p className="text-sm text-slate-500">
          Periodo {periodoActivo} • Selecciona el año académico para ver cursos, grupos (A, B, C) y avance semanal.
        </p>
      </div>

      {/* Selector de Año y Ciclo */}
      <div className="flex flex-wrap gap-2">
        {ciclosFiltrados.map((item) => (
          <button
            key={item.ciclo}
            onClick={() => setAnioCiclo(item.ciclo)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold border transition ${
              anioCicloSeleccionado === item.ciclo
                ? 'bg-[#162749] text-white border-[#162749]'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Año {item.anio} · Ciclo {item.ciclo}
          </button>
        ))}
      </div>

      {/* Avance progresivo de semanas (sin saturar con calendario general) */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Progreso del Semestre (Semanas completadas dinámicamente)
          </span>
          <span className="text-xs font-semibold text-[#162749]">Semana actual: S{semanaActual} de 16</span>
        </div>
        <div className="grid grid-cols-8 sm:grid-cols-16 gap-1.5">
          {Array.from({ length: 16 }, (_, i) => i + 1).map((sem) => (
            <div
              key={sem}
              className={`py-1.5 text-center rounded text-xs font-bold border ${
                sem < semanaActual
                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                  : sem === semanaActual
                  ? 'bg-[#162749] text-white border-[#162749]'
                  : 'bg-slate-50 text-slate-400 border-slate-200'
              }`}
            >
              S{sem}
            </div>
          ))}
        </div>
      </div>

      {/* Tabla de Cursos y Docentes por Grupo A, B, C */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-slate-800 text-sm">
            Docentes y Grupos Asignados • Ciclo {anioCicloSeleccionado}
          </h3>
          <span className="text-xs text-slate-500">{cursosDelCiclo.length} cursos registrados</span>
        </div>

        <div className="divide-y divide-slate-100">
          {cursosDelCiclo.length === 0 ? (
            <p className="p-6 text-sm text-slate-500">No hay cursos precargados para este ciclo aún.</p>
          ) : (
            cursosDelCiclo.map((curso) => (
              <div key={curso.codigo} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                      {curso.codigo}
                    </span>
                    <span className="font-bold text-slate-800">{curso.nombre}</span>
                    <span className="text-xs text-slate-500">({curso.creditos} créd.)</span>
                  </div>

                  {/* Grupos A, B, C */}
                  <div className="mt-2 flex flex-wrap gap-2">
                    {curso.asignaciones.map((asig) => (
                      <div
                        key={asig.grupo}
                        className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1 rounded-lg text-xs"
                      >
                        <span className="font-bold text-[#162749]">Grupo {asig.grupo}:</span>
                        <span className="text-slate-700">{asig.docente}</span>
                        <span className="inline-flex items-center gap-1 text-slate-400">
                          <Users className="w-3 h-3" /> {asig.estudiantes.length}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  {curso.silaboCargado ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Sílabo cargado
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                      <Clock className="w-3.5 h-3.5" /> Pendiente
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Carga de Sílabos del Ciclo IV */}
      <div className="bg-white p-5 rounded-xl border border-dashed border-slate-300">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <UploadCloud className="w-8 h-8 text-[#162749]" />
            <div>
              <h4 className="font-bold text-sm text-slate-800">Simular carga de sílabo (.txt, .pdf, .docx)</h4>
              <p className="text-xs text-slate-500">
                Sube un sílabo del Semestre IV (ej. Base de Datos) para extraer fechas y actualizar el estado.
              </p>
            </div>
          </div>
          <label className="cursor-pointer bg-[#162749] hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition">
            Seleccionar archivo
            <input type="file" accept=".txt,.pdf,.docx" onChange={handleFileUpload} className="hidden" />
          </label>
        </div>
        {mensajeCarga && (
          <p className="mt-3 text-xs font-semibold text-emerald-700 bg-emerald-50 p-2.5 rounded-lg border border-emerald-200">
            ✓ {mensajeCarga}
          </p>
        )}
      </div>
    </div>
  );
}