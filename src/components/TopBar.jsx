import { useAcademic } from '../context/AcademicContext';
import { USUARIOS_SISTEMA } from '../data/mockData';
import { RotateCcw, Code2, FastForward } from 'lucide-react';

export default function TopBar() {
  const {
    periodoActivo,
    cambiarPeriodo,
    sesionActiva,
    cambiarRolRapido,
    semanaActual,
    avanzarSemana,
    modoDesarrollador,
    toggleModoDesarrollador,
    resetDemo
  } = useAcademic();

  return (
    <header className="bg-[#162749] text-white shadow-md sticky top-0 z-50 border-b border-slate-700">
      <div className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="bg-white text-[#162749] font-black px-2.5 py-1 rounded text-xs tracking-wide">
            EPIS • UNSA
          </div>
          <div>
            <h1 className="font-bold text-sm leading-tight">Coordinación y Carga Académica</h1>
            <p className="text-[11px] text-slate-300">
              Feria de Proyectos 2026 • Semestre {periodoActivo} • Sesión:{' '}
              <span className="text-amber-300 font-semibold">{sesionActiva?.nombre}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {/* Selector Periodo */}
          <div className="flex items-center gap-1.5 bg-[#0f1c36] px-2.5 py-1.5 rounded-lg border border-slate-700">
            <span className="text-slate-400">Periodo:</span>
            <select
              value={periodoActivo}
              onChange={(e) => cambiarPeriodo(e.target.value)}
              className="bg-transparent font-semibold text-white focus:outline-none cursor-pointer"
            >
              <option value="2026-B" className="text-slate-900">2026-B (Pares)</option>
              <option value="2026-A" className="text-slate-900">2026-A (Impares)</option>
            </select>
          </div>

          {/* Selector Cambio Rápido entre todos los usuarios (incluidos los 4 perfiles de estudiante y Desarrollador) */}
          <div className="flex items-center gap-1.5 bg-[#0f1c36] px-2.5 py-1.5 rounded-lg border border-slate-700">
            <span className="text-slate-400">Ver como:</span>
            <select
              value={sesionActiva?.id || ''}
              onChange={(e) => {
                const elegido = USUARIOS_SISTEMA.find((u) => u.id === e.target.value);
                if (elegido) cambiarRolRapido(elegido.rol, elegido.id);
              }}
              className="bg-transparent font-semibold text-amber-300 focus:outline-none cursor-pointer max-w-[260px]"
            >
              {USUARIOS_SISTEMA.map((u) => (
                <option key={u.id} value={u.id} className="text-slate-900">
                  {u.rol.toUpperCase()}: {u.nombre}
                </option>
              ))}
            </select>
          </div>

          {/* Simulador de avance de semanas */}
          <button
            onClick={avanzarSemana}
            className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 px-2.5 py-1.5 rounded-lg border border-slate-600 transition"
            title="Simular avance de semana del semestre"
          >
            <span>Semana {semanaActual}/16</span>
            <FastForward className="w-3.5 h-3.5 text-emerald-400" />
          </button>

          {/* Switch Modo Desarrollador */}
          <button
            onClick={toggleModoDesarrollador}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-medium transition ${
              modoDesarrollador
                ? 'bg-indigo-600 border-indigo-400 text-white'
                : 'bg-[#0f1c36] border-slate-700 text-slate-300 hover:text-white'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Modo Dev: {modoDesarrollador ? 'ON' : 'OFF'}</span>
          </button>

          <button
            onClick={resetDemo}
            className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 px-2.5 py-1.5 rounded-lg border border-slate-600 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reiniciar
          </button>
        </div>
      </div>
    </header>
  );
}