import { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_DATA } from '../data/mockData';

const AcademicContext = createContext();
const STORAGE_KEY = 'epis_unsa_mapa_carga_v2';

export function AcademicProvider({ children }) {
  const [state, setState] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const ciclosHabilitados = state.periodoActivo.endsWith('-A')
    ? ['I', 'III', 'V', 'VII', 'IX']
    : ['II', 'IV', 'VI', 'VIII', 'X'];

  const cambiarPeriodo = (nuevoPeriodo) => {
    const nuevos = nuevoPeriodo.endsWith('-A') ? ['I', 'III', 'V', 'VII', 'IX'] : ['II', 'IV', 'VI', 'VIII', 'X'];
    setState((prev) => ({
      ...prev,
      periodoActivo: nuevoPeriodo,
      anioCicloSeleccionado: nuevos.includes('IV') ? 'IV' : nuevos[0]
    }));
  };

  const setRolActual = (rol) => setState((prev) => ({ ...prev, rolActual: rol }));
  const setAnioCiclo = (ciclo) => setState((prev) => ({ ...prev, anioCicloSeleccionado: ciclo }));
  const toggleModoDesarrollador = () => setState((prev) => ({ ...prev, modoDesarrollador: !prev.modoDesarrollador }));
  const avanzarSemana = () => setState((prev) => ({ ...prev, semanaActual: Math.min(16, prev.semanaActual + 1) }));

  const agregarActividad = (nuevaAct) => {
    setState((prev) => ({
      ...prev,
      actividades: [...prev.actividades, { ...nuevaAct, id: `act-${Date.now()}` }]
    }));
  };

  const registrarVotoEstudiante = (voto) => {
    setState((prev) => ({
      ...prev,
      votosEstudiantes: [
        ...prev.votosEstudiantes.filter((v) => !(v.actividadId === voto.actividadId && v.estudiante === voto.estudiante)),
        { ...voto, id: `v-${Date.now()}` }
      ]
    }));
  };

  const enviarReporteAlDocente = (nuevoReporte) => {
    setState((prev) => ({
      ...prev,
      reportesDelegado: [
        ...prev.reportesDelegado.filter((r) => r.actividadTitulo !== nuevoReporte.actividadTitulo),
        { ...nuevoReporte, id: `rep-${Date.now()}`, estado: 'enviado_docente' }
      ]
    }));
  };

  const responderReporteDelegado = (reporteId, nuevoEstado, nuevaFecha, nuevoDiaLabel) => {
    setState((prev) => {
      const rep = prev.reportesDelegado.find((r) => r.id === reporteId);
      const actividadesActualizadas =
        nuevoEstado === 'aceptado' && rep
          ? prev.actividades.map((a) =>
              a.cursoSigla === rep.cursoSigla && a.grupo === rep.grupo && a.tipo === 'Examen'
                ? { ...a, fecha: nuevaFecha, dia: nuevoDiaLabel }
                : a
            )
          : prev.actividades;

      return {
        ...prev,
        actividades: actividadesActualizadas,
        reportesDelegado: prev.reportesDelegado.map((r) =>
          r.id === reporteId ? { ...r, estado: nuevoEstado } : r
        )
      };
    });
  };

  const importarSilaboParseado = (codigoCurso, actividadesExtraidas) => {
    setState((prev) => ({
      ...prev,
      cursos: prev.cursos.map((c) => (c.codigo === codigoCurso ? { ...c, silaboCargado: true } : c)),
      actividades: [...prev.actividades, ...actividadesExtraidas]
    }));
  };

  const resetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_DATA);
  };

  return (
    <AcademicContext.Provider
      value={{
        ...state,
        ciclosHabilitados,
        cambiarPeriodo,
        setRolActual,
        setAnioCiclo,
        toggleModoDesarrollador,
        avanzarSemana,
        agregarActividad,
        registrarVotoEstudiante,
        enviarReporteAlDocente,
        responderReporteDelegado,
        importarSilaboParseado,
        resetDemo
      }}
    >
      {children}
    </AcademicContext.Provider>
  );
}

export const useAcademic = () => useContext(AcademicContext);