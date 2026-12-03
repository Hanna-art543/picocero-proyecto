import { useState } from 'react';
import { useAcademic } from '../context/AcademicContext';
import { USUARIOS_SISTEMA } from '../data/mockData';
import { Lock, UserCheck, ArrowRight } from 'lucide-react';

export default function Login() {
  const { iniciarSesion } = useAcademic();
  const [seleccionado, setSeleccionado] = useState(USUARIOS_SISTEMA[1]); // William Bornas por defecto
  const [password, setPassword] = useState('1234');

  const handleIngresar = (e) => {
    e.preventDefault();
    if (seleccionado) iniciarSesion(seleccionado);
  };

  const badgeRol = {
    coordinacion: 'bg-purple-100 text-purple-800',
    docente: 'bg-blue-100 text-blue-800',
    delegado: 'bg-amber-100 text-amber-800',
    estudiante: 'bg-emerald-100 text-emerald-800'
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="bg-[#162749] p-6 text-white text-center space-y-1">
          <div className="inline-block bg-white text-[#162749] font-black px-3 py-1 rounded text-xs tracking-wider mb-1">
            EPIS • UNSA
          </div>
          <h1 className="text-xl font-bold">Mapa de Carga Académica</h1>
          <p className="text-xs text-slate-300">Sistema de Coordinación, Dijkstra y Votaciones</p>
        </div>

        <form onSubmit={handleIngresar} className="p-6 space-y-5">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-2">
              1. Selecciona un perfil para iniciar sesión
            </label>
            <div className="space-y-2">
              {USUARIOS_SISTEMA.map((u) => (
                <div
                  key={u.id}
                  onClick={() => setSeleccionado(u)}
                  className={`p-3 rounded-xl border cursor-pointer transition flex items-center justify-between ${
                    seleccionado.id === u.id
                      ? 'border-[#162749] bg-blue-50/60 ring-1 ring-[#162749]'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <div className="font-bold text-sm text-slate-800">{u.nombre}</div>
                    <div className="text-xs text-slate-500">{u.cargo} · {u.correo}</div>
                  </div>
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${badgeRol[u.rol]}`}>
                    {u.rol}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
              2. Contraseña institucional (Demo: 1234)
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-slate-300 rounded-lg pl-9 pr-3 py-2 text-sm"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-[#162749] hover:bg-slate-800 text-white font-bold text-sm py-3 rounded-xl transition"
          >
            <UserCheck className="w-4 h-4" /> Ingresar como {seleccionado.nombre.split(' ')[0]} <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}