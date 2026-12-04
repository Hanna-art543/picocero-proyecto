import { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_DATA, USUARIOS_SISTEMA } from '../data/mockData';

const AcademicContext = createContext();
const STORAGE_KEY = 'epis_unsa_mapa_carga_v11';

const DEFAULT_TAB_POR_ROL = {
  direccion: 'datos',
  coordinacion: 'datos',
  docente: 'resumen',
  delegado: 'mi_cronograma',
  estudiante: 'cronograma',
  desarrollador: 'registrar'
};

export function AcademicProvider({ children }) {
  const [state, setState] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : { ...INITIAL_DATA, preseleccionDijkstra: null };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const iniciarSesion = (usuarioObj) => {
    setState((prev) => ({
      ...prev,
      sesionActiva: usuarioObj,
      modoDesarrollador: usuarioObj.rol === 'desarrollador' ? true : prev.modoDesarrollador,
      tabActiva: DEFAULT_TAB_POR_ROL[usuarioObj.rol] || 'datos'
    }));
  };

  const cerrarSesion = () => setState((prev) => ({ ...prev, sesionActiva: null }));

  const cambiarRolRapido = (nuevoRol, usuarioId = null) => {
    const user =
      (usuarioId && USUARIOS_SISTEMA.find((u) => u.id === usuarioId)) ||
      USUARIOS_SISTEMA.find((u) => u.rol === nuevoRol) ||
      USUARIOS_SISTEMA[0];
    iniciarSesion(user);
  };

  const setTabActiva = (tab) => setState((prev) => ({ ...prev, tabActiva: tab }));

  const irADijkstraConActividad = (datosPreseleccion) => {
    setState((prev) => ({
      ...prev,
      tabActiva: 'registrar',
      preseleccionDijkstra: datosPreseleccion
    }));
  };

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

  const setAnioCiclo = (ciclo) => setState((prev) => ({ ...prev, anioCicloSeleccionado: ciclo }));
  const toggleModoDesarrollador = () => setState((prev) => ({ ...prev, modoDesarrollador: !prev.modoDesarrollador }));
  const setModoDesarrollador = (val) => setState((prev) => ({ ...prev, modoDesarrollador: val }));
  const avanzarSemana = () => setState((prev) => ({ ...prev, semanaActual: Math.min(16, prev.semanaActual + 1) }));

  const agregarActividad = (nuevaAct) => {
    setState((prev) => ({
      ...prev,
      actividades: [...prev.actividades, { ...nuevaAct, id: `act-${Date.now()}` }]
    }));
  };

  const crearEncuesta = (nuevaEnc) => {
    setState((prev) => ({
      ...prev,
      encuestas: [
        { ...nuevaEnc, id: `enc-${Date.now()}`, estado: 'Abierta' },
        ...(prev.encuestas || [])
      ]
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

  const votarSemanaPasada = ({ semana, ciclo = 'IV', estudiante, puntaje, comentario }) => {
    setState((prev) => ({
      ...prev,
      evaluacionesSemanaPasada: [
        ...(prev.evaluacionesSemanaPasada || []).filter(
          (e) => !(e.semana === semana && e.estudiante === estudiante)
        ),
        { id: `sp-${Date.now()}`, semana, ciclo, estudiante, puntaje: Number(puntaje), comentario }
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
    setState((prev) => {
      const idsNuevos = new Set(actividadesExtraidas.map((a) => a.id));
      const clavesNuevas = new Set(
        actividadesExtraidas.map((a) => `${a.cursoSigla}-${a.grupo}-${a.titulo}`)
      );

      const sinDuplicados = prev.actividades.filter(
        (a) =>
          !idsNuevos.has(a.id) &&
          !clavesNuevas.has(`${a.cursoSigla}-${a.grupo}-${a.titulo}`)
      );

      return {
        ...prev,
        cursos: prev.cursos.map((c) =>
          c.codigo === codigoCurso ? { ...c, silaboCargado: true } : c
        ),
        actividades: [...sinDuplicados, ...actividadesExtraidas]
      };
    });
  };

  const agregarBloqueoFechas = ({ motivo, tipo, fechaInicio, fechaFin }) => {
    const inicio = new Date(`${fechaInicio}T00:00:00`);
    const fin = new Date(`${(fechaFin || fechaInicio)}T00:00:00`);
    const nuevos = [];

    for (let d = new Date(inicio); d <= fin; d.setDate(d.getDate() + 1)) {
      const iso = d.toISOString().split('T')[0];
      nuevos.push({ id: `bloq-${Date.now()}-${iso}`, fecha: iso, motivo, tipo });
    }

    setState((prev) => {
      const fechasNuevas = new Set(nuevos.map((n) => n.fecha));
      const filtrados = prev.feriados.filter((f) => !fechasNuevas.has(f.fecha));
      return {
        ...prev,
        feriados: [...filtrados, ...nuevos].sort((a, b) => a.fecha.localeCompare(b.fecha))
      };
    });
  };

  const eliminarBloqueoFecha = (fechaIso) => {
    setState((prev) => ({
      ...prev,
      feriados: prev.feriados.filter((f) => f.fecha !== fechaIso)
    }));
  };

  const resetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState({ ...INITIAL_DATA, sesionActiva: state.sesionActiva, preseleccionDijkstra: null });
  };

  return (
    <AcademicContext.Provider
      value={{
        ...state,
        iniciarSesion,
        cerrarSesion,
        cambiarRolRapido,
        setTabActiva,
        irADijkstraConActividad,
        ciclosHabilitados,
        cambiarPeriodo,
        setAnioCiclo,
        toggleModoDesarrollador,
        setModoDesarrollador,
        avanzarSemana,
        agregarActividad,
        crearEncuesta,
        registrarVotoEstudiante,
        votarSemanaPasada,
        enviarReporteAlDocente,
        responderReporteDelegado,
        importarSilaboParseado,
        agregarBloqueoFechas,
        eliminarBloqueoFecha,
        resetDemo
      }}
    >
      {children}
    </AcademicContext.Provider>
  );
}

export const useAcademic = () => useContext(AcademicContext);