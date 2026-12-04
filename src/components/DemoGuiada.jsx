import { useState, useEffect, useRef } from 'react';
import { useAcademic } from '../context/AcademicContext';
import { Play, ChevronRight, ChevronLeft, X } from 'lucide-react';

const PASOS_SIMULACION = [
  {
    titulo: '1. Dirección: Carga de Sílabos (Ciclo IV)',
    rol: 'direccion',
    tab: 'datos',
    dev: false,
    accion: 'cargar_silabo',
    desc: 'Se selecciona el Ciclo IV (2026-B) y se simula el ingreso del sílabo 2502225 (ADA), registrando sus evaluaciones en la base.'
  },
  {
    titulo: '2. Docente: Dijkstra en tiempo real',
    rol: 'docente',
    tab: 'registrar',
    dev: false,
    desc: 'William Bornas (IHC - Grupo A) evalúa una fecha tentativa. Dijkstra calcula el costo mirando solo a sus estudiantes matriculados.'
  },
  {
    titulo: '3. Modo Desarrollador: Grafo DAG de Dijkstra',
    rol: 'desarrollador',
    tab: 'registrar',
    dev: true,
    desc: 'Con "Modo Dev: ON" se audita el grafo dirigido acíclico por capas, nodos candidatos, distribución porcentual y costos académicos.'
  },
  {
    titulo: '4. Estudiante: Cierre semanal y encuesta de cruce',
    rol: 'estudiante',
    tab: 'votacion',
    dev: false,
    desc: 'El estudiante califica la semana que ya pasó (directo a Dirección) y vota si hay sobrecarga antes de la fecha límite.'
  },
  {
    titulo: '5. Delegado: Consolidado e historial de estados',
    rol: 'delegado',
    tab: 'consolidado',
    dev: false,
    desc: 'La delegada Camila Mendoza consolida los votos del salón en un resumen no editable, lo envía al docente y revisa el historial de estado.'
  },
  {
    titulo: '6. Docente: Seguimiento de encuestas y aprobación',
    rol: 'docente',
    tab: 'reportes',
    dev: false,
    desc: 'El docente revisa cuántos alumnos votaron en sus encuestas (con simulación en vivo) y aprueba o mantiene la fecha propuesta.'
  }
];

export default function DemoGuiada() {
  const {
    cambiarRolRapido,
    setTabActiva,
    setModoDesarrollador,
    importarSilaboParseado
  } = useAcademic();

  const [abierto, setAbierto] = useState(false);
  const [pasoIdx, setPasoIdx] = useState(0);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const ejecutarPaso = (idx) => {
    const paso = PASOS_SIMULACION[idx];
    if (!paso) return;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    setPasoIdx(idx);
    cambiarRolRapido(paso.rol);

    timeoutRef.current = setTimeout(() => {
      setTabActiva(paso.tab);
      setModoDesarrollador(paso.dev);

      if (paso.accion === 'cargar_silabo') {
        importarSilaboParseado('2502225', [
          {
            id: 'sim-ada-1',
            cursoSigla: 'ADA',
            grupo: 'A',
            ciclo: 'IV',
            semana: 11,
            fecha: '2026-11-12',
            dia: 'Jue 12/11',
            titulo: 'Examen Parcial 2 (ADA)',
            tipo: 'Examen',
            peso: 5,
            estudiantes: ['E01', 'E02', 'E04', 'E05']
          }
        ]);
      }
    }, 50);
  };

  if (!abierto) {
    return (
      <button
        type="button"
        onClick={() => {
          setAbierto(true);
          ejecutarPaso(0);
        }}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-4 py-3 rounded-full shadow-xl transition"
      >
        <Play className="w-4 h-4 fill-current" /> Simulación Paso a Paso
      </button>
    );
  }

  const actual = PASOS_SIMULACION[pasoIdx];

  return (
    <div className="fixed bottom-5 right-5 z-50 w-80 bg-white border-2 border-amber-500 rounded-2xl shadow-2xl p-4 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
          Simulación • Paso {pasoIdx + 1} / {PASOS_SIMULACION.length}
        </span>
        <button
          type="button"
          onClick={() => setAbierto(false)}
          className="text-slate-400 hover:text-slate-700"
          aria-label="Cerrar simulación"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div>
        <h4 className="font-bold text-sm text-slate-900">{actual.titulo}</h4>
        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{actual.desc}</p>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
        <button
          type="button"
          disabled={pasoIdx === 0}
          onClick={() => ejecutarPaso(pasoIdx - 1)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 disabled:opacity-40"
        >
          <ChevronLeft className="w-4 h-4" /> Anterior
        </button>

        {pasoIdx < PASOS_SIMULACION.length - 1 ? (
          <button
            type="button"
            onClick={() => ejecutarPaso(pasoIdx + 1)}
            className="inline-flex items-center gap-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-3 py-1.5 rounded-lg"
          >
            Siguiente <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setAbierto(false)}
            className="bg-emerald-600 text-white font-bold text-xs px-3 py-1.5 rounded-lg"
          >
            Finalizar
          </button>
        )}
      </div>
    </div>
  );
}