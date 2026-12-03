import { useAcademic } from '../context/AcademicContext';
import {
  BookOpen,
  CalendarOff,
  Activity,
  LayoutDashboard,
  PlusCircle,
  MessageSquare,
  BarChart3,
  Calendar,
  Vote,
  ClipboardList,
  LogOut
} from 'lucide-react';

const MENUS_POR_ROL = {
  coordinacion: [
    { id: 'datos', label: '1. Datos del ciclo', icon: BookOpen },
    { id: 'feriados', label: '2. Feriados y reglas', icon: CalendarOff },
    { id: 'seguimiento', label: '3. Seguimiento semanal', icon: Activity }
  ],
  docente: [
    { id: 'resumen', label: '1. Resumen por curso', icon: LayoutDashboard },
    { id: 'registrar', label: '2. Registrar (Dijkstra)', icon: PlusCircle },
    { id: 'cronograma_general', label: '3. Cronograma general', icon: Calendar },
    { id: 'mensajes', label: '4. Reportes delegado', icon: MessageSquare },
    { id: 'encuesta_urgente', label: '5. Encuesta urgente', icon: Vote }
  ],
  delegado: [
    { id: 'mi_cronograma', label: '1. Mi cronograma', icon: Calendar },
    { id: 'votacion', label: '2. Votar en encuestas', icon: Vote },
    { id: 'crear_encuesta', label: '3. Crear encuestas carga', icon: ClipboardList },
    { id: 'consolidado', label: '4. Consolidado salón', icon: BarChart3 }
  ],
  desarrollador: [
    { id: 'registrar', label: '1. Simulador Dijkstra & Grafo', icon: PlusCircle },
    { id: 'cronograma_general', label: '2. Mapa Global 40 Alumnos', icon: Calendar },
    { id: 'feriados', label: '3. Nodos Bloqueados (UNSA)', icon: CalendarOff }
  ],
  estudiante: [
    { id: 'cronograma', label: '1. Mi cronograma', icon: Calendar },
    { id: 'votacion', label: '2. Votaciones abiertas', icon: Vote }
  ]
};

export default function Sidebar() {
  const { sesionActiva, tabActiva, setTabActiva, cerrarSesion } = useAcademic();
  const rol = sesionActiva?.rol || 'docente';
  const items = MENUS_POR_ROL[rol] || [];

  return (
    <aside className="w-64 bg-[#1a2744] text-slate-200 flex flex-col justify-between min-h-[calc(100vh-53px)] shrink-0 border-r border-slate-800">
      <div className="p-4 space-y-6">
        <div className="px-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Módulo {rol}
          </div>
          <div className="text-sm font-bold text-white mt-0.5 truncate">{sesionActiva?.nombre}</div>
          <div className="text-[11px] text-blue-300 truncate">{sesionActiva?.cargo}</div>
        </div>

        <nav className="space-y-1.5">
          {items.map((item) => {
            const Icon = item.icon;
            const activo = tabActiva === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTabActiva(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition text-left ${
                  activo
                    ? 'bg-blue-400/20 text-blue-200 border border-blue-400/40 shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-slate-800">
        <button
          onClick={cerrarSesion}
          className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-rose-900/80 text-slate-200 hover:text-white text-xs font-semibold py-2.5 rounded-xl transition"
        >
          <LogOut className="w-3.5 h-3.5" /> Cerrar sesión
        </button>
      </div>
    </aside>
  );
}