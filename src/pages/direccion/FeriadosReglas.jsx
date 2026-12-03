import { useState } from 'react';
import { useAcademic } from '../../context/AcademicContext';
import { Plus, Trash2, CalendarOff, X, ShieldAlert } from 'lucide-react';

export default function FeriadosReglas() {
  const { feriados, agregarBloqueoFechas, eliminarBloqueoFecha } = useAcademic();
  const [modalAbierto, setModalAbierto] = useState(false);

  const [motivo, setMotivo] = useState('');
  const [tipo, setTipo] = useState('Suspensión');
  const [fechaInicio, setFechaInicio] = useState('2026-11-16');
  const [fechaFin, setFechaFin] = useState('2026-11-16');

  const handleGuardar = (e) => {
    e.preventDefault();
    if (!motivo.trim() || !fechaInicio) return;
    agregarBloqueoFechas({
      motivo: motivo.trim(),
      tipo,
      fechaInicio,
      fechaFin: fechaFin >= fechaInicio ? fechaFin : fechaInicio
    });
    setMotivo('');
    setModalAbierto(false);
  };

  const badgeEstilo = (t) => {
    if (t === 'Suspensión') return 'bg-rose-100 text-rose-700 border-rose-200';
    if (t === 'Feriado Institucional UNSA') return 'bg-indigo-100 text-indigo-700 border-indigo-200';
    return 'bg-slate-100 text-slate-700 border-slate-200';
  };

  return (
    <div className="space-y-6">
      {/* Tarjeta Principal */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Encabezado de la tarjeta */}
        <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Feriados Nacionales e Institucionales UNSA
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Cronograma Académico 2026 (RCU N° 0999-2025) • Fechas bloqueadas automáticamente como nodos inválidos en Dijkstra.
            </p>
          </div>

          <button
            onClick={() => setModalAbierto(true)}
            className="inline-flex items-center gap-1.5 bg-[#1a2b4c] hover:bg-slate-800 text-white text-xs font-bold px-4 py-2.5 rounded-lg shadow-sm transition"
          >
            <Plus className="w-4 h-4" /> Agregar fecha no laborable
          </button>
        </div>

        {/* Lista de fechas mejorada */}
        <div className="divide-y divide-slate-100">
          {feriados.map((item) => (
            <div
              key={item.fecha}
              className="px-6 py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50/80 transition"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-semibold text-sm text-slate-800">{item.motivo}</span>
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${badgeEstilo(
                    item.tipo || 'Feriado Oficial'
                  )}`}
                >
                  {item.tipo || 'Feriado Oficial'}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="font-mono text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded border border-rose-100">
                  {item.fecha}
                </span>
                <button
                  onClick={() => eliminarBloqueoFecha(item.fecha)}
                  title="Eliminar bloqueo / levantar suspensión"
                  className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Nota técnica de impacto en Dijkstra */}
      <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-4 flex items-start gap-3 text-xs text-blue-900">
        <ShieldAlert className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">Sincronización activa con el Motor Dijkstra:</span> Cualquier fecha listada aquí queda excluida de las aristas candidatas en la vista del Docente. Si una huelga o suspensión se levanta, elimínala con el ícono de papelera para habilitar inmediatamente esos días.
        </div>
      </div>

      {/* Modal para Agregar Fecha / Rango de Huelga */}
      {modalAbierto && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-[#1a2b4c] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CalendarOff className="w-4 h-4 text-amber-300" />
                <h3 className="font-bold text-sm">Nuevo Bloqueo en Calendario Académico</h3>
              </div>
              <button onClick={() => setModalAbierto(false)} className="text-slate-300 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleGuardar} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Motivo / Descripción
                </label>
                <input
                  type="text"
                  placeholder="Ej. Huelga docente o Aniversario de la Escuela"
                  value={motivo}
                  onChange={(e) => setMotivo(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Tipo de bloqueo
                </label>
                <select
                  value={tipo}
                  onChange={(e) => setTipo(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white"
                >
                  <option value="Suspensión">Suspensión / Huelga</option>
                  <option value="Feriado Institucional UNSA">Feriado Institucional UNSA</option>
                  <option value="Feriado Oficial">Feriado Nacional</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Fecha de inicio
                  </label>
                  <input
                    type="date"
                    value={fechaInicio}
                    onChange={(e) => {
                      setFechaInicio(e.target.value);
                      if (fechaFin < e.target.value) setFechaFin(e.target.value);
                    }}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Fecha de fin
                  </label>
                  <input
                    type="date"
                    min={fechaInicio}
                    value={fechaFin}
                    onChange={(e) => setFechaFin(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                    required
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalAbierto(false)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="bg-[#1a2b4c] hover:bg-slate-800 text-white text-xs font-bold px-4 py-2 rounded-lg"
                >
                  Guardar y bloquear en grafo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}