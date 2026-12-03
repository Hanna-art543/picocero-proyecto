export const INITIAL_DATA = {
  periodoActivo: '2026-B',
  anioCicloSeleccionado: 'IV',
  rolActual: 'docente', // 'coordinacion' | 'docente' | 'delegado' | 'estudiante'
  usuarioActual: 'William Bornas',
  hoySimulado: '2026-11-04',
  semanaActual: 10, // Las semanas se van completando conforme avanza el semestre
  modoDesarrollador: false, // Oculta el grafo de Dijkstra salvo que se active

  feriados: [
    { fecha: '2026-10-08', motivo: 'Combate de Angamos' },
    { fecha: '2026-11-01', motivo: 'Día de Todos los Santos' },
    { fecha: '2026-12-08', motivo: 'Inmaculada Concepción' }
  ],

  ciclosInfo: [
    { anio: 1, ciclo: 'II', cursosCount: 7, creditos: 24, estado: 'Publicado' },
    { anio: 2, ciclo: 'IV', cursosCount: 5, creditos: 22, estado: 'En revisión' },
    { anio: 3, ciclo: 'VI', cursosCount: 7, creditos: 24, estado: 'Publicado' },
    { anio: 4, ciclo: 'VIII', cursosCount: 6, creditos: 20, estado: 'Sin cargar' },
    { anio: 5, ciclo: 'X', cursosCount: 5, creditos: 18, estado: 'Sin cargar' },
    // Impares (2026-A)
    { anio: 1, ciclo: 'I', cursosCount: 6, creditos: 22, estado: 'Publicado' },
    { anio: 2, ciclo: 'III', cursosCount: 6, creditos: 23, estado: 'Publicado' },
    { anio: 3, ciclo: 'V', cursosCount: 7, creditos: 24, estado: 'En revisión' },
    { anio: 4, ciclo: 'VII', cursosCount: 6, creditos: 21, estado: 'Sin cargar' },
    { anio: 5, ciclo: 'IX', cursosCount: 5, creditos: 19, estado: 'Sin cargar' }
  ],

  cursos: [
    {
      codigo: '2502226',
      sigla: 'IHC',
      nombre: 'Interacción Humano Computador',
      ciclo: 'IV',
      creditos: 3,
      silaboCargado: true,
      asignaciones: [
        { grupo: 'A', docente: 'William Milton Bornas Rios', estudiantes: ['E01', 'E02', 'E03', 'E04', 'E05'] },
        { grupo: 'B', docente: 'Dra. María Elena Torres', estudiantes: ['E06', 'E07', 'E08'] },
        { grupo: 'C', docente: 'Mg. Carlos Mendoza', estudiantes: ['E09', 'E10'] }
      ]
    },
    {
      codigo: '2502227',
      sigla: 'OyM',
      nombre: 'Organización y Métodos',
      ciclo: 'IV',
      creditos: 3,
      silaboCargado: true,
      asignaciones: [
        { grupo: 'A', docente: 'William Milton Bornas Rios', estudiantes: ['E01', 'E02', 'E03', 'E04'] },
        { grupo: 'B', docente: 'Lic. Patricia Ramos', estudiantes: ['E05', 'E06'] }
      ]
    },
    {
      codigo: '2502224',
      sigla: 'AC',
      nombre: 'Arquitectura de Computadoras',
      ciclo: 'IV',
      creditos: 3,
      silaboCargado: true,
      asignaciones: [
        { grupo: 'A', docente: 'Ing. Jorge Luis Quispe', estudiantes: ['E01', 'E02', 'E03', 'E05'] },
        { grupo: 'B', docente: 'Ing. Luis Paredes', estudiantes: ['E04', 'E06'] }
      ]
    },
    {
      codigo: '2502223',
      sigla: 'EST',
      nombre: 'Estadística Matemática',
      ciclo: 'IV',
      creditos: 4,
      silaboCargado: true,
      asignaciones: [
        { grupo: 'A', docente: 'Dr. Roberto Flores (Curso Ancla)', estudiantes: ['E01', 'E02', 'E03', 'E04', 'E05'] }
      ]
    },
    {
      codigo: '2502225',
      sigla: 'BD',
      nombre: 'Base de Datos',
      ciclo: 'IV',
      creditos: 4,
      silaboCargado: false,
      asignaciones: [
        { grupo: 'A', docente: 'Mg. Ana Vargas', estudiantes: ['E01', 'E02', 'E04', 'E05'] },
        { grupo: 'B', docente: 'Mg. Ana Vargas', estudiantes: ['E03', 'E06'] }
      ]
    }
  ],

  actividades: [
    { id: 'act-1', cursoSigla: 'IHC', grupo: 'A', ciclo: 'IV', semana: 11, fecha: '2026-11-11', dia: 'Mié 11/11', titulo: 'Examen parcial 2', tipo: 'Examen', peso: 5, estudiantes: ['E01', 'E02', 'E03', 'E04', 'E05'] },
    { id: 'act-2', cursoSigla: 'IHC', grupo: 'A', ciclo: 'IV', semana: 11, fecha: '2026-11-11', dia: 'Mié 11/11', titulo: 'Evaluación continua 2', tipo: 'Evaluación continua', peso: 3, estudiantes: ['E01', 'E02', 'E03', 'E04', 'E05'] },
    { id: 'act-3', cursoSigla: 'OyM', grupo: 'A', ciclo: 'IV', semana: 11, fecha: '2026-11-11', dia: 'Mié 11/11', titulo: 'Examen 2', tipo: 'Examen', peso: 5, estudiantes: ['E01', 'E02', 'E03', 'E04'] },
    { id: 'act-4', cursoSigla: 'OyM', grupo: 'A', ciclo: 'IV', semana: 11, fecha: '2026-11-11', dia: 'Mié 11/11', titulo: 'Evaluación continua 2', tipo: 'Evaluación continua', peso: 3, estudiantes: ['E01', 'E02', 'E03', 'E04'] },
    { id: 'act-5', cursoSigla: 'EST', grupo: 'A', ciclo: 'IV', semana: 12, fecha: '2026-11-16', dia: 'Lun 16/11', titulo: 'Práctica 3', tipo: 'Práctica', peso: 2, estudiantes: ['E01', 'E02', 'E03', 'E05'] },
    { id: 'act-6', cursoSigla: 'OyM', grupo: 'A', ciclo: 'IV', semana: 12, fecha: '2026-11-18', dia: 'Mié 18/11', titulo: 'Caso BPM: modelado AS-IS', tipo: 'Trabajo', peso: 3, estudiantes: ['E01', 'E02', 'E03'] },
    { id: 'act-7', cursoSigla: 'AC', grupo: 'A', ciclo: 'IV', semana: 12, fecha: '2026-11-19', dia: 'Jue 19/11', titulo: 'Informe de laboratorio', tipo: 'Trabajo', peso: 3, estudiantes: ['E01', 'E02', 'E05'] },
    { id: 'act-8', cursoSigla: 'EST', grupo: 'A', ciclo: 'IV', semana: 13, fecha: '2026-11-26', dia: 'Jue 26/11', titulo: 'Examen 3', tipo: 'Examen', peso: 5, estudiantes: ['E01', 'E02', 'E03', 'E04', 'E05'] },
    { id: 'act-9', cursoSigla: 'EST', grupo: 'A', ciclo: 'IV', semana: 13, fecha: '2026-11-26', dia: 'Jue 26/11', titulo: 'Evaluación continua 3', tipo: 'Evaluación continua', peso: 3, estudiantes: ['E01', 'E02', 'E03', 'E04', 'E05'] }
  ],

  // Votos crudos de los estudiantes (los consolida el Delegado)
  votosEstudiantes: [
    { id: 'v-1', actividadId: 'act-1', cursoSigla: 'IHC', grupo: 'A', estudiante: 'E01', valoracion: 5, motivo: 'Examen de OyM el mismo día' },
    { id: 'v-2', actividadId: 'act-1', cursoSigla: 'IHC', grupo: 'A', estudiante: 'E02', valoracion: 4, motivo: 'Proyecto de Arquitectura esa semana' },
    { id: 'v-3', actividadId: 'act-1', cursoSigla: 'IHC', grupo: 'A', estudiante: 'E03', valoracion: 4, motivo: 'Dos evaluaciones el mismo día' },
    { id: 'v-4', actividadId: 'act-1', cursoSigla: 'IHC', grupo: 'A', estudiante: 'E04', valoracion: 3, motivo: 'Carga normal' },
    { id: 'v-5', actividadId: 'act-1', cursoSigla: 'IHC', grupo: 'A', estudiante: 'E05', valoracion: 4, motivo: 'Muchos entregables juntos' }
  ],

  // Reportes simplificados enviados por el Delegado al Docente
  reportesDelegado: [
    {
      id: 'rep-1',
      cursoSigla: 'IHC',
      grupo: 'A',
      actividadTitulo: 'Examen parcial 2 (Mié 11/11)',
      promedio: 4.0,
      porcentajeSobrecarga: 80,
      totalVotos: 5,
      fechaSugeridaDelegado: '2026-11-13',
      diaSugeridoLabel: 'Vie 13/11',
      mensajeDelegado: '80% del salón (Grupo A) reporta cruce fuerte con Examen 2 de OyM el miércoles 11/11. Sugerimos pasarlo al viernes 13/11.',
      estado: 'enviado_docente' // 'enviado_docente' | 'aceptado' | 'rechazado'
    }
  ]
};